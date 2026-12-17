import { MARKETING_CSS } from '../service-marketing/styles'

// The garment and jewellery industry pages reuse the Services hub and marketing page building blocks (sp-, sv- and mk- classes, the
// website's own colours); this adds what only these pages have (ip- classes): the numbers strip, margin chart, calculator, day cards,
// process map tabs, solution cards, case study block, myths, readiness check, glossary and sources.
export const INDUSTRY_CSS = MARKETING_CSS + `
.ip-r{position:relative;top:-.45em;margin-left:1px;font-size:12px;font-weight:600;line-height:0;white-space:nowrap}
.ip-r a{color:var(--orange-ink);text-decoration:none}
.ip-r a:hover{text-decoration:underline}
.ip-p{font-size:16px;line-height:1.7;color:var(--text2);margin:0;max-width:760px}
.ip-p b{color:var(--text)}
/* a source named in the text, "(Source: ...)", and the small notes under the numbers, the readiness cards and the class tabs */
.ip-s{font-size:13px;line-height:1.4;color:var(--text2);font-weight:400}
.ip-s a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:2px}
.ip-sn{display:block;margin-top:10px;font-size:12px;font-style:normal;line-height:1.45;color:var(--text2)}
.ip-sn a,.ip-csrc a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:2px}
.ip-fn{margin:22px 0 0;font-size:13px;line-height:1.6;color:var(--text2);max-width:900px}
.ip-fn a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:2px}
.sv-herodark .sp-hero .sp-lead .ip-s{color:rgba(255,255,255,.7)}
.sv-herodark .sp-hero .sp-lead .ip-s a{color:var(--peach)}
.ip-note{margin:28px 0 0;font-size:16px;line-height:1.7;color:var(--text2);max-width:900px}
.sv-fsub{margin:-6px 0 16px;font-size:14px;line-height:1.5;color:var(--text2)}

/* hero */
.ip-hstats{display:flex;flex-wrap:wrap;gap:22px 44px;margin:26px 0 4px;padding:0;list-style:none}
.ip-hstats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.05;letter-spacing:-.03em;color:#fff}
.ip-hstats span{display:block;margin-top:6px;max-width:190px;font-size:14px;line-height:1.4;color:rgba(255,255,255,.72)}
.ip-hero .sp-btns{margin-bottom:18px}
.sv-herodark .sp-hero .sp-lead .ip-r a{color:var(--peach)}

/* numbers */
.ip-numhead{max-width:900px}
.ip-nums{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 28px;margin:36px 0 0;padding:0;list-style:none}
.ip-nums li{padding-top:18px;border-top:2px solid var(--text)}
.ip-nums b{display:block;font-family:var(--font-display);font-size:clamp(26px,2.2vw,30px);line-height:1.12;letter-spacing:-.03em}
.ip-nums b i{font-style:normal;font-size:.55em;font-weight:600;color:var(--orange-ink);margin:0 .12em}
.ip-nums span{display:block;margin-top:8px;font-size:14px;line-height:1.5;color:var(--text2)}
/* Each figure is three rows (number, caption, source). Where the browser can share the rows between the columns, the captions and the
   sources start at the same height all along the strip, even when one number needs two lines ("37.5% vs 5.3%"). */
@supports (grid-template-rows:subgrid){
  .ip-nums li{display:grid;grid-template-rows:subgrid;grid-row:span 3;align-content:start}
}

/* margin */
.ip-two{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:center}
.ip-lead{font-size:18px;line-height:1.6;font-weight:700;margin:0 0 16px;max-width:620px}
.ip-bul{margin:0 0 16px;padding:0 0 0 20px;display:grid;gap:10px;font-size:16px;line-height:1.6;max-width:620px}
.ip-bul b{font-weight:700}
.ip-cmp{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:26px 28px}
.ip-cmp h3{font-family:var(--font-display);font-size:17px;letter-spacing:-.01em;margin:0 0 20px}
.ip-cmp h3.hs{margin-bottom:6px}
.ip-cmp .ip-csrc{margin:0 0 20px;font-size:12px;color:var(--text2)}
.ip-bar{margin:0 0 16px}
.ip-bar > div{display:flex;justify-content:space-between;gap:16px;margin-bottom:6px;font-size:14px}
.ip-bar b{font-weight:700}
.ip-bar.hot b{color:var(--orange-ink)}
.ip-bar u{display:block;height:14px;border-radius:var(--r-pill);background:var(--bg3);overflow:hidden}
.ip-bar i{display:block;height:100%;border-radius:var(--r-pill);background:#9A9B9D}
.ip-bar.hot i{background:var(--orange)}
.ip-cmp p{margin:0 0 8px;font-size:15px;line-height:1.55}
.ip-cmp p.s{font-size:13px;color:var(--text2)}
.ip-cmp p b{font-weight:700;color:var(--orange-ink)}
/* two small "from to" boxes under the bars (textile spinning: contribution and wages as a share of yarn sales) */
.ip-mini{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:22px 0 14px}
.ip-mini div{position:relative;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r-sm);background:var(--bg3)}
.ip-mini dt{margin:0 0 6px;font-size:13px;line-height:1.35;color:var(--text2)}
.ip-mini dd{margin:0;font-size:17px;font-weight:600;color:var(--text)}
.ip-mini dd b{color:var(--orange-ink)}
.ip-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* calculator */
.ip-calcgrid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:center}
.ip-calcgrid .sp-btn{margin-top:26px}
.ip-calc{background:var(--bg-dark);color:#fff;border-radius:var(--r-card);padding:28px;border:1px solid rgba(255,255,255,.14)}
.ip-sl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 28px;margin-bottom:24px}
.ip-sl-grid.one{grid-template-columns:1fr}
.ip-sl-l{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:10px;font-size:14px}
.ip-sl-l label{color:rgba(255,255,255,.88)}
.ip-sl-l output{font-weight:700;color:#fff}
.ip-sl input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:100%;height:4px;border-radius:var(--r-btn);outline:none;cursor:pointer;background:linear-gradient(to right,var(--orange) var(--fill),rgba(255,255,255,.18) var(--fill))}
.ip-sl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;border:0;box-shadow:0 0 0 4px rgba(253,105,7,.4)}
.ip-sl input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:0;box-shadow:0 0 0 4px rgba(253,105,7,.4)}
.ip-out{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 24px}
.ip-out div{background:#161616;border:1px solid rgba(255,255,255,.1);border-radius:var(--r-card);padding:14px 16px}
.ip-out .win{background:#262626;border-color:var(--orange)}
.ip-out small{display:block;font-size:13px;color:rgba(255,255,255,.7);margin-bottom:6px}
.ip-out strong{font-family:var(--font-display);font-size:30px;letter-spacing:-.02em;line-height:1.1}
.ip-out .ip-sub{display:block;margin-top:6px;font-size:13px;color:rgba(255,255,255,.7)}
.ip-out .wide{grid-column:1/-1}
.ip-out-top{margin-top:24px}
.ip-calc-line{margin:18px 0 0;font-size:15px;line-height:1.5;color:rgba(255,255,255,.88)}
.ip-calc-line b{color:var(--orange)}
.ip-calc-note{margin:10px 0 0;font-size:13px;line-height:1.55;color:rgba(255,255,255,.62)}

/* a day */
.ip-day{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:34px}
.ip-dcard{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:26px 28px}
.ip-dcard.after{background:var(--orange-light);border-color:#FFD9C2}
.ip-dcard h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 10px}
.ip-dr{display:grid;grid-template-columns:58px minmax(0,1fr);gap:14px;padding:14px 0;border-top:1px solid var(--line);font-size:15px;line-height:1.55}
.ip-dcard.after .ip-dr{border-top-color:#FFD9C2}
.ip-dr time{font-family:var(--font-mono);font-size:13px;font-weight:600;color:var(--orange-ink)}
.ip-dclose{margin:22px 0 0;font-size:15px;line-height:1.6;color:var(--text2);max-width:900px}
.ip-dclose b{color:var(--text)}

/* process map */
.ip-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:28px 0 14px}
.ip-tab{padding:10px 16px;border:1px solid var(--border2);border-radius:var(--r-pill);background:#fff;color:var(--text);font:600 14px/1.2 var(--font-body);cursor:pointer;transition:border-color .15s,background .15s,color .15s}
.ip-tab:hover{border-color:var(--orange)}
.ip-tab.on{background:var(--orange);border-color:var(--orange);color:var(--on-orange)}
.ip-tab:focus-visible{outline:2px solid var(--orange);outline-offset:2px}
.ip-pan{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;padding:26px 28px;background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card)}
.ip-pan[hidden]{display:none}
.ip-pl{display:block;margin:0 0 10px;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink)}
.ip-pan p{margin:0;font-size:16px;line-height:1.55}
.ip-pan p.m{font-weight:700}

/* solutions */
.ip-shead{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:48px;align-items:end}
.ip-shead .sp-h2{margin:0}
.ip-shead p{margin:0;font-size:16px;line-height:1.6}
.ip-shead p b{font-weight:700}
.ip-sols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:36px}
.ip-sol{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden}
.ip-sol .hp-sv{height:236px}
.ip-sb{display:flex;flex-direction:column;flex:1;padding:20px 24px 24px}
.ip-sb .sp-kicker{margin-bottom:8px}
.ip-sb h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}
.ip-sb p{margin:0 0 16px;font-size:15px;line-height:1.6;color:var(--text2)}
.ip-sb .mk-chips{margin-bottom:18px}
.ip-sb .sp-a{margin-top:auto;font-size:15px}
.ip-kpi2{grid-template-columns:1fr 1fr}
.ip-lbl{display:flex;gap:6px;margin:0 0 8px}
.ip-lbl span{flex:1;text-align:center;font-size:12px;color:var(--text2)}
.ip-ft{display:flex;justify-content:space-between;align-items:center;gap:8px}
.ip-ft strong{font-size:12px}
/* the sample screens carry the brand orange here: a soft orange panel, orange-tinted bars, tracks and dividers, white chips
   (the Solutions and Services pages keep the neutral greys of the shared sample styles) */
.sp .ip-sol .hp-sv{background:var(--orange-light)}
.sp .ip-sol .hp-r,.sp .ip-sol .hp-foot{border-top-color:var(--orange-border)}
.sp .ip-sol .hp-bars i:not(.o){background:rgba(253,105,7,.3)}
.sp .ip-sol .hp-hb u{background:rgba(253,105,7,.16)}
.sp .ip-sol .hp-hb u i:not(.o),.sp .ip-sol .hp-gantt i:not(.o){background:rgba(253,105,7,.5)}
.sp .ip-sol .hp-plot{border-left-color:var(--orange-border);border-bottom-color:var(--orange-border)}
.sp .ip-sol .hp-plot .d:not(.on){background:rgba(253,105,7,.5)}
.sp .ip-sol .hp-plot .zone,.sp .ip-sol .hp-q,.sp .ip-sol .hp-kb > div,.sp .ip-sol .hp-kb i,.sp .ip-sol .hp-jb .b{background:#fff}

/* case study */
.ip-case{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:center}
.ip-case .sp-h2{color:#fff}
.ip-case .b{font-size:18px;line-height:1.6;margin:0 0 16px;color:#fff;max-width:640px}
.ip-case .b .ip-r a{color:var(--peach)}
.ip-case .b .ip-s{color:rgba(255,255,255,.7)}
.ip-case .b .ip-s a{color:var(--peach)}
.ip-case ul,.ip-case ol{margin:0 0 20px;padding:0 0 0 20px;display:grid;gap:8px;font-size:16px;line-height:1.55;color:rgba(255,255,255,.85)}
.ip-case ul b,.ip-case ol b{color:#fff}
.ip-cs.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.ip-cq{margin:22px 0 0;padding:22px 24px;border:1px solid rgba(255,255,255,.22);border-radius:var(--r-card);background:rgba(255,255,255,.04)}
.ip-cq blockquote{margin:0 0 14px;font-family:var(--font-display);font-size:20px;line-height:1.4;letter-spacing:-.01em;color:#fff}
.ip-cq figcaption{font-size:14px;line-height:1.5;color:rgba(255,255,255,.78)}
.ip-cq figcaption b{color:#fff}
.ip-cq .ip-s{display:block;margin-top:6px;font-size:12px;color:rgba(255,255,255,.7)}
.ip-cq .ip-s a{color:var(--peach)}
.ip-crn{margin:18px 0 0;font-size:14px;line-height:1.6;color:rgba(255,255,255,.78)}
.ip-crn b{color:#fff}
.ip-case .hn{margin:0 0 22px;font-size:15px;line-height:1.6;color:rgba(255,255,255,.72);font-style:italic}
.ip-case .sp-btns{margin:0}
.ip-cs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0}
.ip-cs div{padding:20px 22px 22px 0;border-top:1px solid rgba(255,255,255,.2)}
.ip-cs b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em;color:#fff}
.ip-cs div.long b{font-size:20px;line-height:1.3;letter-spacing:-.02em}
.ip-cs span{display:block;margin-top:6px;font-size:14px;line-height:1.45;color:rgba(255,255,255,.72)}
.ip-cs div.long{grid-column:1/-1}

/* CDSCO classes (medical devices) */
.ip-reggrid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:start}
.ip-regsrc{margin:10px 0 0;font-size:12px;color:var(--text2)}
.ip-cls{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:22px 24px 26px}
.ip-ctabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 22px}
.ip-ctabs .ip-tab{padding:10px 8px;text-align:center}
.ip-cpan[hidden]{display:none}
.ip-cpan h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 4px}
.ip-cpan .eg{margin:0 0 18px;font-size:14px;color:var(--text2)}
.ip-cpan p{margin:0 0 16px;font-size:15px;line-height:1.6}
.ip-ai{padding:16px 18px 2px;background:var(--orange-light);border-radius:var(--r-card)}
.ip-ai p{margin:0 0 14px}

/* fit, myths, steps */
.ip-five{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin-top:32px}
.ip-fc{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:20px}
.ip-fc h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.02em;margin:0 0 10px}
.ip-fc p{margin:0;font-size:14px;line-height:1.6;color:var(--text2)}
.ip-myths{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:32px}
.ip-my{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:22px}
.ip-my small{display:block;font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;color:var(--text2);margin-bottom:8px}
.ip-my h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 16px}
.ip-my .re{display:block;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.1em;color:var(--ok);margin-bottom:6px}
.ip-my p{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}
.ip-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.ip-st{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:24px}
.ip-st .t{font-family:var(--font-mono);font-size:12px;color:var(--orange-ink);margin-bottom:10px}
.ip-st h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 8px}
.ip-st p{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}

/* readiness check */
.ip-quiz{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:40px;align-items:start;margin-top:30px}
.ip-score{background:var(--bg-dark);color:#fff;border-radius:var(--r-card);padding:26px 28px}
.ip-score small{display:block;font-size:13px;color:rgba(255,255,255,.7)}
.ip-score strong{display:block;margin:4px 0 8px;font-family:var(--font-display);font-size:40px;line-height:1.1;letter-spacing:-.02em}
.ip-score p{margin:0 0 20px;font-size:15px;line-height:1.55;color:rgba(255,255,255,.88)}
.ip-score .sp-btn{width:100%}
.ip-foot{margin:14px 0 0;font-size:14px;color:var(--text2)}
.ip-foot a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.ip-qs{display:grid;gap:12px;margin:0;padding:0;list-style:none}
.ip-qs li{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:16px 20px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);font-size:15px;line-height:1.5}
.ip-yn{flex:none;min-width:92px;padding:9px 16px;border:1px solid var(--border2);border-radius:var(--r-pill);background:#fff;color:var(--text);font:600 14px/1.2 var(--font-body);cursor:pointer;transition:border-color .15s,background .15s}
.ip-yn:hover{border-color:var(--orange)}
.ip-yn.on{background:var(--orange-light);border-color:var(--orange);color:#B84400}
.ip-yn:focus-visible{outline:2px solid var(--orange);outline-offset:2px}

/* glossary */
.ip-gl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px;margin:32px 0 0}
.ip-gl div{padding:16px 0;border-top:1px solid var(--border2)}
.ip-gl dt{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 4px}
.ip-gl dd{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}

/* audit block, sources */
.ip-checks{margin:22px 0 0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;color:rgba(255,255,255,.88)}
.ip-checks li::before{content:'\\2713';margin-right:10px;font-weight:700;color:var(--orange)}
.ip-audit .sp-h2{max-width:520px}
.ip-src{margin:20px 0 0;padding:0 0 0 22px;display:grid;gap:8px;font-size:14px;line-height:1.5;color:var(--text2)}
.ip-src a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.ip-src li{padding-left:4px}

@media (max-width:1180px){
  .ip-nums{grid-template-columns:repeat(3,minmax(0,1fr));gap:0 28px}
  .ip-nums li{padding-bottom:28px}
  .ip-five{grid-template-columns:repeat(3,minmax(0,1fr))}
  .ip-myths{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ip-pan{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:960px){
  .ip-two,.ip-calcgrid,.ip-reggrid,.ip-case,.ip-quiz,.ip-shead,.ip-day,.ip-sols{grid-template-columns:minmax(0,1fr);gap:32px}
  .ip-shead{gap:16px}
  .ip-day,.ip-sols{gap:20px}
  .ip-steps{grid-template-columns:1fr}
  .ip-gl{grid-template-columns:1fr}
}
@media (max-width:640px){
  .ip-nums{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px}
  .ip-nums li{padding-bottom:24px}
  .ip-five,.ip-myths,.ip-pan,.ip-sl-grid,.ip-out,.ip-cs,.ip-cs.three{grid-template-columns:1fr}
  .ip-ctabs{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ip-cls{padding:20px 18px 22px}
  .ip-cq{padding:18px}
  .ip-pan{gap:20px;padding:20px}
  .ip-calc{padding:22px 18px}
  .ip-dcard{padding:22px 18px}
  .ip-dr{grid-template-columns:48px minmax(0,1fr);gap:10px}
  .ip-qs li{flex-direction:column;align-items:flex-start;gap:12px}
  .ip-hstats{gap:18px 28px}
  .ip-tab,.ip-yn{min-height:44px}
  .ip-tab{padding:9px 13px}
}
`
