import { HR_CSS } from '../service-hr-ai/styles'

// The AI production planning consulting page (/services/ai-production-planning-consulting/) uses the same building blocks and colours as the HR AI and industry pages
// (sp-, sv-, ip- and hr- classes, all inside HR_CSS); this adds what only this page has (pp- classes): the "what is" answer line, the four-card day, the late-order cost
// strip, the bottleneck table, the Goldratt line, the planner section on black, the three proof cards, the ROI calculator, the five-stage row and the closing section.
export const PP_CSS = HR_CSS + `
/* hero */
.pp-ticks{margin:20px 0 24px !important}

/* what is */
.pp-what{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,.9fr);gap:48px;align-items:start}
.pp-what h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.1;letter-spacing:-.02em;margin:0 0 18px;text-wrap:balance}
.pp-what p{margin:0 0 12px;font-size:16px;line-height:1.7;color:var(--text2)}
.pp-what .hr-short{padding:26px 28px;border-radius:var(--r-card);background:var(--sand-soft);border:1px solid var(--pink-deep)}
.pp-answer{font-size:17px !important;font-weight:700;line-height:1.6 !important;color:var(--text) !important;margin:0 0 14px !important}
.hr-what p a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

/* the day the plan breaks, and the cost of a late order */
.pp-day{grid-template-columns:repeat(4,minmax(0,1fr))}
.pp-cost{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:48px;align-items:center;margin-top:40px}
.pp-cost h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 10px}
.pp-cost p{margin:0;font-size:16px;line-height:1.7;color:var(--text2)}
.pp-cost p b{color:var(--text)}
.pp-otif{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin:0;padding:0;list-style:none}
.pp-otif b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em}
.pp-otif .good b{color:var(--orange-ink)}
.pp-otif span{display:block;margin-top:8px;font-size:14px;line-height:1.5;color:var(--text2)}
.pp-band{margin-top:36px}
.pp-bt-text{font-family:var(--font-display);font-size:var(--fs-h3);font-weight:600;line-height:1.25;letter-spacing:-.02em;margin:0 !important;max-width:640px;color:var(--text) !important}
.hr-band.dark .pp-bt-text{color:#fff !important}

/* the bottleneck table */
.pp-bt{margin-top:28px}
.pp-bt .sp-table{margin-top:0}
.pp-bt .sp-table table{min-width:600px}
.pp-bt thead th{background:var(--bg-dark);color:#fff;border-bottom:0;padding:16px}
.pp-bt tbody th{text-align:left;padding:15px 16px;border-top:1px solid var(--line);border-bottom:0;font-size:15px;font-weight:700;white-space:normal}
.pp-bt .pp-load td,.pp-bt .pp-load th{font-weight:700}
.pp-bt td.pp-hot{background:var(--pink-soft);color:var(--text)}
.pp-bt-act{display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin-top:20px}
.pp-bt-act p{margin:0;flex:1 1 320px;font-size:16px;line-height:1.55;font-weight:600}
.pp-gold{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center;margin-top:36px;padding-top:32px;border-top:1px solid var(--line)}
.pp-gold figure{margin:0}
.pp-gold blockquote{margin:0;font-family:var(--font-display);font-size:clamp(22px,2.2vw,28px);font-weight:600;line-height:1.25;letter-spacing:-.02em}
.pp-gold figcaption{margin-top:12px;font-size:14px;color:var(--text2)}
.pp-gold p{margin:0;font-size:16px;line-height:1.7;color:var(--text2)}

/* the three build cards and the planner section */
.pp-three{margin-top:28px}
.pp-pl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:start}
.pp-plq{margin:32px 0 0;padding:24px 26px;border-radius:var(--r-card);background:var(--dark-card);border:1px solid var(--dark-line)}
.pp-plq blockquote{margin:0;font-family:var(--font-display);font-size:clamp(19px,1.8vw,22px);font-weight:600;line-height:1.35;letter-spacing:-.01em;color:#fff}
.pp-plq figcaption{margin-top:12px;font-size:14px;color:var(--on-dark-muted)}
.pp-fit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.pp-fitc{padding:24px;border-radius:var(--r-card);background:var(--dark-card);border:1px solid var(--dark-line)}
.pp-fitc h3{margin:0 0 14px;font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;color:var(--peach)}
.pp-fitc.no h3{color:#fff}
.pp-fitc ul{margin:0;padding-left:20px;display:grid;gap:12px;font-size:15px;line-height:1.5;color:rgba(255,255,255,.88)}
.pp-fitfoot{margin:18px 0 0;font-size:15px;color:rgba(255,255,255,.78)}
.pp-fitfoot a{color:var(--peach);text-decoration:underline;text-underline-offset:3px}

/* the three proof cards */
.pp-proofs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.pp-pc{display:flex;flex-direction:column;padding:26px 24px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line)}
.pp-pc.wip{background:var(--sand-soft);border-color:var(--pink-deep)}
.pp-pc .tag{display:block;margin-bottom:14px;font-family:var(--font-mono);font-size:var(--fs-label);font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ok)}
.pp-pc.wip .tag{color:var(--warn-ink)}
.pp-pc .big{font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.15;letter-spacing:-.03em;font-weight:600}
.pp-pc .big b{color:var(--orange-lg);font-weight:600}
.pp-pc h3{margin:14px 0 10px;font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em}
.pp-pc p{margin:0;font-size:15px;line-height:1.65;color:var(--text2)}
.pp-pc ol{margin:12px 0 0;padding-left:20px;display:grid;gap:6px;font-size:15px;line-height:1.5;color:var(--text2)}
.pp-pc ol b{color:var(--text)}
.pp-pc blockquote{margin:16px 0 0;font-size:15px;font-weight:600;line-height:1.5}
.pp-pc blockquote cite{display:block;margin-top:6px;font-size:14px;font-style:normal;font-weight:400;color:var(--text2)}
.pp-pc .sp-a{margin-top:auto;padding-top:18px;font-weight:600}
.pp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* the ROI calculator */
.pp-roi{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:center}
.pp-roi-p{margin:16px 0 0;font-size:18px;line-height:1.6;color:var(--text)}
.pp-roi-card{padding:28px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line)}
.pp-roi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 20px;padding-bottom:22px;border-bottom:1px solid var(--line)}
.pp-roi-f label{display:block;margin-bottom:8px;font-size:14px;font-weight:600}
.pp-roi-f input{width:100%;padding:12px 14px;font:inherit;font-size:16px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text)}
.pp-roi-out{padding:20px 0 4px}
.pp-roi-out p{margin:0;font-size:15px;color:var(--text2)}
.pp-roi-out strong{display:block;margin:4px 0 6px;font-family:var(--font-display);font-size:clamp(32px,4vw,44px);line-height:1.1;letter-spacing:-.03em;color:var(--orange-ink)}
.pp-roi-out small{font-size:13px;color:var(--text2)}
.pp-roi-btn{display:block;margin-top:18px;text-align:center}

/* the process row and the lists under it */
.pp-five{grid-template-columns:repeat(5,minmax(0,1fr))}
.pp-five .ip-st{padding:20px}
.pp-five .ip-st h3{font-size:var(--fs-h3-sm)}
.pp-need{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;margin-top:40px}
.pp-need h3{margin:0 0 10px;font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em}
.pp-need p{margin:0;font-size:16px;line-height:1.7;color:var(--text2)}

/* the closing section */
.pp-final{padding:var(--sec-y-lg) 0;background:var(--bg-dark);color:#fff}
.pp-fin{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.9fr);gap:56px;align-items:center}
.pp-fin h2{margin:0 0 14px;font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.1;letter-spacing:-.02em;color:#fff;text-wrap:balance}
.pp-fin p{margin:0 0 24px;font-size:var(--fs-lead);line-height:1.6;color:rgba(255,255,255,.82);max-width:560px}
.pp-final .sp-btns{margin:0}
.pp-final .sp-btn-line{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
.pp-final .sp-btn-line:hover{background:#fff;color:#000}
.pp-final p.pp-fsmall{margin:16px 0 0;font-size:14px;color:var(--on-dark-muted)}
.pp-fq{margin:0;padding:28px;border-radius:var(--r-card);background:var(--dark-card);border:1px solid var(--dark-line)}
.pp-fq blockquote{margin:0;font-family:var(--font-display);font-size:clamp(19px,1.8vw,22px);font-weight:600;line-height:1.35;letter-spacing:-.01em;color:#fff}
.pp-fq figcaption{margin-top:14px;font-size:14px;color:var(--on-dark-muted)}

@media(max-width:1100px){
  .pp-five{grid-template-columns:repeat(3,minmax(0,1fr))}
  .pp-day{grid-template-columns:repeat(2,minmax(0,1fr))}
  .pp-proofs{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:900px){
  .pp-cost,.pp-gold,.pp-pl,.pp-roi,.pp-need,.pp-fin{grid-template-columns:minmax(0,1fr);gap:28px}
  .pp-three{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:640px){
  .pp-five,.pp-day,.pp-proofs,.pp-fit,.pp-roi-grid{grid-template-columns:minmax(0,1fr)}
  .pp-otif{gap:16px}
  .pp-roi-card{padding:20px 16px}
}
`
