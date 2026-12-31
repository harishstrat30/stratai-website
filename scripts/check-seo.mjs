// SEO, AEO and GEO audit of every page in the sitemap, from the spec pattern of the HR AI and Engineering Drawing AI pages.
//
//   node scripts/check-seo.mjs                      -> http://localhost:3000
//   node scripts/check-seo.mjs https://stratai.io   -> any other site (sitemap addresses are mapped onto it)
//   node scripts/check-seo.mjs --json out.json      -> also write every page's measurements to a file
//
// SEO  : title 30-60 chars, description 120-160 chars, one H1, canonical = own address, og:image, no noindex,
//        images with alt text, internal links in the page body, enough words, H2 structure, html lang.
// AEO  : FAQPage schema that matches the questions on the page, question-style H2s, lists or tables to lift.
// GEO  : JSON-LD Organization + WebPage/Article/Service + BreadcrumbList, a date, a named author or reviewer,
//        outside sources (links to other sites) and a Sources heading where the page quotes statistics.
//
// Exit code 0 = no "must fix" problems, 1 = at least one. "Should fix" items are listed but do not fail the run.

import { writeFileSync } from 'node:fs'

const args = process.argv.slice(2)
const jsonIdx = args.indexOf('--json')
const JSON_OUT = jsonIdx >= 0 ? args[jsonIdx + 1] : ''
const BASE = (args.find((a, i) => !a.startsWith('--') && !(jsonIdx >= 0 && i === jsonIdx + 1)) || 'http://localhost:3000').replace(/\/+$/, '')
const SITE = 'https://stratai.io'
const COOKIE = process.env.CHECK_COOKIE || ''
const SKIP = new Set(['/home-old/', '/home-new/'])

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
const text = h => decode(h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

async function get(path) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(BASE + path, { redirect: 'manual', headers: COOKIE ? { cookie: COOKIE } : {}, signal: AbortSignal.timeout(120_000) })
      const body = res.status === 200 ? await res.text() : ''
      if (res.status >= 500 && i < 2) { await new Promise(r => setTimeout(r, 4000)); continue }
      return { status: res.status, body }
    } catch (e) {
      if (i === 2) return { status: 0, body: '', error: String(e.cause?.code || e.message) }
      await new Promise(r => setTimeout(r, 4000))
    }
  }
}

function jsonLd(html) {
  const out = []
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const v = JSON.parse(decode(m[1]).trim() === m[1].trim() ? m[1] : m[1])
      const walk = n => {
        if (Array.isArray(n)) return n.forEach(walk)
        if (n && typeof n === 'object') { if (n['@type']) out.push(n); if (n['@graph']) walk(n['@graph']); for (const k of Object.keys(n)) if (k !== '@graph' && typeof n[k] === 'object') walk(n[k]) }
      }
      walk(v)
    } catch { out.push({ '@type': '__invalid_json__' }) }
  }
  return out
}
const typesOf = nodes => new Set(nodes.flatMap(n => [].concat(n['@type'])))

const sm = await get('/sitemap.xml')
if (sm.status !== 200) { console.error(`Could not read ${BASE}/sitemap.xml`); process.exit(1) }
const paths = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(decode(m[1])).pathname).filter(p => !SKIP.has(p))

