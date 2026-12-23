// Server-only. Sends a free AI audit request to Zoho CRM as a Lead (Zoho CRM API v6).
//
// Settings (environment variables, never in the code):
//   ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN  from a "Self Client" made in the Zoho API console
//   ZOHO_DC            the Zoho data centre of the CRM: in, com, eu, com.au, jp, ca, sa or com.cn (crm.zoho.in -> in)
//   ZOHO_LEAD_SOURCE   optional: a value of the Lead Source picklist (default "Inbound Campaign")
//   ZOHO_ACCOUNTS_URL, ZOHO_API_URL   optional: only the tests use these, to point at a mock server
// With the first four missing, zohoConfigured() is false and the route does nothing (the form still saves the lead in Supabase).
//
// Zoho's Leads layout here makes First Name, Last Name, Company and Email mandatory, so the helper always fills them.
// A lead whose email is already in Zoho is NOT overwritten: a note is added to the existing lead instead.
// A new lead also gets a Note with the visitor's message, because this Zoho layout silently drops the Description field.

const TIMEOUT_MS = 8000
let cached = null // { token, api, exp }

export function zohoConfigured() {
  const e = process.env
  return Boolean(e.ZOHO_CLIENT_ID && e.ZOHO_CLIENT_SECRET && e.ZOHO_REFRESH_TOKEN && e.ZOHO_DC)
}

// Trim, drop control characters, cut to the Zoho field length.
export const cut = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, n)

export function splitName(full) {
  const parts = cut(full, 120).split(/\s+/).filter(Boolean)
  if (parts.length <= 1) return { first: parts[0] || '-', last: '(not given)' }
  return { first: parts[0], last: parts.slice(1).join(' ') }
}

// An address Zoho's Website-type fields accept: http(s) and a real host (Zoho refuses localhost with INVALID_DATA, checked 2026-12-22).
export function publicUrl(v) {
  const s = cut(v, 450)
  try {
    const u = new URL(s)
    if (!/^https?:$/.test(u.protocol)) return ''
    if (/^(localhost|127\.|\[::1\])/.test(u.hostname) || u.hostname.endsWith('.localhost')) return ''
    return s
  } catch { return '' }
}

// Which page of the site a form was filled in, from its address: { slug: 'home', label: 'Home page' }.
const PAGE_NAMES = {
  '': ['home', 'Home page'], 'about-us': ['about-us', 'About page'], 'free-ai-audit': ['free-ai-audit', 'Book audit page'],
  'engagement-model': ['engagement-model', 'How we work page'], services: ['services', 'Services page'],
  solutions: ['solutions', 'Solutions page'], industries: ['industries', 'Industries page'], 'case-studies': ['case-studies', 'Case studies page'],
  blog: ['blog', 'Blog'], testimonials: ['testimonials', 'Testimonials page'], contact: ['contact', 'Contact page'],
  'knowledge-hub': ['knowledge-hub', 'Knowledge Hub page'], 'vendor-domain-test': ['vendor-domain-test', 'Vendor domain test page'],
  'claude-training': ['claude-training', 'Claude training page'], 'claude-solutions': ['claude-solutions', 'Claude solutions page'],
  'claude-partner': ['claude-partner', 'Claude partner page'], 'claude-implementation': ['claude-implementation', 'Claude implementation page'],
}
// A page inside a section: /blog/<post>/, /case-studies/<study>/, /services/<service>/, /industries/<industry>/, /solutions/<solution>/
const SECTIONS = { blog: 'Blog post', 'case-studies': 'Case study', services: 'Service', industries: 'Industry', solutions: 'Solution' }
export function pageOf(url) {
  try {
    const parts = new URL(String(url)).pathname.split('/').filter(Boolean)
    const slug = parts.join('-') || 'home'
    const hit = PAGE_NAMES[parts.join('/')]
    if (hit) return { slug: hit[0], label: hit[1] }
    if (SECTIONS[parts[0]] && parts.length === 2) return { slug, label: `${SECTIONS[parts[0]]}: ${parts[1]}` }
    const words = parts.map(p => p.replace(/-/g, ' ')).join(' / ')
    return { slug, label: `${words.charAt(0).toUpperCase()}${words.slice(1)} page` }
  } catch { return null }
}

