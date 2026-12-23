// Offline test of src/lib/zoho.mjs: field mapping, token handling, duplicate and error cases. Needs no network and no Zoho account:
// fetch is replaced by a stand-in. Run:  node scripts/test-zoho-lead.mjs
import assert from 'node:assert/strict'
import { buildLead, splitName, createLead, zohoConfigured, resetZohoCache } from '../src/lib/zoho.mjs'

let passed = 0
const test = async (name, fn) => { try { resetZohoCache(); await fn(); passed++; console.log('  ok  ', name) } catch (e) { console.error('  FAIL', name, '\n      ', e.message); process.exitCode = 1 } }
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

function stub(handler) {
  const calls = []
  globalThis.fetch = async (url, init = {}) => {
    const call = { url: String(url), method: init.method || 'GET', headers: init.headers || {}, body: init.body ? (String(init.body).startsWith('{') ? JSON.parse(init.body) : String(init.body)) : null }
    calls.push(call)
    return handler(call, calls.length)
  }
  return calls
}
const TOKEN = () => json({ access_token: 'tok1', api_domain: 'https://www.zohoapis.test', expires_in: 3600 }) // a new response each time: a body can be read once
Object.assign(process.env, { ZOHO_CLIENT_ID: 'cid', ZOHO_CLIENT_SECRET: 'sec', ZOHO_REFRESH_TOKEN: 'ref', ZOHO_DC: 'test' })
delete process.env.ZOHO_LEAD_SOURCE
delete process.env.ZOHO_ACCOUNTS_URL
delete process.env.ZOHO_API_URL

const lead = { name: 'Priya Raman', email: 'Priya@Acme.example', phone: '+91 98765 43210', company: 'Acme Mills', message: 'Website free audit request.\nAbout their business: ring frames', source: 'free-ai-audit', url: 'https://stratai.io/free-ai-audit/' }

