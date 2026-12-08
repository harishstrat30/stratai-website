import { SAMPLE_CSS } from '../homepage/sampleStyles'

// Styles for the Solutions hub. Everything is prefixed sp- so nothing leaks into other pages.
// The colours are the website's own (globals.css: orange #FD6907, white and #F5F5F5 sections, dark #000000), so the page matches the header, footer and other pages.
// The "What happens after you send this" block (AuditNext); also used on its own by the Free AI audit page
export const AUDIT_NEXT_CSS = `.sp-next{margin-top:36px;padding-top:28px;border-top:1px solid rgba(255,255,255,.14);max-width:440px}
.sp-next h3{font-family:var(--font-display);font-size:18px;font-weight:600;letter-spacing:-.01em;margin:0 0 16px;color:#fff}
.sp-next ol{list-style:none;margin:0;padding:0;display:grid;gap:14px;counter-reset:n}
.sp-next li{position:relative;padding-left:40px;counter-increment:n}
.sp-next li::before{content:counter(n);position:absolute;left:0;top:1px;width:26px;height:26px;border-radius:50%;border:1px solid var(--orange);color:var(--orange);font-family:var(--font-mono);font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:center}
.sp-next li b{display:block;font-size:15px;color:#fff}
.sp-next li span{display:block;font-size:14px;line-height:1.5;color:rgba(255,255,255,.72)}
.sp-next-proof{display:flex;gap:28px;flex-wrap:wrap;margin:22px 0 0;font-size:14px;color:rgba(255,255,255,.72)}
.sp-next-proof b{display:inline;font-family:var(--font-display);font-size:20px;color:var(--orange);margin-right:4px}
@media (max-width:960px){.sp-next{display:none}}`

