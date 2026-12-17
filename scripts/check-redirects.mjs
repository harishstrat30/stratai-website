// Checks every row of "StratAI 301 Redirect Sheet.xlsx" (exported to scripts/redirect-sheet.json) against a running site.
//
//   node scripts/check-redirects.mjs                      -> http://localhost:3000
//   node scripts/check-redirects.mjs https://example.com  -> any other site
//
// For each row it checks:
//   301 rows          the old address answers 301, the Location is the final address (closing slash, same query),
//                     and that final address answers 200 straight away (one hop, no second redirect).
//   "No redirect" row the address answers 200 and does not redirect.
//   "Link update" row an address with # never reaches the server, so only the new page is checked: it must answer 200.
// It also checks the "New pages" tab (every page must answer 200) and the rule that a lowercase/closing-slash
// request is answered in one hop.
//
// Exit code 0 = everything passed, 1 = at least one failure.

import { readFileSync } from 'node:fs'

const BASE = ((process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : '') || 'http://localhost:3000').replace(/\/+$/, '')
const sheet = JSON.parse(readFileSync(new URL('./redirect-sheet.json', import.meta.url), 'utf8'))

const TIMEOUT = 120_000
// For a protected Vercel preview: CHECK_COOKIE="_vercel_jwt=..." is sent with every request
const COOKIE = process.env.CHECK_COOKIE || ''
// A local dev server compiles each page on its first visit and can fail when several requests hit a route being compiled,
// so on localhost the pages are requested one at a time.
const PARALLEL = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(BASE) ? 1 : 4

async function hit(path) {
  const started = Date.now()
  try {
    const res = await fetch(BASE + path, { redirect: 'manual', headers: COOKIE ? { cookie: COOKIE } : {}, signal: AbortSignal.timeout(TIMEOUT) })
    await res.arrayBuffer().catch(() => {})
    return { status: res.status, location: res.headers.get('location'), ms: Date.now() - started }
  } catch (e) {
    return { status: 0, error: String(e.cause?.code || e.message), ms: Date.now() - started }
  }
}

// Location header -> path + query on this site (null when it points to another site)
function localPath(location) {
  if (!location) return null
  const u = new URL(location, BASE + '/')
  const here = new URL(BASE)
  if (u.host !== here.host) return location
  return u.pathname + u.search
}

const results = []
const record = (group, label, ok, detail, key) => results.push({ group, label, ok, detail, key })

// Run `items` through `fn` with a few requests in flight at a time
async function pool(items, size, fn) {
  let next = 0
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < items.length) { const i = next++; await fn(items[i], i) }
  }))
}

const finalCache = new Map()
async function finalStatus(path) {
  if (!finalCache.has(path)) finalCache.set(path, hit(path))
  return finalCache.get(path)
}

// Deliberate departures from the sheet, decided after it was written: the service was taken off the site on 2026-12-02, so its address
// now redirects to /services/ instead of only gaining a closing slash.
const CHANGED_AFTER_SHEET = { '/services/autonomous-agent-systems': '/services/' }

// Templates are hidden while SHOW_TEMPLATES is false in src/lib/nav.js (2026-12-17). The sheet's template rows keep their 301, but the
// address they land on is meant to answer 404 (a template page) or 307 to the Knowledge Hub (the Templates filter), not 200.
const TEMPLATES_HIDDEN = /export const SHOW_TEMPLATES\s*=\s*false/.test(readFileSync(new URL('../src/lib/nav.js', import.meta.url), 'utf8'))
const heldStatus = row => !TEMPLATES_HIDDEN ? 0
  : /^\/knowledge-hub\/\?type=template(&|$)/.test(row.new) ? 307
  : /^\/knowledge-hub\/(sales-automation-templates|content-marketing-template)\/$/.test(row.new) ? 404
  : 0

