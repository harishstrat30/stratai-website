// Link crawl: opens every page listed in the sitemap, reads every internal <a href>, and checks that each one
//   - ends with a closing slash (before any ? or #),
//   - lands on a page directly: answers 200, not 301/308 (a link that has to be redirected is a link to update),
//   - is not a stratai.io link with http:// or www (the rule is https, no www).
//
//   node scripts/check-links.mjs                      -> http://localhost:3000
//   node scripts/check-links.mjs https://example.com  -> any other site
//
// Exit code 0 = no problems, 1 = at least one.

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '')
const TIMEOUT = 120_000
// For a protected Vercel preview: CHECK_COOKIE="_vercel_jwt=..." is sent with every request
const COOKIE = process.env.CHECK_COOKIE || ''
const SKIP_PAGES = new Set(['/home-old/', '/home-new/']) // temporary preview routes, deleted before launch

async function get(path) {
  try {
    const res = await fetch(BASE + path, { redirect: 'manual', headers: COOKIE ? { cookie: COOKIE } : {}, signal: AbortSignal.timeout(TIMEOUT) })
    const body = res.status === 200 ? await res.text() : (await res.arrayBuffer(), '')
    return { status: res.status, location: res.headers.get('location'), body }
  } catch (e) {
    return { status: 0, error: String(e.cause?.code || e.message), body: '' }
  }
}

// 1. The pages to open: the sitemap, plus the home page
const sm = await get('/sitemap.xml')
if (sm.status !== 200) { console.error(`Could not read ${BASE}/sitemap.xml (${sm.status || sm.error})`); process.exit(1) }
const seeds = new Set(['/'])
for (const [, loc] of sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const u = new URL(loc.replace(/&amp;/g, '&'))
  let p = u.pathname
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/'
  seeds.add(p)
}
for (const s of SKIP_PAGES) seeds.delete(s)

// 2. Collect every internal link, remembering which pages carry it
const links = new Map() // target (path + query) -> Set of source pages
const problems = []
const note = (kind, detail, where) => problems.push({ kind, detail, where })
const pageStatus = []

for (const page of seeds) {
  const r = await get(page)
  pageStatus.push([page, r.status])
  if (r.status !== 200) { note('page does not answer 200', `${page} -> ${r.status} ${r.location || r.error || ''}`, 'sitemap'); continue }
  for (const m of r.body.matchAll(/<a\b[^>]*?\shref=(?:"([^"]*)"|'([^']*)')/gi)) {
    const href = (m[1] ?? m[2]).replace(/&amp;/g, '&').trim()
    if (!href || href.startsWith('#') || /^(mailto|tel|sms|whatsapp|javascript):/i.test(href)) continue
    let url
    try { url = new URL(href, BASE + page) } catch { continue }
    const ours = url.origin === new URL(BASE).origin || /^(www\.)?stratai\.io$/i.test(url.hostname)
    if (!ours) continue
    if (/^(www\.)?stratai\.io$/i.test(url.hostname) && (url.protocol !== 'https:' || url.hostname.startsWith('www.'))) {
      note('stratai.io link with http or www', href, page)
    }
    if (/\.[a-z0-9]+$/i.test(url.pathname.split('/').pop() || '')) continue // images, files
    if (url.pathname === '/og' || url.pathname === '/og/') continue
    if (!url.pathname.endsWith('/')) note('link without closing slash', href, page)
    const target = url.pathname + url.search
    if (!links.has(target)) links.set(target, new Set())
    links.get(target).add(page)
  }
}

// 3. Check where every link lands
for (const [target, pages] of links) {
  const r = await get(target)
  if (r.status === 200) continue
  const where = [...pages].slice(0, 3).join(', ') + (pages.size > 3 ? ` and ${pages.size - 3} more` : '')
  if (r.status === 301 || r.status === 308 || r.status === 302 || r.status === 307) note(`link needs a redirect (${r.status})`, `${target} -> ${r.location}`, where)
  else note(`link answers ${r.status || r.error}`, target, where)
}

// 4. Report
const byKind = new Map()
for (const p of problems) { if (!byKind.has(p.kind)) byKind.set(p.kind, []); byKind.get(p.kind).push(p) }
console.log(`Opened ${seeds.size} pages, found ${links.size} different internal links.\n`)
for (const [kind, list] of byKind) {
  console.log(`== ${kind}: ${list.length} ==`)
  for (const p of list.slice(0, 40)) console.log(`  ${p.detail}\n      on: ${p.where}`)
  if (list.length > 40) console.log(`  ... and ${list.length - 40} more`)
  console.log()
}
console.log(problems.length === 0 ? 'ALL LINKS OK' : `${problems.length} PROBLEMS`)
process.exit(problems.length === 0 ? 0 : 1)
