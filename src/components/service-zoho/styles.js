import { ECOMMERCE_CSS } from '../service-ecommerce/styles'

// The Zoho CRM AI page reuses the e-commerce, marketing automation and Services hub styles (ec-, mk-, sv- and sp- classes, the
// website's own colours); this adds what only this page has (zh- classes): the manufacturer cards and the Zoho vs HubSpot table.
export const ZOHO_CSS = ECOMMERCE_CSS + `
.ec-dark p + p{margin-top:12px}
.zh-man{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:34px}
.zh-mc{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:22px}
.zh-mc h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0 0 8px}
.zh-mc p{margin:0;font-size:15px;line-height:1.55;color:var(--text2)}
.zh-cmp td:first-child{font-weight:700;width:18%}
.zh-cmp th.us{color:var(--orange-ink)}
.zh-cmp td:nth-child(2){font-weight:600}
@media (max-width:960px){.zh-man{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.zh-man{grid-template-columns:1fr}}
`