await pool(sheet.redirects, PARALLEL, async sheetRow => {
  const row = CHANGED_AFTER_SHEET[sheetRow.old] ? { ...sheetRow, new: CHANGED_AFTER_SHEET[sheetRow.old] } : sheetRow
  const label = `${row.type.padEnd(11)} ${row.old}  ->  ${row.new}`

  if (row.type === 'No redirect') {
    const r = await hit(row.old)
    record('Redirects', label, r.status === 200, r.status === 200 ? 'answers 200' : `got ${r.status} ${r.location || r.error || ''}`, row.old)
    return
  }

  if (row.type === 'Link update') {
    // The part after # never reaches the server: the new page just has to exist.
    const r = await finalStatus(row.new)
    record('Redirects', label, r.status === 200, r.status === 200 ? 'new page answers 200' : `new page answers ${r.status || r.error}`, row.old)
    return
  }

  // 301 rows
  const first = await hit(row.old)
  if (first.status !== 301) {
    record('Redirects', label, false, `old address answers ${first.status}${first.location ? ' to ' + first.location : ''}${first.error ? ' (' + first.error + ')' : ''}, not 301`, row.old)
    return
  }
  const got = localPath(first.location)
  if (got !== row.new) {
    record('Redirects', label, false, `301 goes to ${first.location}, sheet says ${row.new}`, row.old)
    return
  }
  const last = await finalStatus(row.new)
  const held = heldStatus(row)
  if (held) {
    const ok = last.status === held
    record('Redirects', label, ok, ok ? `301 is right; Templates are hidden, so ${row.new} answers ${held} as intended` : `Templates are hidden, so ${row.new} should answer ${held}, got ${last.status || last.error}`, row.old)
    return
  }
  if (last.status !== 200) {
    record('Redirects', label, false, `301 is right, but ${row.new} answers ${last.status || last.error}${last.location ? ' to ' + last.location : ''}`, row.old)
    return
  }
  record('Redirects', label, true, '301, one hop, final address answers 200', row.old)
})

// "New pages" tab: every page has to exist
await pool(sheet.newPages, PARALLEL, async p => {
  const path = p[0]
  const r = await finalStatus(path)
  record('New pages', path, r.status === 200, r.status === 200 ? 'answers 200' : `answers ${r.status || r.error}${r.location ? ' to ' + r.location : ''}`, path)
})

// Rules tab spot checks: closing slash, lowercase, query kept, one hop
const rules = [
  ['/contact', '/contact/'],
  ['/Contact', '/contact/'],
  ['/blog/ai-lean-manufacturing-nine-wastes?utm_source=x', '/blog/ai-lean-manufacturing-nine-wastes/?utm_source=x'],
  ['/knowledge-hub?type=template&page=2', '/knowledge-hub/?type=template&page=2'],
]
for (const [from, to] of rules) {
  const r = await hit(from)
  const got = localPath(r.location)
  record('Rules', `${from}  ->  ${to}`, r.status === 301 && got === to, r.status === 301 && got === to ? '301 in one hop' : `got ${r.status} ${r.location || r.error || ''}`)
}

// Optional: --json <file> saves every result (used to build the final report)
const jsonAt = process.argv.indexOf('--json')
if (jsonAt > -1 && process.argv[jsonAt + 1]) {
  const { writeFileSync } = await import('node:fs')
  writeFileSync(process.argv[jsonAt + 1], JSON.stringify({ base: BASE, results }, null, 1))
}

// Report
const groups = [...new Set(results.map(r => r.group))]
let failed = 0
for (const g of groups) {
  const rows = results.filter(r => r.group === g)
  const bad = rows.filter(r => !r.ok)
  failed += bad.length
  console.log(`\n== ${g}: ${rows.length - bad.length} of ${rows.length} pass ==`)
  for (const r of bad) console.log(`  FAIL  ${r.label}\n        ${r.detail}`)
}
console.log(`\n${failed === 0 ? 'ALL PASS' : failed + ' FAILED'}  (checked ${results.length} items against ${BASE})`)
process.exit(failed === 0 ? 0 : 1)
