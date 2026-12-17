// Checks that a hosted copy of the site (live stratai.io or a Vercel preview) shows the SAME pages as localhost.
// Written 2026-12-08 after the four service pages went live in their OLD database version: on a dev server a fixed route
// (src/app/services/<slug>/page.js) wins over the [slug] route, but in a production build the [slug] page prerendered the same addresses.
// Every page in the sitemap is opened on both sites and compared: status, <title>, meta description, canonical, h1, the h2 list,
// and how much of the visible text is shared (word overlap). Small differences (dates, order of cards, counters) are ignored;
// a page is reported when a tag differs or the text overlap is under 90%.
//
//   node scripts/check-live-matches-local.mjs                         -> https://stratai.io against http://localhost:3000
//   node scripts/check-live-matches-local.mjs https://preview.vercel.app   -> any other site against localhost
//   CHECK_COOKIE="_vercel_jwt=..." node scripts/check-live-matches-local.mjs <protected preview>
//
// Exit code 0 = every page matches, 1 = at least one page differs.

const LOCAL = (process.env.LOCAL_BASE || 'http://localhost:3000').replace(/\/+$/, '')
const HOST = (process.argv[2] || 'https://stratai.io').replace(/\/+$/, '')
const SITE = 'https://stratai.io'
const COOKIE = process.env.CHECK_COOKIE || ''
const TIMEOUT = 120_000
const THRESHOLD = 0.9
const SKIP_PAGES = new Set(['/home-old/', '/home-new/'])

async function get(base, path) {
  try {
    const res = await fetch(base + path, { redirect: 'manual', headers: base === HOST && COOKIE ? { cookie: COOKIE } : {}, signal: AbortSignal.timeout(TIMEOUT) })
    const body = res.status === 200 ? await res.text() : (await res.arrayBuffer(), '')
    return { status: res.status, location: res.headers.get('location'), body }
  } catch (e) {
    return { status: 0, error: String(e.cause?.code || e.message), body: '' }
  }
}

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim()
const strip = s => decode(s.replace(/<[^>]*>/g, ' '))

function facts(html) {
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]
  const desc = (html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i) || [])[1]
  const canon = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) || html.match(/<link[^>]+href="([^"]*)"[^>]+rel="canonical"/i) || [])[1]
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]
  const h2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => strip(m[1]))
  const text = strip(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' '))
  const words = new Set((text.toLowerCase().match(/[a-z0-9]{3,}/g) || []))
  return { title: decode(title || ''), desc: decode(desc || ''), canon: canon || '', h1: strip(h1 || ''), h2, words }
}

function overlap(a, b) {
  if (!a.size && !b.size) return 1
  let both = 0
  for (const w of a) if (b.has(w)) both++
  return both / (a.size + b.size - both)
}

const sitemap = await get(LOCAL, '/sitemap.xml')
if (sitemap.status !== 200) { console.error(`Cannot read ${LOCAL}/sitemap.xml (status ${sitemap.status}). Is the dev server running?`); process.exit(2) }
const paths = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(m => m[1].replace(SITE, '')).map(p => p || '/').filter(p => !SKIP_PAGES.has(p))

const problems = []
let next = 0
async function worker() {
  while (next < paths.length) {
    const path = paths[next++]
    const [a, b] = await Promise.all([get(LOCAL, path), get(HOST, path)])
    if (a.status !== b.status) { problems.push({ path, what: `status: localhost ${a.status}${a.error ? ' ' + a.error : ''}, host ${b.status}${b.error ? ' ' + b.error : ''}` }); continue }
    if (a.status !== 200) continue
    const x = facts(a.body), y = facts(b.body)
    const diffs = []
    if (x.title !== y.title) diffs.push(`title: "${x.title}"  vs  "${y.title}"`)
    if (x.desc !== y.desc) diffs.push(`description differs`)
    if (x.canon !== y.canon) diffs.push(`canonical: ${x.canon} vs ${y.canon}`)
    if (x.h1 !== y.h1) diffs.push(`h1: "${x.h1.slice(0, 60)}"  vs  "${y.h1.slice(0, 60)}"`)
    if (x.h2.join('|') !== y.h2.join('|')) diffs.push(`h2 list differs (${x.h2.length} vs ${y.h2.length})`)
    const o = overlap(x.words, y.words)
    if (o < THRESHOLD) diffs.push(`visible text overlap only ${(o * 100).toFixed(0)}%`)
    if (diffs.length) problems.push({ path, what: diffs.join('; ') })
  }
}
await Promise.all(Array.from({ length: 5 }, worker))

console.log(`Compared ${paths.length} pages: ${HOST} against ${LOCAL}.`)
if (!problems.length) { console.log('\nEVERY PAGE MATCHES'); process.exit(0) }
console.log(`\n${problems.length} PAGE(S) DIFFER`)
for (const p of problems.sort((a, b) => a.path.localeCompare(b.path))) console.log(`  ${p.path}\n      ${p.what}`)
process.exit(1)
