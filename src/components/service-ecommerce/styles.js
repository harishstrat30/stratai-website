import { MARKETING_CSS } from '../service-marketing/styles'

// The e-commerce AI page reuses the Services hub and marketing automation page styles (sp-, sv- and mk- classes, the website's
// own colours); this adds what only this page has (ec- classes): the stat strip, the "why profit" card, the capability cards and the
// numbered how-it-works cards.
export const ECOMMERCE_CSS = MARKETING_CSS + `
.ec-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;padding-top:34px;padding-bottom:34px}
.ec-stats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.05;letter-spacing:-.03em}
.ec-stats span{display:block;margin-top:6px;font-size:14px;color:var(--text2)}
.ec-statbar{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}

.ec-two{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:start}
.ec-two h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:-.03em;margin:0 0 16px}
.ec-two .b{font-size:18px;line-height:1.6;font-weight:700;margin:0 0 14px;max-width:620px}
.ec-two .p{font-size:16px;line-height:1.7;color:var(--text2);margin:0;max-width:620px}
.ec-dark{background:var(--bg-dark);color:#fff;border-radius:var(--r-card);padding:28px}
.ec-dark h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 12px;color:#fff}
.ec-dark p{margin:0;font-size:16px;line-height:1.65;color:rgba(255,255,255,.78)}

.ec-chead{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;flex-wrap:wrap}
.ec-chead > div{flex:1 1 520px}
.ec-chead .sp-lead{flex:0 1 340px;font-size:16px;color:var(--text)}
.ec-caps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:34px}
.ec-cap{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden}
.ec-cap .hp-sv{height:176px}
.ec-cb{display:flex;flex-direction:column;flex:1;padding:18px 20px 22px}
.ec-cb h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0 0 8px}
.ec-cb p{margin:0 0 16px;font-size:15px;line-height:1.55;color:var(--text2)}
.ec-cb .mk-chips{margin-top:auto}

.ec-pi{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.ec-pc{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:28px}
.ec-pc h2{font-family:var(--font-display);font-size:var(--fs-h2-article);line-height:1.2;letter-spacing:-.03em;margin:0 0 14px}
.ec-pc .b{font-size:16px;line-height:1.6;margin:0 0 16px}
.ec-pc .b b{font-weight:700}
.ec-steps{margin:0 0 22px;padding:0;list-style:none;display:grid;gap:10px}
.ec-steps li{display:flex;align-items:center;gap:12px;font-size:15px}
.ec-steps i{flex:none;width:24px;height:24px;border-radius:50%;background:var(--orange-light);color:var(--orange-ink);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:12px;font-weight:700}
.ec-pc .sp-visual{margin-top:auto}

.ec-sup{display:inline-block;padding:3px 11px;border-radius:var(--r-pill);background:var(--bg3);font-size:12px;font-weight:700;color:var(--text2);white-space:nowrap}
.ec-sup.native{background:#DDF3E5;color:#14683A}

.ec-res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.ec-resc{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:20px}
.ec-resc b{display:block;font-family:var(--font-display);font-size:17px;margin-bottom:6px}
.ec-resc span{font-size:15px;line-height:1.5;color:var(--text2)}

@media (max-width:1180px){.ec-caps{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:960px){.ec-two,.ec-pi{grid-template-columns:1fr;gap:28px}.ec-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.ec-res{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.ec-caps,.ec-res{grid-template-columns:1fr}.ec-stats{gap:20px 14px}}
`