console.log('mapping')
await test('first and last name are split', () => {
  assert.deepEqual(splitName('Priya Raman'), { first: 'Priya', last: 'Raman' })
  assert.deepEqual(splitName('  A. P. J.  Abdul   Kalam '), { first: 'A.', last: 'P. J. Abdul Kalam' })
  assert.deepEqual(splitName('Priya'), { first: 'Priya', last: '(not given)' })
  assert.deepEqual(splitName(''), { first: '-', last: '(not given)' })
})
await test('every mandatory Zoho field is filled', () => {
  const r = buildLead({ name: 'Priya', email: 'a@b.co' })
  for (const k of ['First_Name', 'Last_Name', 'Company', 'Email']) assert.ok(r[k], k)
  assert.equal(r.Company, 'Not given')
  assert.equal('Phone' in r, false)
  assert.equal('Landing_Page' in r, false)
})
await test('full lead maps to the Zoho fields', () => {
  const r = buildLead(lead)
  assert.equal(r.First_Name, 'Priya'); assert.equal(r.Last_Name, 'Raman'); assert.equal(r.Company, 'Acme Mills')
  assert.equal(r.Email, 'priya@acme.example'); assert.equal(r.Phone, '+91 98765 43210'); assert.equal(r.Mobile, '+91 98765 43210')
  assert.equal(r.Lead_Source, 'Inbound Campaign'); assert.equal(r.Landing_Page, 'https://stratai.io/free-ai-audit/')
  assert.match(r.Description, /About their business: ring frames/); assert.match(r.Description, /Page: https:\/\/stratai\.io\/free-ai-audit\//); assert.match(r.Description, /Form: free-ai-audit/)
})
await test('Lead Source can be changed with ZOHO_LEAD_SOURCE', () => {
  process.env.ZOHO_LEAD_SOURCE = 'Paid Ads'
  assert.equal(buildLead(lead).Lead_Source, 'Paid Ads')
  delete process.env.ZOHO_LEAD_SOURCE
})
await test('long and odd values are cut to the Zoho field lengths', () => {
  const r = buildLead({ name: 'X'.repeat(300) + ' ' + 'Y'.repeat(300), email: 'a@b.co', company: 'C'.repeat(500), phone: '9'.repeat(80), message: 'M'.repeat(50000), url: 'javascript:alert(1)' })
  assert.ok(r.First_Name.length <= 40 && r.Last_Name.length <= 80 && r.Company.length <= 200 && r.Phone.length <= 30 && r.Description.length <= 32000)
  assert.equal('Landing_Page' in r, false, 'only http(s) addresses are kept')
})
await test('where the visitor came from goes to the Zoho fields and the note text', () => {
  const attr = { landing: 'https://stratai.io/?utm_source=linkedin&utm_medium=social&utm_campaign=diwali', referrer: 'https://www.linkedin.com/feed/', prev: '/services/hr-ai/', utm: { source: 'linkedin', medium: 'social', campaign: 'diwali' } }
  const r = buildLead({ ...lead, attr })
  assert.equal(r.Landing_Page, 'https://stratai.io/free-ai-audit/')
  assert.equal(r.First_Visited_URL, attr.landing); assert.equal(r.Referrer, attr.referrer); assert.equal(r.UTM_sources, 'linkedin / social / free-ai-audit / diwali / from services/hr-ai'); assert.match(r.Description, /Form page: Book audit page/)
  for (const re of [/Page: https:\/\/stratai\.io\/free-ai-audit\//, /First page visited: https:\/\/stratai\.io\/\?utm_source=linkedin/, /Came from page: Service: hr-ai \(\/services\/hr-ai\/\)/, /Referrer: https:\/\/www\.linkedin\.com/, /UTM: source=linkedin, medium=social, campaign=diwali/]) assert.match(r.Description, re)
})
await test('a visit with no tracking data adds nothing, and localhost addresses are left out', () => {
  const r = buildLead({ ...lead, attr: { landing: '', referrer: '', prev: '', utm: {} } })
  for (const k of ['First_Visited_URL', 'Referrer']) assert.equal(k in r, false, k)
  assert.equal(r.UTM_sources, 'website / audit-form / free-ai-audit')
  assert.doesNotMatch(r.Description, /First page visited|Came from|Referrer|UTM/)
  const blog = buildLead({ ...lead, attr: { prev: '/blog/ai-quality-inspection/' } })
  assert.equal(blog.UTM_sources, 'website / audit-form / free-ai-audit / from blog/ai-quality-inspection')
  assert.match(blog.Description, /Came from page: Blog post: ai-quality-inspection \(\/blog\/ai-quality-inspection\/\)/)
  assert.equal(buildLead({ ...lead, attr: { prev: '/' } }).UTM_sources, 'website / audit-form / free-ai-audit / from home')
  for (const [u, slug, label] of [['https://stratai.io/', 'home', 'Home page'], ['https://stratai.io/about-us/', 'about-us', 'About page'], ['https://stratai.io/free-ai-audit/#audit', 'free-ai-audit', 'Book audit page'], ['https://stratai.io/services/hr-ai/', 'services-hr-ai', 'Service: hr-ai'], ['https://stratai.io/case-studies/tirupur-buying-house/', 'case-studies-tirupur-buying-house', 'Case study: tirupur-buying-house'], ['https://stratai.io/industries/textile-spinning/', 'industries-textile-spinning', 'Industry: textile-spinning'], ['https://stratai.io/solutions/quality-ai/', 'solutions-quality-ai', 'Solution: quality-ai'], ['https://stratai.io/blog/ai-quality-inspection/', 'blog-ai-quality-inspection', 'Blog post: ai-quality-inspection'], ['https://stratai.io/claude-training/', 'claude-training', 'Claude training page'], ['https://stratai.io/contact/', 'contact', 'Contact page']]) {
    const b = buildLead({ ...lead, url: u }); assert.equal(b.UTM_sources, `website / audit-form / ${slug}`); assert.match(b.Description, new RegExp('Form page: ' + label))
  }
  const d = buildLead({ ...lead, url: 'http://localhost:3000/free-ai-audit/', attr: { landing: 'http://localhost:3000/', referrer: 'http://127.0.0.1:3000/x' } })
  for (const k of ['Landing_Page', 'First_Visited_URL', 'Referrer']) assert.equal(k in d, false, k)
})

console.log('talking to Zoho')
await test('creates a lead: token first, then the lead', async () => {
  const calls = stub((c) => c.url.includes('/oauth/') ? TOKEN() : json({ data: [{ code: 'SUCCESS', details: { id: '111' } }] }))
  const out = await createLead(lead)
  assert.deepEqual(out, { result: 'created', id: '111', noted: true })
  assert.equal(calls.length, 3, 'token, lead, then the note')
  assert.equal(calls[2].url, 'https://www.zohoapis.test/crm/v6/Notes'); assert.match(calls[2].body.data[0].Note_Content, /ring frames/); assert.deepEqual(calls[2].body.data[0].Parent_Id, { module: { api_name: 'Leads' }, id: '111' })
  assert.equal(calls[0].url, 'https://accounts.zoho.test/oauth/v2/token'); assert.match(calls[0].body, /grant_type=refresh_token/)
  assert.equal(calls[1].url, 'https://www.zohoapis.test/crm/v6/Leads'); assert.equal(calls[1].headers.Authorization, 'Zoho-oauthtoken tok1')
  assert.deepEqual(calls[1].body.trigger, ['workflow']); assert.equal(calls[1].body.data.length, 1)
})
await test('the access token is reused for the next lead', async () => {
  const calls = stub((c) => c.url.includes('/oauth/') ? TOKEN() : json({ data: [{ code: 'SUCCESS', details: { id: '1' } }] }))
  await createLead(lead); await createLead({ ...lead, email: 'b@acme.example' })
  assert.equal(calls.filter(c => c.url.includes('/oauth/')).length, 1)
})
await test('a failed note does not fail the lead', async () => {
  stub((c) => c.url.includes('/oauth/') ? TOKEN() : c.url.endsWith('/Notes') ? json({ code: 'OAUTH_SCOPE_MISMATCH' }, 401) : json({ data: [{ code: 'SUCCESS', details: { id: '7' } }] }))
  assert.deepEqual(await createLead(lead), { result: 'created', id: '7', noted: false })
})
await test('a refused token is refreshed once and the call retried', async () => {
  let leadCalls = 0, tokens = 0
  const calls = stub((c) => {
    if (c.url.includes('/oauth/')) { tokens++; return json({ access_token: 'tok' + tokens, api_domain: 'https://www.zohoapis.test', expires_in: 3600 }) }
    return ++leadCalls === 1 ? json({ code: 'INVALID_TOKEN' }, 401) : json({ data: [{ code: 'SUCCESS', details: { id: '9' } }] })
  })
  assert.equal((await createLead(lead)).result, 'created')
  assert.equal(tokens, 2); assert.equal(calls.at(-1).headers.Authorization, 'Zoho-oauthtoken tok2')
})
await test('an email already in Zoho is not overwritten: a note is added', async () => {
  const calls = stub((c) => {
    if (c.url.includes('/oauth/')) return TOKEN()
    if (c.url.endsWith('/Leads')) return json({ data: [{ code: 'DUPLICATE_DATA', details: { api_name: 'Email', duplicate_record: { id: '555' } } }] }, 202)
    return json({ data: [{ code: 'SUCCESS' }] })
  })
  const out = await createLead(lead)
  assert.deepEqual(out, { result: 'duplicate', id: '555', noted: true })
  const note = calls.at(-1)
  assert.equal(note.url, 'https://www.zohoapis.test/crm/v6/Notes'); assert.equal(note.body.data[0].Parent_Id.id, '555')
  assert.match(note.body.data[0].Note_Content, /ring frames/)
  assert.equal(calls.filter(c => c.url.endsWith('/Leads')).length, 1, 'no second insert and no update')
})
await test('Zoho refusing a field gives a short reason without personal data', async () => {
  stub((c) => c.url.includes('/oauth/') ? TOKEN() : json({ data: [{ code: 'INVALID_DATA', details: { api_name: 'Lead_Source' }, message: 'invalid data' }] }, 400))
  await assert.rejects(() => createLead(lead), (e) => /INVALID_DATA field Lead_Source/.test(e.message) && !/priya|acme|98765/i.test(e.message))
})
await test('a failed token refresh throws', async () => {
  stub(() => json({ error: 'invalid_client' }, 200))
  await assert.rejects(() => createLead(lead), /token refresh failed.*invalid_client/)
})
await test('zohoConfigured is false while a setting is missing', () => {
  assert.equal(zohoConfigured(), true)
  const keep = process.env.ZOHO_DC; delete process.env.ZOHO_DC
  assert.equal(zohoConfigured(), false)
  process.env.ZOHO_DC = keep
})

console.log(process.exitCode ? '\nSOME TESTS FAILED' : `\nALL ${passed} TESTS PASS`)
