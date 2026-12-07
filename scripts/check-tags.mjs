// Checks the page tags of every page in the sitemap against the "StratAI 301 Redirect Sheet" rules:
//   - the sitemap lists final addresses only (https, no www, closing slash, no duplicates);
//   - each page has exactly one canonical tag, and it is the page's own final address;
//   - each page has its own og:url, og:title, og:description, og:image and Twitter title/description,
//     not the site-wide defaults from the root layout (the home page is allowed to use them).
//
//   node scripts/check-tags.mjs                      -> http://localhost:3000
//   node scripts/check-tags.mjs https://example.com  -> any other site (the sitemap addresses are mapped onto it)
//
// Exit code 0 = no problems, 1 = at least one.

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '')
const SITE = 'https://stratai.io'
const TIMEOUT = 120_000
// For a protected Vercel preview: CHECK_COOKIE="_vercel_jwt=..." is sent with every request
const COOKIE = process.env.CHECK_COOKIE || ''
const SKIP_PAGES = new Set(['/home-old/', '/home-new/']) // temporary preview routes

const DEFAULTS = {
  ogTitle: 'AI for Manufacturing Companies in India | StratAI™',
  ogDescription: 'StratAI builds AI Advantage Systems for mid-market manufacturing companies in India. Measurable in your P&L within 6 months.',
  twTitle: 'StratAI™ — AI Advantage Systems for Manufacturing',
  twDescription: 'AI Advantage Systems for mid-market manufacturing. QAS · TAS · DAS · RAS · PAS. Measurable P&L impact in 6 months.',
}

async function get(path) {
  try {
    const res = await fetch(BASE + path, { redirect: 'manual', headers: COOKIE ? { cookie: COOKIE } : {}, signal: AbortSignal.timeout(TIMEOUT) })
    const body = res.status === 200 ? await res.text() : (await res.arrayBuffer(), '')
    return { status: res.status, location: res.headers.get('location'), body }
  } catch (e) {
    return { status: 0, error: String(e.cause?.code || e.message), body: '' }
  }
}

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')

function metaTags(html) {
  const out = []
  for (const m of html.matchAll(/<meta\b([^>]*)>/gi)) {
    const attrs = {}
    for (const a of m[1].matchAll(/([a-zA-Z:-]+)\s*=\s*"([^"]*)"/g)) attrs[a[1].toLowerCase()] = decode(a[2])
    out.push(attrs)
  }
  return out
}
const metaValue = (tags, key) => tags.find(t => (t.property || t.name) === key)?.content

const problems = []
const note = (kind, detail, where) => problems.push({ kind, detail, where })

// 1. Sitemap
const sm = await get('/sitemap.xml')
if (sm.status !== 200) { console.error(`Could not read ${BASE}/sitemap.xml (${sm.status || sm.error})`); process.exit(1) }
const locs = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => decode(m[1]))
const seen = new Set()
for (const loc of locs) {
  let u
  try { u = new URL(loc) } catch { note('sitemap address is not a valid URL', loc, 'sitemap'); continue }
  if (u.protocol !== 'https:' || u.hostname !== 'stratai.io') note('sitemap address is not https://stratai.io', loc, 'sitemap')
  if (!u.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(u.pathname.split('/').pop())) note('sitemap address has no closing slash', loc, 'sitemap')
  if (u.pathname !== u.pathname.toLowerCase()) note('sitemap address has capital letters', loc, 'sitemap')
  if (seen.has(loc)) note('sitemap address listed twice', loc, 'sitemap')
  seen.add(loc)
}

// 2. Every page
const pages = locs.map(l => new URL(l).pathname).filter(p => !SKIP_PAGES.has(p))
const titles = new Map(), descriptions = new Map()
for (const path of pages) {
  const r = await get(path)
  if (r.status !== 200) { note('page does not answer 200', `${path} -> ${r.status} ${r.location || r.error || ''}`, path); continue }
  const want = SITE + path
  const canon = [...r.body.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/gi)].map(m => decode((m[0].match(/href="([^"]*)"/) || [])[1] || ''))
  if (canon.length !== 1) note(`${canon.length} canonical tags (want 1)`, canon.join(' | ') || 'none', path)
  else if (canon[0] !== want) note('canonical is not the page address', `${canon[0]}  (want ${want})`, path)

  const tags = metaTags(r.body)
  const home = path === '/'
  const ogUrl = metaValue(tags, 'og:url'), ogT = metaValue(tags, 'og:title'), ogD = metaValue(tags, 'og:description'), ogI = metaValue(tags, 'og:image')
  const twT = metaValue(tags, 'twitter:title'), twD = metaValue(tags, 'twitter:description')
  if (ogUrl !== want) note('og:url is not the page address', `${ogUrl || 'missing'}  (want ${want})`, path)
  if (!ogT) note('og:title missing', '', path); else if (!home && ogT === DEFAULTS.ogTitle) note('og:title is the site default', ogT, path)
  if (!ogD) note('og:description missing', '', path); else if (!home && ogD === DEFAULTS.ogDescription) note('og:description is the site default', ogD, path)
  if (!ogI) note('og:image missing', '', path)
  if (!twT) note('twitter:title missing', '', path); else if (!home && twT === DEFAULTS.twTitle) note('twitter:title is the site default', twT, path)
  if (!twD) note('twitter:description missing', '', path); else if (!home && twD === DEFAULTS.twDescription) note('twitter:description is the site default', twD, path)
  if (ogT) { if (!titles.has(ogT)) titles.set(ogT, []); titles.get(ogT).push(path) }
  if (ogD) { if (!descriptions.has(ogD)) descriptions.set(ogD, []); descriptions.get(ogD).push(path) }
}
for (const [t, ps] of titles) if (ps.length > 1) note('same og:title on several pages', `"${t.slice(0, 90)}"`, ps.join(', '))
for (const [d, ps] of descriptions) if (ps.length > 1) note('same og:description on several pages', `"${d.slice(0, 90)}"`, ps.join(', '))

// 3. robots.txt points at the sitemap
const robots = await get('/robots.txt')
if (robots.status !== 200 || !/^Sitemap:\s*https:\/\/stratai\.io\/sitemap\.xml\s*$/im.test(robots.body)) note('robots.txt does not list https://stratai.io/sitemap.xml', '', '/robots.txt')

// Report
const byKind = new Map()
for (const p of problems) { if (!byKind.has(p.kind)) byKind.set(p.kind, []); byKind.get(p.kind).push(p) }
console.log(`Sitemap lists ${locs.length} addresses; opened ${pages.length} pages.\n`)
for (const [kind, list] of byKind) {
  console.log(`== ${kind}: ${list.length} ==`)
  for (const p of list.slice(0, 25)) console.log(`  ${p.where}${p.detail ? '\n      ' + p.detail : ''}`)
  if (list.length > 25) console.log(`  ... and ${list.length - 25} more`)
  console.log()
}
console.log(problems.length === 0 ? 'ALL TAGS OK' : `${problems.length} PROBLEMS`)
process.exit(problems.length === 0 ? 0 : 1)
