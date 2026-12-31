// Browser side: after a "Book your free AI audit" form has saved its lead in Supabase, pass the same details to
// /api/audit-lead, which creates the lead in Zoho CRM. It is fire-and-forget: the thank-you message never waits for it
// and a failure never shows to the visitor (the lead is already safe in the `leads` table).
import { readAttribution } from '@/lib/attribution'

export function sendLeadToCrm({ name, email, phone, company, message, source }) {
  try {
    fetch('/api/audit-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, company, message, source, url: window.location.href, attr: readAttribution() }),
      keepalive: true, // still goes out if the visitor leaves the page right away
    }).catch(() => {})
  } catch { /* never block the form */ }
}

// After a form has saved its lead (and handed it to sendLeadToCrm), take the visitor to the thank-you page.
// The form's own in-place thank-you message stays in place as a fallback in case the navigation does not happen.
export const THANK_YOU_PATH = '/free-ai-audit/thank-you/'
export function goToThankYou() {
  try { window.location.assign(THANK_YOU_PATH) } catch { /* the in-place thank-you message is already showing */ }
}