export const SOLUTIONS_CSS = `
.sp{--cream:#F5F5F5;--paper:#FFFFFF;--line:var(--border);--card-dark:#161616;--peach:#FF8A3D;color:var(--text)}
.sp [id]{scroll-margin-top:90px}
.sp-wrap{max-width:1280px;margin:0 auto;padding:0 24px}
.sp-sec{padding-top:var(--sec-y);padding-bottom:var(--sec-y)}
.sp-cream{background:var(--cream)}
.sp-paper{background:var(--paper)}
.sp-dark{background:var(--bg-dark);color:#fff}
/* the page ends with its own audit form, so the site footer's "Your next move" band is hidden here */
body:has(.sp) .footer-cta{display:none}

.sp-eyebrow{display:block;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--orange-ink);margin:0 0 14px}
.sp-h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:var(--h-track);font-weight:var(--h-weight);margin:0 0 14px;max-width:960px;text-wrap:balance}
.sp-lead{font-size:var(--fs-lead);line-height:1.65;color:var(--text2);max-width:700px;margin:0}
.sp-dark .sp-lead{color:rgba(255,255,255,.75)}
.sp-a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.sp-a:hover{text-decoration-thickness:2px}
.sp-dark .sp-a{color:var(--peach)}
.sp-btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 24px;border:1px solid var(--orange);border-radius:var(--r-btn);background:var(--orange);color:var(--on-orange);font:600 var(--fs-card)/1.2 var(--font-body);text-align:center;text-decoration:none;cursor:pointer;transition:background .15s,transform .15s}
.sp-btn:hover{background:var(--orange2);transform:translateY(-1px)}
.sp-btn:disabled{opacity:.65;cursor:not-allowed;transform:none}
.sp-btn-line{background:transparent;color:var(--text);border-color:var(--text)}
.sp-btn-line:hover{background:var(--text);color:#fff}
.sp input:focus-visible,.sp select:focus-visible{outline:2px solid var(--orange);outline-offset:1px}

/* hero */
.sp-hero{padding-top:28px;padding-bottom:var(--sec-y)}
.sp-crumb{font-size:14px;color:var(--text2);margin:0 0 36px}
.sp-crumb a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.sp-h1{font-family:var(--font-display);font-size:var(--fs-h1);line-height:var(--h-lh);letter-spacing:var(--h-track);font-weight:var(--h-weight);margin:0 0 24px;max-width:960px;text-wrap:balance}
.sp-h1 em{font-style:normal;color:var(--orange-lg)}
.sp-hero .sp-lead{font-size:var(--fs-lead);color:var(--text);max-width:760px}
.sp-hero .sp-lead b{font-weight:700}
.sp-ask{margin:30px 0 12px;font-size:15px;font-weight:600}
.sp-chips{display:flex;flex-wrap:wrap;gap:10px}
.sp-chip{padding:10px 18px;border:1px solid var(--border2);border-radius:var(--r-pill);background:#fff;color:var(--text);font-size:15px;text-decoration:none;transition:border-color .15s,color .15s}
.sp-chip:hover{border-color:var(--orange);color:var(--orange-ink)}
.sp-btns{display:flex;flex-wrap:wrap;gap:12px;margin:28px 0 22px}
.sp-reviewed{margin:0;font-size:14px;color:var(--text2)}
.sp-reviewed a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
/* the hub opens on the near-black (hero rule: hubs are dark, detail pages are cream) */
.sp-dark .sp-crumb{color:rgba(255,255,255,.7)}
.sp-dark .sp-hero .sp-lead{color:rgba(255,255,255,.85)}
.sp-dark .sp-hero .sp-lead b,.sp-dark .sp-ask{color:#fff}
.sp-dark .sp-chip{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.3);color:#fff}
.sp-dark .sp-chip:hover{border-color:var(--orange);color:var(--orange)}
.sp-dark .sp-btn-line{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
.sp-dark .sp-btn-line:hover{background:#fff;color:#000}
.sp-dark .sp-reviewed{color:rgba(255,255,255,.7)}

/* what is */
.sp-two{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:56px;align-items:start}
.sp-what .sp-bold{font-size:18px;line-height:1.6;margin:0 0 12px;max-width:720px}
.sp-what .sp-bold b{font-weight:700}
.sp-what p.sp-p{font-size:16px;line-height:1.7;color:var(--text2);margin:0;max-width:720px}
.sp-mini{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sp-mini div{background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card);padding:18px}
.sp-mini b{display:block;font-family:var(--font-display);font-size:16px;margin-bottom:6px}
.sp-mini span{font-size:14px;line-height:1.5;color:var(--text2)}

/* tables */
.sp-table{margin-top:36px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow-x:auto}
.sp-table table{width:100%;min-width:760px;border-collapse:collapse;font-size:15px}
.sp-table th{text-align:left;padding:18px 16px 14px;border-bottom:2px solid var(--text);font-size:14px;font-weight:700;white-space:nowrap}
.sp-table td{padding:15px 16px;border-top:1px solid var(--line);vertical-align:middle}
.sp-table tbody tr:first-child td{border-top:0}
.sp-table td:first-child a{color:var(--orange-ink);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.sp-table .strong{font-weight:700}
.sp-table th a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.sp-matrix td,.sp-matrix th{text-align:center}
.sp-matrix td:first-child,.sp-matrix th:first-child{text-align:left}
.sp-pill{display:inline-block;padding:4px 12px;border-radius:var(--r-pill);font-size:13px;font-weight:700;white-space:nowrap}
.sp-pill.start{background:var(--orange);color:var(--on-orange)}
.sp-pill.next{background:var(--orange-light);color:#B84400}
.sp-dash{color:var(--text3)}

/* systems */
.sp-sys{padding-top:var(--sec-y);padding-bottom:var(--sec-y);border-top:1px solid var(--line)}
.sp-sys-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:64px;align-items:center}
.sp-sys.rev .sp-sys-grid{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)}
.sp-sys.rev .sp-visual{order:-1}
.sp-kicker{display:block;font-family:var(--font-mono);font-size:13px;font-weight:600;letter-spacing:.04em;color:var(--orange-ink);margin:0 0 10px}
.sp-sys h3{font-family:var(--font-display);font-size:var(--fs-h2-article);line-height:1.2;letter-spacing:var(--h-track);margin:0 0 14px}
.sp-sys .sp-slead{font-size:18px;line-height:1.6;font-weight:600;margin:0 0 18px;max-width:640px}
.sp-sys ul{margin:0 0 22px;padding:0 0 0 20px;display:grid;gap:8px;font-size:16px}
.sp-dl{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px 18px;margin:0 0 26px;font-size:15px}
.sp-dl dt{color:var(--text2)}
.sp-dl dd{margin:0}
.sp-dl dd ul{margin:0;padding:0 0 0 18px;display:grid;gap:6px;font-size:15px}
.sp-dl a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.sp-sys .sp-btns{margin:0;align-items:center}
.sp-sys .sp-btns .sp-a{font-size:15px}
.sp-visual{border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden;background:#fff}
.sp-visual .hp-sv{height:250px}

/* how it's built */
.sp-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:40px}
.sp-step{background:var(--card-dark);border:1px solid rgba(255,255,255,.1);border-radius:var(--r-card);padding:26px 26px 24px;display:flex;flex-direction:column}
.sp-step .t{font-family:var(--font-mono);font-size:12px;letter-spacing:.06em;color:var(--peach);margin-bottom:12px}
.sp-step h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 8px;color:#fff}
.sp-step p{font-size:15px;line-height:1.55;color:rgba(255,255,255,.75);margin:0 0 16px}
.sp-step .sp-a{margin-top:auto;font-size:15px}
.sp-built{margin:30px 0 0;font-size:16px;line-height:1.7;color:rgba(255,255,255,.82);max-width:900px}
.sp-built a{color:#fff;text-decoration:underline;text-underline-offset:3px}

/* proof */
.sp-cases{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:36px}
.sp-case{display:flex;flex-direction:column;padding:22px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.sp-case:hover{border-color:var(--orange);transform:translateY(-2px)}
.sp-case .tg{font-family:var(--font-mono);font-size:12px;color:var(--orange-ink);margin-bottom:12px}
.sp-case h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0 0 16px}
.sp-case .go{margin-top:auto;font-size:15px;font-weight:600;color:var(--orange-ink)}
.sp-quote{display:flex;justify-content:space-between;align-items:center;gap:32px;flex-wrap:wrap;margin-top:20px;padding:26px 30px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card)}
.sp-quote blockquote{margin:0;flex:1 1 420px;font-size:18px;line-height:1.55}
.sp-quote .by{font-size:14px;color:var(--text2)}
.sp-quote .by b{color:var(--text)}
.sp-quote .by a{display:block;margin-top:4px;color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

/* team */
.sp-team{display:grid;gap:18px}
.sp-member{display:flex;gap:16px;align-items:center}
.sp-photo{flex:none;width:64px;height:64px;border-radius:50%;overflow:hidden;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:700;color:var(--text2)}
.sp-photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 20%}
.sp-member b{display:block;font-family:var(--font-display);font-size:18px;letter-spacing:-.01em}
.sp-member p{margin:2px 0 4px;font-size:14px;line-height:1.45;color:var(--text2)}
.sp-member a{color:var(--orange-ink);font-size:14px;text-decoration:underline;text-underline-offset:3px}
.sp-teamtext{font-size:16px;line-height:1.7;color:var(--text2);max-width:640px;margin:0 0 18px}
.sp-teamtext a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

/* faq */
/* heading column on the left, questions on the right, both inside the 1280 container (same layout as the home page FAQ) */
.sp-faq{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);grid-template-rows:auto auto 1fr;column-gap:56px;align-items:start}
.sp-faq > .sp-eyebrow{grid-column:1;grid-row:1}
.sp-faq > .sp-h2{grid-column:1;grid-row:2}
.sp-faq > div{grid-column:2;grid-row:1 / span 3;margin-top:0 !important}
.sp-faq-i{padding:24px 0;border-top:1px solid var(--border2)}
.sp-faq-i:last-child{border-bottom:1px solid var(--border2)}
.sp-faq-i h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 8px}
.sp-faq-i p{margin:0;font-size:16px;line-height:1.65;color:var(--text2)}
.sp-faq-i a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

/* audit */
.sp-audit{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:56px;align-items:stretch}
.sp-audit .sp-h2{max-width:440px}
/* right column = the form, then AuditProof, a card that takes the height left under the form (the text column is usually taller) */
.sp-audit-r{display:flex;flex-direction:column;gap:20px;min-width:0}
.sp-aq{position:relative;flex:1 1 0;min-height:0;container:aq/size}
.sp-aq-q,.sp-aq-t{display:none;position:absolute;inset:0;margin:0;padding:18px 28px;border:1px solid rgba(255,255,255,.16);border-radius:var(--r-card);background:rgba(255,255,255,.05);overflow:hidden;flex-direction:column;justify-content:center}
.sp-aq-q blockquote{position:relative;margin:0;padding-left:30px;font-family:var(--font-display);font-size:16px;line-height:1.5;letter-spacing:-.01em;color:#fff}
.sp-aq-q blockquote::before{content:'\\201C';position:absolute;left:0;top:-2px;font-size:44px;line-height:1;color:var(--orange)}
.sp-aq-q figcaption{margin-top:10px;font-size:14px;line-height:1.4;color:rgba(255,255,255,.72)}
.sp-aq-q figcaption b{color:#fff}
.sp-aq-t{flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 28px;font-size:14px;color:rgba(255,255,255,.85)}
.sp-aq-t span::before{content:'\\2713';margin-right:8px;font-weight:700;color:var(--orange)}
@container aq (min-height:144px){.sp-aq-q{display:flex}}
@container aq (min-height:56px) and (max-height:143.98px){.sp-aq-t{display:flex}}
@media (max-width:960px){.sp-audit-r{display:block}.sp-aq{display:none}}
${AUDIT_NEXT_CSS}
.sp-rather{margin-top:28px}
.sp-rather a{display:block;margin-bottom:10px;color:#fff;font-weight:600;font-size:16px;text-decoration:underline;text-underline-offset:3px}
.sp-form{background:#fff;color:var(--text);border-radius:var(--r-card);padding:28px}
.sp-fgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
.sp-full{grid-column:1/-1}
.sp-f label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
.sp-f input,.sp-f select,.sp-f textarea{width:100%;padding:12px 14px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text);font:var(--fs-body) var(--font-body)}
.sp-f input::placeholder{color:var(--text3)}
.sp-f textarea{resize:vertical;min-height:84px}
.sp-checks{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px}
.sp-checks legend{width:100%;padding:0;margin-bottom:6px;font-size:13px;font-weight:600}
.sp-checks label{display:inline-flex;align-items:center;gap:8px;font-size:14px;cursor:pointer}
.sp-checks input{accent-color:var(--orange);width:16px;height:16px}
.sp-radios{border:0;margin:0;padding:0;min-width:0}
.sp-radios legend{padding:0;margin-bottom:8px;font-size:13px;font-weight:600}
.sp-radios > div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.sp-radios label{display:flex;align-items:center;gap:10px;padding:11px 13px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;font-size:14px;line-height:1.35;cursor:pointer;transition:border-color .15s,background .15s}
.sp-radios label:hover{border-color:var(--orange)}
.sp-radios label:has(input:checked){border-color:var(--orange);background:var(--orange-light)}
.sp-radios input{flex:none;accent-color:var(--orange);width:16px;height:16px;margin:0}
.sp-consent{display:flex;align-items:center;gap:8px;margin:0 0 18px;font-size:14px;color:var(--text2);cursor:pointer}
.sp-consent input{accent-color:var(--orange);width:16px;height:16px}
.sp-err{margin:0 0 16px;padding:10px 12px;border-radius:var(--r-btn);background:rgba(220,38,38,.07);border:1px solid rgba(220,38,38,.25);color:var(--danger);font-size:13px}
.sp-form .sp-btn{min-width:220px}
.sp-done{text-align:center;padding:56px 28px}
.sp-tick{font-size:34px;color:var(--ok);margin-bottom:8px}
.sp-done h3{font-family:var(--font-display);font-size:var(--fs-h3);margin:0 0 8px}
.sp-done p{margin:0;color:var(--text2)}

/* guides */
/* .sp-guides is also a .cg (globals.css): the number of guides sets the columns, so no row is left short */
.sp-guides{margin-top:36px}
.sp-guide{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden;color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.sp-guide:hover{border-color:var(--orange);transform:translateY(-2px)}
.sp-guide img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;background:var(--bg3)}
.sp-guide div{padding:16px 18px 20px}
.sp-guide small{display:block;font-size:13px;color:var(--text2);margin-bottom:6px}
.sp-guide h3{font-size:var(--fs-h3-sm);line-height:1.3;margin:0;font-family:var(--font-display);letter-spacing:-.01em}
.sp-links{display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:28px}

${SAMPLE_CSS}
/* the mock screens are shared with the home page, which uses warmer tints; here they follow the site's neutral greys */
.sp .hp-sv{background:#F5F5F5}
.sp .hp-r,.sp .hp-foot{border-top-color:#EEEEEE}
.sp .hp-hb u{background:#EEEEEE}
.sp .hp-bars i{background:#D2D2D2}
.sp .hp-bars i.o{background:var(--orange)}

@media (max-width:1180px){
  .sp-cases{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:960px){
  .sp-faq{grid-template-columns:1fr;grid-template-rows:none}
  .sp-faq > .sp-eyebrow,.sp-faq > .sp-h2,.sp-faq > div{grid-column:1;grid-row:auto}
  .sp-faq > div{margin-top:28px !important}
  .sp-sec{padding-top:64px;padding-bottom:64px}
  .sp-sys{padding-top:56px;padding-bottom:56px}
  .sp-two,.sp-audit,.sp-sys-grid,.sp-sys.rev .sp-sys-grid{grid-template-columns:1fr;gap:36px}
  .sp-sys.rev .sp-visual{order:0}
  .sp-steps{grid-template-columns:1fr}
}
@media (max-width:640px){
  .sp-wrap{padding-left:18px;padding-right:18px}
  .sp-cases,.sp-mini,.sp-fgrid,.sp-radios > div{grid-template-columns:1fr}
  .sp-dl{grid-template-columns:1fr;gap:4px}
  .sp-dl dd{margin-bottom:10px}
  .sp-btns .sp-btn,.sp-form .sp-btn{width:100%}
  .sp-form{padding:22px 18px}
  .sp-quote{padding:22px}
}
`
