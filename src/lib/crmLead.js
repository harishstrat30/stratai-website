// Browser side: after a "Book your free AI audit" form has saved its lead in Supabase, pass the same details to
// /api/audit-lead, which creates the lead in Zoho CRM. It is fire-and-forget: the thank-you message never waits for it
// and a failure never shows to the visitor (the lead is already safe in the `leads` table).
export function sendLeadToCrm({ name, email, phone, company, message, source, city, state, country }) {
  try {
    fetch('/api/audit-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, company, message, source, city, state, country, url: window.location.href }),
      keepalive: true, // still goes out if the visitor leaves the page right away
    }).catch(() => {})
  } catch { /* never block the form */ }
}

// City, State and Country: asked (all required, Country starts as India) on every free-audit form. The `leads` table has no column for them, so they travel in
// the lead's message ("Location: City, State, Country.") and, separately, to the CRM, where only City has its own Zoho field
// (this Zoho Leads layout has no State or Country field, so those two are kept in the Note).
// Usage in a form: `const place = readPlace(fd)`, `const bad = placeError(place)`, add `placeLine(place)` to the message,
// then `sendLeadToCrm({ ...row, ...place })`.
const clean = v => (v == null ? '' : String(v)).replace(/\s+/g, ' ').trim().slice(0, 100)
export const readPlace = fd => ({ city: clean(fd.get('city')), state: clean(fd.get('state')), country: clean(fd.get('country')) })
export const placeError = p => (p.city && p.state && p.country ? '' : 'Please enter your city, state and country.')
export const placeLine = p => `Location: ${p.city}, ${p.state}, ${p.country}.`
