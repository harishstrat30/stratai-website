import { INDUSTRY_CSS } from '../industry-page/styles'

// The Industries hub reuses the industry page building blocks (sp-, sv-, mk- and ip- classes, the website's own colours); this adds what only
// the hub has (ih- classes): the jump chips, the sector cards and the Tamil Nadu chain, the proof cards, the "spot your leak" picker, the
// systems-by-industry matrix, the sector-knowledge cards and the systems list.
export const IH_CSS = INDUSTRY_CSS + `
.ih-hero .sp-lead b{color:#fff}
.ih-jump{margin:26px 0 0}
.ih-jump p{margin:0 0 10px;font-size:14px;font-weight:600;color:#fff}
.ih-jump ul{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.ih-jump a{display:inline-block;padding:9px 16px;border:1px solid var(--on-dark-muted);border-radius:var(--r-pill);color:#fff;font:600 14px/1.2 var(--font-body);text-decoration:none;transition:border-color .15s,color .15s}
.ih-jump a:hover{border-color:var(--orange);color:var(--peach)}
.ih-jump a:focus-visible{outline:2px solid var(--orange);outline-offset:2px}
.ih-hero .sp-btns{margin:26px 0 18px}

/* sector cards */
.ih-head{max-width:900px}
.ih-label{margin:44px 0 14px;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--text2)}
.ih-row3{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:0 8px;align-items:stretch}
.ih-row2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.ih-arrow{align-self:center;display:flex;flex-direction:column;align-items:center;gap:4px;font-family:var(--font-mono);font-size:12px;font-weight:600;color:var(--orange-ink)}
.ih-arrow::after{content:'→';content:'→' / '';font-size:22px;line-height:1;color:var(--orange)}
.ih-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:24px;scroll-margin-top:96px}
.ih-top{display:flex;align-items:center;gap:12px;margin:0 0 14px}
.ih-n{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--orange);color:var(--on-orange);font:700 14px/1 var(--font-display)}
.ih-where{font-family:var(--font-mono);font-size:12px;line-height:1.4;color:var(--text2)}
.ih-card h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em;margin:0 0 14px}
.ih-fact{margin:0 0 14px;padding:16px 18px;border-radius:var(--r-card);background:var(--orange-light)}
.ih-fact b{display:block;font-family:var(--font-display);font-size:30px;line-height:1.1;letter-spacing:-.03em}
.ih-fact b i{font-style:normal;font-size:.55em;font-weight:600;color:var(--orange-ink);margin:0 .2em}
.ih-fact span{display:block;margin-top:6px;font-size:14px;line-height:1.5}
.ih-fact em{display:block;margin-top:8px;font-style:normal;font-size:12px;line-height:1.45;color:var(--text2)}
.ih-fact em a,.ih-pc .ih-src a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:2px}
.ih-flow{display:flex;flex-wrap:wrap;gap:2px 0;margin:0 0 14px;padding:10px 12px;list-style:none;border-radius:var(--r-btn);background:var(--bg2);font-size:13px;line-height:1.5;color:var(--text2)}
.ih-flow li+li::before{content:'→';content:'→' / '';margin:0 7px;color:var(--orange-ink)}
.ih-card p.b{margin:0 0 14px;font-size:15px;line-height:1.6}
.ih-card p.b strong{font-weight:700}
.ih-card .mk-chips{margin-bottom:18px}
.ih-card .sp-a{margin-top:auto;font-size:15px}
.ih-other{display:flex;align-items:center;justify-content:space-between;gap:32px;margin-top:20px;padding:28px 32px;border-radius:var(--r-card);background:var(--bg-dark);color:#fff}
.ih-other .k{margin:0 0 8px;font-family:var(--font-mono);font-size:12px;color:var(--peach)}
.ih-other h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 10px;color:#fff}
.ih-other p.t{margin:0;max-width:640px;font-size:15px;line-height:1.6;color:var(--on-dark-muted)}
.ih-other p.t a{color:#fff;text-decoration:underline;text-underline-offset:3px}
.ih-other .sp-btn{flex:none}

/* proof */
.ih-proof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:36px}
.ih-pc{display:flex;flex-direction:column;padding:22px 24px;background:var(--dark-card);border:1px solid var(--dark-line);border-radius:var(--r-card)}
.ih-pt{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 14px}
.ih-pt span.l{font-family:var(--font-mono);font-size:12px;color:var(--peach)}
.ih-pt.wip{flex-direction:column;align-items:flex-start;gap:8px}
.ih-badge{flex:none;padding:3px 10px;border-radius:var(--r-pill);font-size:12px;font-weight:600;line-height:1.4;background:var(--ok);color:#fff}
/* this badge sits in a dark section, where --orange-ink is the bright orange: the fixed dark orange keeps it readable on the light tint */
.ih-badge.wip{background:var(--orange-light);color:var(--audit-ink)}
.ih-pc b.big{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em;color:#fff}
.ih-pc p.x{margin:10px 0 14px;font-size:15px;line-height:1.55;color:#fff}
.ih-pc p.w{margin:0 0 4px;font-size:14px;font-weight:700;color:#fff}
.ih-pc .ih-src{margin:0 0 16px;font-size:12px;line-height:1.45;color:var(--on-dark-muted)}
.ih-pc .ih-src a{color:var(--peach)}
.ih-pc .go{margin-top:auto;color:#fff;font-size:15px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.ih-pc .go:hover{color:var(--peach)}
.ih-after{margin:26px 0 0;font-size:15px;color:#fff}
.ih-after a{color:#fff;text-decoration:underline;text-underline-offset:3px}

/* spot your leak */
.ih-leak{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:start;margin-top:34px}
.ih-fs{margin:0 0 28px;padding:0;border:0;min-width:0}
.ih-fs[hidden]{display:none}
.ih-step{padding:0;margin:0 0 12px;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink)}
.ih-chips{display:flex;flex-wrap:wrap;gap:8px}
.ih-leaks{display:grid;gap:10px}
.ih-rd{position:relative;display:block;cursor:pointer}
.ih-rd input{position:absolute;opacity:0;width:1px;height:1px;margin:0}
.ih-rd span{display:inline-block;padding:10px 16px;border:1px solid var(--border2);border-radius:var(--r-pill);background:#fff;font:600 14px/1.2 var(--font-body);transition:border-color .15s,background .15s}
.ih-rd:hover span{border-color:var(--orange)}
.ih-rd input:checked + span{background:var(--orange);border-color:var(--orange);color:var(--on-orange)}
.ih-rd input:focus-visible + span{outline:2px solid var(--orange);outline-offset:2px}
.ih-lk span{display:block;padding:15px 18px;border-radius:var(--r-card);font-size:15px;line-height:1.4}
.ih-lk input:checked + span{background:var(--orange-light);border-color:var(--orange);color:var(--text)}
.ih-lk input:checked + span::before{content:'\\2713';margin-right:8px;font-weight:700;color:var(--orange-ink)}
.ih-ans{padding:26px 28px;border-radius:var(--r-card);background:var(--bg-dark);color:#fff}
.ih-ansc[hidden]{display:none}
.ih-ey{margin:0 0 12px;font-family:var(--font-mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--peach)}
.ih-q{margin:0 0 18px;padding-bottom:18px;border-bottom:1px solid var(--dark-line);font-size:17px;line-height:1.45;color:#fff}
.ih-ansc dl{margin:0 0 22px;display:grid;gap:16px}
.ih-ansc dt{margin:0 0 4px;font-family:var(--font-mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--on-dark-muted)}
.ih-ansc dd{margin:0;font-size:15px;line-height:1.55;color:#fff}
.ih-ansc dd.ih-sys{font-family:var(--font-display);font-size:30px;line-height:1.15;letter-spacing:-.02em;color:#fff}
.ih-ansc dd.ih-m{font-weight:700;color:#fff}
.ih-ansc .sp-btns{margin:0}
.ih-ansc .sp-btn-line{color:#fff;border-color:rgba(255,255,255,.6)}
.ih-ansc .sp-btn-line:hover{background:#fff;color:var(--bg-dark);border-color:#fff}

/* matrix */
.ih-mxh{margin:56px 0 14px;font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em}
.ih-mx{position:relative;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow-x:auto} /* position: the hidden text (.ih-sr) must scroll with the table, not widen the page */
.ih-leg{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0;padding:14px 20px 4px;font-size:13px;color:var(--text2)}
.ih-leg span{display:inline-flex;align-items:center;gap:8px}
.ih-mx table{width:100%;min-width:640px;border-collapse:collapse;font-size:15px}
.ih-mx th,.ih-mx td{padding:14px 20px;text-align:center;border-top:1px solid var(--line)}
.ih-mx thead th{border-top:0;font-size:14px;font-weight:700}
.ih-mx th:first-child,.ih-mx td:first-child{text-align:left}
.ih-mx th a{color:var(--text);text-decoration:underline;text-underline-offset:3px}
.ih-mx th a:hover{color:var(--orange-ink)}
.ih-dot{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:middle;background:var(--orange-ink);border:2px solid var(--orange-ink)}
.ih-dot.off{background:transparent;border:2px solid var(--border2)}
.ih-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}

/* sector knowledge */
.ih-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:34px}
.ih-lc{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:24px}
.sp-paper .ih-lc{background:var(--cream)}
.ih-lc .no{display:block;margin:0 0 10px;font-family:var(--font-display);font-size:34px;line-height:1;letter-spacing:-.03em;color:var(--orange-ink)}
.ih-lc h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}
.ih-lc p{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}
.ih-quote{margin:20px 0 0;padding:20px 24px;border-left:4px solid var(--orange);border-radius:0 var(--r-card) var(--r-card) 0;background:var(--cream)}
.ih-quote blockquote{margin:0 0 8px;font-family:var(--font-display);font-size:20px;line-height:1.4;letter-spacing:-.01em}
.ih-quote figcaption{font-size:14px;line-height:1.5;color:var(--text2)}
.ih-quote figcaption b{color:var(--text)}
.ih-quote figcaption a,.ih-more a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.ih-more{margin:20px 0 0;font-size:15px;line-height:1.6;color:var(--text2)}

/* systems list */
.ih-syl{margin:34px 0 0;max-width:900px;border-top:1px solid var(--border2)}
.ih-syl div{display:grid;grid-template-columns:minmax(0,.35fr) minmax(0,.65fr);gap:24px;padding:18px 0;border-bottom:1px solid var(--border2)}
.ih-syl dt{margin:0;font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em}
.ih-syl dt a{color:var(--text);text-decoration:underline;text-underline-offset:3px}
.ih-syl dt a:hover{color:var(--orange-ink)}
.ih-syl dd{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}

.ih-svc{margin:18px 0 0}
.ih-svc p{margin:0;font-size:16px;line-height:1.6;color:var(--text2);max-width:760px}

/* dark surfaces on this page use the site's two text levels (white and --on-dark-muted) and card surface (--dark-card on --dark-line), not a dozen white opacities */
.sv-herodark .sp-crumb,.sv-herodark .sp-reviewed,.sp-dark .sp-crumb,.sp-dark .sp-reviewed,.sv-herodark .sp-hero .sp-lead,.sp-dark .sp-lead,.ip-cq figcaption,.ip-hstats span{color:var(--on-dark-muted)}
.ip-checks{color:#fff}
.sp-aq-q,.sp-aq-t{background:var(--dark-card);border-color:var(--dark-line)}

@media (max-width:1180px){
  .ih-proof{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:960px){
  .ih-row3{grid-template-columns:minmax(0,1fr);gap:0}
  .ih-arrow{flex-direction:row;justify-content:center;gap:8px;padding:10px 0}
  .ih-arrow::after{content:'↓';content:'↓' / ''}
  .ih-row2{grid-template-columns:minmax(0,1fr)}
  .ih-leak{grid-template-columns:minmax(0,1fr);gap:28px}
  .ih-three{grid-template-columns:minmax(0,1fr)}
  .ih-other{flex-direction:column;align-items:flex-start;gap:20px}
}
@media (max-width:640px){
  .ih-proof{grid-template-columns:minmax(0,1fr)}
  .ih-card{padding:20px 18px}
  .ih-pc{padding:20px 18px}
  .ih-ans{padding:22px 18px}
  .ih-other{padding:24px 20px}
  .ih-syl div{grid-template-columns:minmax(0,1fr);gap:6px}
  .ih-rd span{min-height:44px;display:inline-flex;align-items:center}
  .ih-lk span{display:flex}
  .ih-jump a{min-height:44px;display:inline-flex;align-items:center}
  .ih-mx th,.ih-mx td{padding:12px 14px}
  .ih-mx th a{display:inline-flex;align-items:center;min-height:44px}
  .ih-svc .mk-others a{display:inline-flex;align-items:center;min-height:44px}
  .ih-card .sp-a,.ih-pc .go{display:inline-flex;align-items:center;min-height:44px}
}
`
