import { SOLUTIONS_CSS } from '../solutions/styles'

// The Services hub uses the same building blocks and colours as the Solutions hub (sp- classes, the website's own colours);
// this adds what only this page has: the hero form card, the four stages, the "You get" callouts, the vendor table and the phone CTA bar.
export const SERVICES_CSS = SOLUTIONS_CSS + `
.sv-hero-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:56px;align-items:start}
.sv-hero-grid .sp-h1{font-size:var(--fs-h1)}
.sv-sub{font-family:var(--font-display);font-size:clamp(18px,1.8vw,22px);font-weight:500;letter-spacing:-.02em;line-height:1.4;margin:0 0 16px}
.sv-sub em{font-style:normal;color:var(--orange-lg)}
/* On the Services pages the keyword line is the page's H1 but looks like the sub line under the brand headline: undo the site-wide heading weight, line height and balanced wrapping for it. */
h1.sv-sub{font-weight:500 !important;line-height:1.4 !important;text-wrap:pretty}
/* One size for every hero headline that is the page's keyword line (and the Blog headline beside the Knowledge Hub one): sized so these sentences fill the hero column in 2-4 lines. */
.sv-hero-grid .sp-h1.sp-h1-kw{font-size:var(--fs-h1-kw)}
/* the Services page hero sits on the website's own black (--bg-dark, #000000: the footer and top bar colour) with light text; the white form
   card keeps its dark text */
.sv-herodark{background:var(--bg-dark);color:#fff}
.sv-herodark .sp-crumb{color:rgba(255,255,255,.7)}
.sv-herodark .sp-crumb a,.sv-herodark .sp-reviewed a{color:var(--peach)}
.sv-herodark .sp-h1,.sv-herodark .sv-sub,.sv-herodark .sp-ask,.sv-herodark .sp-hero .sp-lead b{color:#fff}
.sv-herodark .sp-hero .sp-lead{color:rgba(255,255,255,.82)}
.sv-herodark .sp-reviewed{color:rgba(255,255,255,.62)}
.sv-herodark .sp-chip{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.25);color:#fff}
.sv-herodark .sp-chip:hover{border-color:var(--orange);color:var(--peach)}
.sv-herodark .sp-btn-line{color:#fff;border-color:rgba(255,255,255,.6)}
.sv-herodark .sp-btn-line:hover{background:#fff;color:var(--bg-dark);border-color:#fff}
.sv-herodark .sv-card{color:var(--text);border-color:transparent}
/* every page opens on this black hero (same as the home page): small orange label, light tags and platform names, white cards keep dark text */
.sv-herodark .sp-eyebrow{color:var(--orange)}
.sv-herodark .sv-card .sp-eyebrow{color:var(--orange-ink)}  /* the white form card re-sets --orange-ink to the dark orange: bright orange on white is only 2.9:1 */
.sv-herodark .sp-hero .sp-lead .sp-a{color:var(--peach)}
.sv-herodark .st-tag,.sv-herodark .mk-tag{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.25);color:#fff}
.sv-herodark .mk-plat-h{color:rgba(255,255,255,.7)}
.sv-herodark .hw-hz{color:var(--text);border-color:transparent}
.sv-card{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:26px;box-shadow:0 18px 44px rgba(0,0,0,.09)}
.sv-card h2{font-family:var(--font-display);font-size:22px;line-height:1.2;letter-spacing:-.02em;margin:0 0 16px}
.sv-card .sp-f{margin-bottom:12px}
.sv-block{width:100%;margin-top:4px}
.sv-reply{margin:12px 0 0;font-size:13px;font-weight:600;color:var(--ok)}
.sv-small{margin:8px 0 0;font-size:12px;line-height:1.5;color:var(--text2)}
.sv-talk{margin:14px 0 0;padding-top:12px;border-top:1px solid var(--line);font-size:14px;color:var(--text2)}
.sv-talk a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.sv-done{text-align:center;padding:48px 24px}
.sv-done h2{margin:0 0 8px}
.sv-done p{margin:0;color:var(--text2)}

.sv-stages{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:28px}
.sv-stage{background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card);padding:18px}
.sv-stage i{display:block;font-style:normal;font-family:var(--font-mono);font-size:12px;color:var(--orange-ink);margin-bottom:8px}
.sv-stage b{display:block;font-family:var(--font-display);font-size:17px;margin-bottom:6px}
.sv-stage span{font-size:14px;line-height:1.5;color:var(--text2)}

.sv-get{margin:0 0 22px;padding:14px 18px;border-left:3px solid var(--orange);font-style:italic;font-size:16px;line-height:1.55;border-radius:0}
.sp-paper .sv-get{background:var(--cream)}
.sp-cream .sv-get{background:#fff}


.sv-vendor-wrap{overflow-x:auto}
.sv-vendor table{width:100%;min-width:560px;border-collapse:collapse;margin-top:32px;font-size:16px}
.sv-vendor th{text-align:left;padding:14px 12px;border-bottom:2px solid rgba(255,255,255,.35);font-size:14px}
.sv-vendor th.us{color:var(--peach)}
.sv-vendor td{padding:15px 12px;border-bottom:1px solid rgba(255,255,255,.12)}
.sv-vendor td:first-child{color:rgba(255,255,255,.7)}
.sv-vendor td:nth-child(2){color:rgba(255,255,255,.85)}
.sv-vendor td:last-child{font-weight:700;color:#fff}

.sv-proof3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:36px}
.sv-quotes{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:20px}
.sv-quote{margin:0;padding:24px 26px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card)}
.sv-quote .tg{display:block;font-family:var(--font-mono);font-size:12px;color:var(--orange-ink);margin-bottom:12px}
.sv-quote blockquote{margin:0 0 14px;font-size:17px;line-height:1.55}
.sv-quote figcaption{font-size:14px;color:var(--text2)}
.sv-quote figcaption b{color:var(--text)}
.sv-leads{display:grid;gap:18px}
.sv-leads > b{font-family:var(--font-display);font-size:16px}

.sv-sticky{display:none}
@media (max-width:768px){
  .sv-sticky{display:flex;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:180;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:var(--bg-dark);transform:translateY(110%);transition:transform .25s ease}
  .sv-sticky.show{transform:none}
  .sv-sticky .sp-btn{flex:1;padding:12px 10px;font-size:14px}
  .sv-sbtn{display:inline-flex;align-items:center;justify-content:center;padding:12px 14px;border:1px solid rgba(255,255,255,.4);border-radius:var(--r-btn);color:#fff;font-size:14px;font-weight:600;text-decoration:none}
  body:has(.sv-sticky) .wa-float{display:none}
  body:has(.sv-sticky.show){padding-bottom:70px}
}
@media (max-width:1180px){.sv-stages{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:960px){.sv-hero-grid{grid-template-columns:1fr;gap:36px}.sv-proof3,.sv-quotes{grid-template-columns:1fr}}
@media (max-width:640px){.sv-stages{grid-template-columns:1fr}}
`