// The text kept on the lead (and in the note when the person is already in Zoho).
export function describe(l) {
  const lines = [cut(l.message, 4000) || 'Free AI audit request from the website.']
  const url = /^https?:\/\//i.test(l.url || '') ? cut(l.url, 450) : ''
  if (url) lines.push('', `Page: ${url}`)
  const pg = pageOf(l.url)
  if (pg) lines.splice(1, 0, `Form page: ${pg.label}`)
  const a = l.attr || {}
  const first = /^https?:\/\//i.test(a.landing || '') ? cut(a.landing, 450) : ''
  if (first && first !== url) lines.push(`First page visited: ${first}`)
  if (a.prev) { const from = pageOf('https://x.invalid' + cut(a.prev, 120)); lines.push(`Came from page: ${from ? from.label + ' (' + cut(a.prev, 120) + ')' : cut(a.prev, 120)}`) }
  if (/^https?:\/\//i.test(a.referrer || '')) lines.push(`Referrer: ${cut(a.referrer, 450)}`)
  const utm = Object.entries(a.utm || {}).filter(([, v]) => v).map(([k, v]) => `${k}=${cut(v, 100)}`).join(', ')
  if (utm) lines.push(`UTM: ${utm}`)
  if (l.source) lines.push(`Form: ${cut(l.source, 60)}`)
  return lines.join('\n')
}

// The Zoho Leads record for one request.
export function buildLead(l) {
  const { first, last } = splitName(l.name)
  const phone = cut(l.phone, 30)
  const url = publicUrl(l.url)
  const a = l.attr || {}
  const rec = {
    First_Name: first.slice(0, 40),
    Last_Name: last.slice(0, 80),
    Company: cut(l.company, 200) || 'Not given',
    Email: cut(l.email, 100).toLowerCase(),
    Lead_Source: cut(process.env.ZOHO_LEAD_SOURCE, 120) || 'Inbound Campaign',
    Description: describe(l).slice(0, 32000),
  }
  if (phone) { rec.Phone = phone; rec.Mobile = phone }
  if (url) rec.Landing_Page = url                      // the page the form was filled in
  const firstUrl = publicUrl(a.landing)
  if (firstUrl) rec.First_Visited_URL = firstUrl             // Zoho "First Page Visited": where the visit started
  const ref = publicUrl(a.referrer)
  if (ref) rec.Referrer = ref                          // the outside site they came from
  // "UTM sources" always says where the request came from: <source> / <medium> / <page>[ / <campaign>]. With no tagged link the
  // source is "website" and the medium "audit-form", so the CRM list shows e.g. "website / audit-form / home" or
  // "linkedin / social / about-us / diwali" for a visitor who arrived through a tagged link.
  const pg = pageOf(l.url)
  const from = a.prev ? cut(a.prev, 120).split('/').filter(Boolean).join('/') || 'home' : '' // the page they were on just before, e.g. blog/<post>
  if (pg) rec.UTM_sources = cut([a.utm?.source || 'website', a.utm?.medium || 'audit-form', pg.slug, a.utm?.campaign, from && `from ${from}`].filter(Boolean).join(' / '), 255)
  return rec
}

async function call(url, init) {
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(url, { ...init, signal: ctl.signal, cache: 'no-store' })
    const text = await res.text()
    let json = null
    try { json = text ? JSON.parse(text) : null } catch { /* not JSON */ }
    return { status: res.status, json }
  } finally {
    clearTimeout(timer)
  }
}

async function access() {
  if (cached && cached.exp > Date.now() + 60_000) return cached
  const e = process.env
  const dc = cut(e.ZOHO_DC, 10)
  const accounts = e.ZOHO_ACCOUNTS_URL || `https://accounts.zoho.${dc}`
  const body = new URLSearchParams({
    refresh_token: e.ZOHO_REFRESH_TOKEN, client_id: e.ZOHO_CLIENT_ID, client_secret: e.ZOHO_CLIENT_SECRET, grant_type: 'refresh_token',
  })
  const { status, json } = await call(`${accounts}/oauth/v2/token`, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body,
  })
  if (!json?.access_token) throw new Error(`Zoho token refresh failed (${status}${json?.error ? ` ${json.error}` : ''})`)
  cached = {
    token: json.access_token,
    api: e.ZOHO_API_URL || json.api_domain || `https://www.zohoapis.${dc}`,
    exp: Date.now() + (json.expires_in || 3600) * 1000,
  }
  return cached
}

async function api(method, path, body) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const a = await access()
    const r = await call(a.api + path, {
      method,
      headers: { Authorization: `Zoho-oauthtoken ${a.token}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (r.status !== 401) return r
    cached = null // the access token was refused: get a fresh one and try once more
  }
  throw new Error('Zoho refused the access token twice')
}

export function resetZohoCache() { cached = null }

// A Note on a lead. Uses the general /Notes endpoint: /Leads/{id}/Notes is refused with OAUTH_SCOPE_MISMATCH by the two
// permissions this integration has (leads.CREATE and notes.CREATE); /Notes works with them (checked 2026-12-22).
async function addNote(leadId, title, content) {
  const n = await api('POST', '/crm/v6/Notes', {
    data: [{ Note_Title: title, Note_Content: String(content).slice(0, 32000), Parent_Id: { module: { api_name: 'Leads' }, id: leadId } }],
  })
  return n.json?.data?.[0]?.code === 'SUCCESS'
}

// Returns { result: 'created' | 'duplicate', id, noted? }; throws with a short reason (no personal data) when Zoho refuses.
export async function createLead(input) {
  const rec = buildLead(input)
  const r = await api('POST', '/crm/v6/Leads', { data: [rec], trigger: ['workflow'] })
  const row = r.json?.data?.[0]
  if (row?.code === 'SUCCESS') {
    // This Zoho Leads layout drops the Description field without an error (checked 2026-12-22 with a test lead), so the
    // visitor's message is also saved as a Note on the new lead. A Note that fails never fails the lead.
    const id = row.details?.id || null
    let noted = false
    if (id) {
      try {
        noted = await addNote(id, 'Free AI audit request (website)', describe(input))
      } catch { /* the lead is already in Zoho */ }
    }
    return { result: 'created', id, noted }
  }
  if (row?.code === 'DUPLICATE_DATA') {
    const id = row.details?.duplicate_record?.id || row.details?.id || null
    let noted = false
    if (id) {
      noted = await addNote(id, 'Asked for a free AI audit again (website)', describe(input))
    }
    return { result: 'duplicate', id, noted }
  }
  const field = row?.details?.api_name ? ` field ${row.details.api_name}` : ''
  throw new Error(`Zoho did not create the lead (HTTP ${r.status}, ${row?.code || r.json?.code || 'no code'}${field})`)
}