const rows = []
for (const path of paths) {
  const r = await get(path)
  const row = { path, status: r.status, must: [], should: [] }
  rows.push(row)
  if (r.status !== 200) { row.must.push(`page returned ${r.status || r.error}`); continue }
  const html = r.body
  const must = m => row.must.push(m), should = m => row.should.push(m)

  const head = html.slice(0, html.indexOf('</head>') + 7)
  const title = decode((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim()
  const desc = decode((head.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i) || head.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/i) || [])[1] || '').trim()
  const canon = [...head.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/gi)].map(m => decode(m[1]))
  const robots = decode((head.match(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/i) || [])[1] || '')
  const ogImage = (head.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/i) || [])[1]
  const lang = (html.match(/<html[^>]*\blang="([^"]*)"/i) || [])[1]
  Object.assign(row, { title, titleLen: title.length, descLen: desc.length })

  // ---- SEO
  if (!title) must('no <title>'); else if (title.length > 60) must(`title is ${title.length} chars (max 60)`); else if (title.length < 25) should(`title is short (${title.length} chars)`)
  if (!desc) must('no meta description'); else if (desc.length > 160 && path !== '/') must(`description is ${desc.length} chars (max 160)`); else if (desc.length < 110) should(`description is short (${desc.length} chars)`)
  if (canon.length !== 1) must(`${canon.length} canonical tags`); else if (canon[0] !== SITE + path) must(`canonical is ${canon[0]}, expected ${SITE + path}`)
  if (/noindex/i.test(robots)) must('page is noindex')
  if (!ogImage) must('no og:image')
  if (!lang) should('no html lang')

  const main = (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0]
  const h1s = [...main.matchAll(/<h1\b[\s\S]*?<\/h1>/gi)].map(m => text(m[0]))
  row.h1 = h1s[0] || ''
  if (h1s.length !== 1) must(`${h1s.length} H1 tags`)
  const h2s = [...main.matchAll(/<h2\b[\s\S]*?<\/h2>/gi)].map(m => text(m[0])).filter(Boolean)
  row.h2 = h2s.length
  const words = text(main).split(' ').filter(Boolean).length
  row.words = words
  const isBlog = path.startsWith('/blog/') && path !== '/blog/'
  const isHub = ['/', '/blog/', '/case-studies/', '/testimonials/', '/contact-us/', '/knowledge-hub/', '/vendor-domain-test/'].includes(path)
  if (words < 250 && !isHub) should(`thin page: ${words} words`)
  if (h2s.length < 2 && !isHub) should(`only ${h2s.length} H2 headings`)

  const imgs = [...main.matchAll(/<img\b[^>]*>/gi)].map(m => m[0])
  // alt="" is a deliberate "decorative" mark (cover thumbnails in link cards); only a missing alt attribute is a problem
  const noAlt = imgs.filter(i => !/\salt="/i.test(i)).length
  row.imgs = imgs.length
  if (noAlt) should(`${noAlt} of ${imgs.length} images without alt text`)

  const links = [...main.matchAll(/<a\b[^>]*href="([^"#][^"]*)"/gi)].map(m => decode(m[1]))
  const internal = new Set(links.filter(h => h.startsWith('/') || h.startsWith(SITE)).map(h => h.replace(SITE, '').split('?')[0]))
  const external = new Set(links.filter(h => /^https?:\/\//.test(h) && !h.startsWith(SITE) && !/(wa\.me|linkedin\.com\/company\/strat|instagram\.com\/strat)/.test(h)))
  row.internal = internal.size; row.external = external.size
  if (internal.size < 3 && !isHub) should(`only ${internal.size} internal links in the page body`)

  // ---- schema (GEO + AEO)
  const nodes = jsonLd(html), types = typesOf(nodes)
  row.schema = [...types].join(', ')
  if (types.has('__invalid_json__')) must('JSON-LD is not valid JSON')
  if (!types.has('Organization') && !types.has('ProfessionalService') && !types.has('LocalBusiness')) should('no Organization schema')
  if (path !== '/' && !types.has('BreadcrumbList')) should('no BreadcrumbList schema')
  const pageType = ['WebPage', 'Article', 'BlogPosting', 'Service', 'AboutPage', 'CollectionPage', 'ContactPage', 'WebSite', 'ItemList', 'TechArticle', 'NewsArticle', 'Product', 'FAQPage', 'Review'].some(t => types.has(t))
  if (!pageType) should('no WebPage/Article/Service schema')
  const dated = nodes.some(n => n.dateModified || n.datePublished)
  if (!dated && !isHub && path !== '/') should('no datePublished/dateModified in schema')
  const author = nodes.some(n => n.author || n.reviewedBy || n.publisher || n.provider)
  if (!author && path !== '/') should('no author, reviewer or provider in schema')
  const svc = path.startsWith('/services/') && path !== '/services/'
  if (svc && !types.has('Service')) should('service page without Service schema')
  if (svc && !types.has('FAQPage')) should('service page without FAQPage schema')

  // ---- AEO
  const faqNode = nodes.find(n => [].concat(n['@type']).includes('FAQPage'))
  const faqQs = faqNode ? [].concat(faqNode.mainEntity || []).map(q => q.name) : []
  const qH = [...main.matchAll(/<h[2-4]\b[\s\S]*?<\/h[2-4]>/gi)].map(m => text(m[0])).filter(t => /\?\s*$/.test(t))
  row.faq = faqQs.length; row.qHeads = qH.length
  if (faqNode) {
    const flat = t => String(t || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim()
    const pageText = flat(text(main))
    const missing = faqQs.filter(q => q && !pageText.includes(flat(q).slice(0, 40)))
    if (missing.length) must(`FAQPage schema lists ${missing.length} question(s) that are not on the page: "${String(missing[0]).slice(0, 60)}"`)
  } else if (qH.length >= 3) should(`${qH.length} question headings but no FAQPage schema`)
  if (!isHub && !isBlog && path !== '/' && qH.length === 0 && words > 600) should('no question-style headings (AEO)')
  const hasList = /<(ul|ol|table)\b/i.test(main)
  if (!hasList && words > 500) should('no list or table for answer engines to lift')

  // ---- GEO
  const hasSources = /<h[2-4][^>]*>[^<]*(sources?|references?|citations?)\b/i.test(main)
  const stats = (text(main).match(/\b\d[\d,.]*\s?(%|per cent|crore|lakh|x\b)/gi) || []).length
  row.stats = stats; row.sources = hasSources
  if (stats >= 6 && external.size < 2 && !hasSources && !path.startsWith('/case-studies/')) should(`${stats} numbers but no outside sources (GEO)`)
}

// ---- report
const must = rows.filter(r => r.must.length), should = rows.filter(r => r.should.length)
const count = (key, re) => rows.filter(r => r[key].some(m => re.test(m))).length
console.log(`\nSEO / AEO / GEO check: ${rows.length} pages on ${BASE}\n`)
for (const r of rows) {
  if (!r.must.length && !r.should.length) continue
  console.log(r.path)
  for (const m of r.must) console.log(`   MUST   ${m}`)
  for (const m of r.should) console.log(`   should ${m}`)
}
const clean = rows.filter(r => !r.must.length && !r.should.length).length
console.log(`\n${rows.length} pages: ${clean} clean, ${should.length - must.length} with only "should fix" items, ${must.length} with "must fix" items.`)
const kinds = {}
for (const r of rows) for (const m of [...r.must, ...r.should]) { const k = m.replace(/\d+/g, 'N').replace(/"[^"]*"/g, '"…"'); kinds[k] = (kinds[k] || 0) + 1 }
console.log('\nBy kind:'); for (const [k, v] of Object.entries(kinds).sort((a, b) => b[1] - a[1])) console.log(`  ${String(v).padStart(3)}  ${k}`)
if (JSON_OUT) writeFileSync(JSON_OUT, JSON.stringify(rows, null, 1))
process.exit(must.length ? 1 : 0)
