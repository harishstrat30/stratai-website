import { PP_CSS } from '../service-production-planning/styles'

// The AI pilot to production page (/services/ai-pilot-to-production/) uses the same building blocks and colours as the HR AI and AI production planning pages
// (sp-, sv-, ip-, hr- and pp- classes, all inside PP_CSS); this adds what only this page has (pd- classes): the four stat cards, the fix / restart / stop check,
// the three "on the floor" cards, the seven vendor questions and the first-column styling of the tables.
export const PD_CSS = PP_CSS + `
/* hero */
.pd-note{margin:14px 0 0;font-size:13px;line-height:1.5;color:var(--text2)}

/* the four "you are not the only one" cards */
.pd-statsh{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:44px 0 18px}
.pd-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0;padding:0;list-style:none}
.pd-stats li{padding:22px 24px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line)}
.pd-stats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em;color:var(--orange-ink)}
.pd-stats span{display:block;margin-top:8px;font-size:16px;line-height:1.5}
.pd-stats small{display:block;margin-top:8px;font-size:13px;color:var(--text2)}
.pd-statnote{margin:18px 0 0;font-size:14px;line-height:1.6;color:var(--text2)}

/* the fix / restart / stop check */
.pd-check{margin-top:28px;max-width:860px}
.pd-tick{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.pd-tick label{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line);font-size:16px;line-height:1.4;cursor:pointer}
.pd-tick label:hover{border-color:var(--border2)}
.pd-tick label.on{border-color:var(--orange);background:var(--sand-soft)}
.pd-tick input{flex:none;width:20px;height:20px;margin:0;accent-color:var(--orange)}
.pd-tick input:focus-visible{outline:2px solid var(--orange);outline-offset:2px}
.pd-panel{margin-top:22px;padding:26px 28px;border-radius:var(--r-card);background:var(--bg-dark);color:#fff}
.pd-panel small{display:block;font-size:14px;color:var(--on-dark-muted)}
.pd-panel h3{margin:10px 0 10px;font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;color:var(--orange)}
.pd-panel p{margin:0 0 18px;max-width:640px;font-size:16px;line-height:1.6;color:rgba(255,255,255,.86)}
.pd-verdicts{display:grid;gap:12px;margin-top:22px}
.pd-verdict{padding:20px 24px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line)}
.pd-verdict.on{border-color:var(--orange);background:var(--sand-soft)}
.pd-verdict h3{margin:0 0 6px;font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em}
.pd-verdict p{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}

/* the three cards on the floor */
.pd-cases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.pd-case{display:flex;flex-direction:column;padding:26px 24px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line);border-top:3px solid var(--orange)}
.pd-case .tag{display:block;margin-bottom:8px;font-size:14px;font-weight:700;color:var(--orange-ink)}
.pd-case h3{margin:0 0 14px;font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em}
.pd-case dl{margin:0;display:grid;gap:12px}
.pd-case dt{font-size:13px;font-weight:700;color:var(--text)}
.pd-case dd{margin:2px 0 0;font-size:15px;line-height:1.6;color:var(--text2)}
.pd-case .sp-a{margin-top:auto;padding-top:18px;font-weight:600}
.pd-more{margin:26px 0 0;font-size:16px;line-height:1.6}
.pd-more a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* tables fit the screen (the shared table keeps a 760px minimum width and scrolls sideways); words may wrap in the header too */
.pd-table .sp-table table{min-width:0}
.pd-table .sp-table th{white-space:normal}
@media(max-width:640px){.pd-table .sp-table th,.pd-table .sp-table td{padding:12px 10px;font-size:14px}}

/* tables: first column in bold, links inside cells */
.pd-table .sp-table td:first-child{font-weight:700}
.pd-table .sp-table td a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.pd-rand{margin:22px 0 0;font-size:15px;line-height:1.7;color:var(--text2);max-width:900px}
.pd-rand a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* the seven vendor questions */
.pd-qs{margin:32px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;max-width:980px;counter-reset:pdq}
.pd-qs li{position:relative;padding:20px 22px 20px 62px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line);counter-increment:pdq}
.pd-qs li::before{content:counter(pdq);position:absolute;left:20px;top:18px;width:30px;height:30px;border-radius:50%;background:var(--bg-dark);color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:14px;font-weight:700}
.pd-qs h3{margin:0 0 6px;font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em}
.pd-qs p{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}

.pd-weeks{margin-top:44px}
.pd-weeks h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 18px}

@media(max-width:1100px){
  .pd-cases{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:640px){
  .pd-stats{grid-template-columns:minmax(0,1fr)}
  .pd-panel{padding:22px 18px}
}
`
