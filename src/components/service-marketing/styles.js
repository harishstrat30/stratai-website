import { SERVICES_CSS } from '../services-hub/styles'

// The marketing automation page uses the same building blocks and website colours as the Services hub (sp- and sv- classes);
// this adds what only this page has (mk- classes): journey cards, the channel mock-ups, the AI layer grid and the setup timeline.
export const MARKETING_CSS = SERVICES_CSS + `
.mk-tags{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 0}
.mk-tag{padding:8px 16px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;font-size:14px;font-weight:600}
.mk-plat-h{margin:22px 0 0;font-size:14px;color:var(--text2)}

.mk-two{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:start}
.mk-two h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:-.03em;margin:0 0 16px}
.mk-two .b{font-size:18px;line-height:1.6;font-weight:700;margin:0 0 14px}
.mk-two .p{font-size:16px;line-height:1.7;color:var(--text2);margin:0}
.mk-cmp table{width:100%;border-collapse:collapse;font-size:15px}
.mk-cmp th{text-align:left;padding:12px 10px;border-bottom:2px solid var(--text);font-size:14px}
.mk-cmp th.us{color:var(--orange-ink)}
.mk-cmp td{padding:14px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.mk-cmp td:first-child{font-weight:700;width:22%}
.mk-cmp td:nth-child(2){color:var(--text2);width:30%}
.mk-cmp-wrap{overflow-x:auto}
.mk-cmp-wrap table{min-width:520px}

.mk-jintro{display:grid;grid-template-columns:320px minmax(0,1fr);gap:32px;align-items:center;margin-top:32px}
.mk-jintro p{margin:0;font-size:16px;line-height:1.65;color:var(--text2)}
.mk-jintro p b{color:var(--text)}
.mk-jgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:28px}
.mk-j{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:20px}
.mk-j h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0 0 14px}
.mk-j dl{display:grid;grid-template-columns:62px minmax(0,1fr);gap:8px 10px;margin:0;font-size:14px;line-height:1.45}
.mk-j dt{color:var(--text2)}
.mk-j dd{margin:0}
.mk-j dd.g{font-weight:700}

.mk-chhead{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;flex-wrap:wrap}
.mk-chhead > div{flex:1 1 560px}
.mk-chhead .sp-lead{flex:0 1 380px;font-size:16px}
.mk-wa{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:32px;align-items:center;margin-top:34px;padding:26px;background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card)}
.mk-k{display:block;font-family:var(--font-mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--orange-ink);margin:0 0 8px}
.mk-wa h3,.mk-chc h3{font-family:var(--font-display);font-size:28px;line-height:1.15;letter-spacing:-.025em;margin:0 0 12px}
.mk-chc h3{font-size:var(--fs-h3)}
.mk-wa .l{font-size:16px;line-height:1.6;margin:0 0 14px}
.mk-wa ul{margin:0 0 16px;padding:0 0 0 20px;display:grid;gap:6px;font-size:15px}
.mk-chips{display:flex;flex-wrap:wrap;gap:8px}
.mk-chip{padding:5px 12px;border-radius:var(--r-pill);background:var(--bg3);font-size:13px;font-weight:600;color:var(--text2)}
.mk-demo{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:12px;padding:14px;background:var(--bg3);border-radius:var(--r-card)}
.mk-chat{display:grid;gap:8px;align-content:start}
.mk-ch-h{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;padding-bottom:6px;border-bottom:1px solid var(--line)}
.mk-ch-h i{width:20px;height:20px;border-radius:50%;background:var(--orange)}
.mk-ch-h span{font-weight:400;color:var(--ok);font-size:12px}
.mk-b{margin:0;padding:8px 11px;border-radius:var(--r-btn);font-size:12px;line-height:1.4;background:#fff;max-width:92%}
.mk-b.btn{text-align:center;color:#1E4F9C;font-weight:600;border-top:1px solid var(--line);border-radius:0 0 var(--r-btn) var(--r-btn);margin-top:-8px}
.mk-b.me{justify-self:end;background:#DCF7C5}
.mk-b.or{background:var(--orange);color:var(--on-orange);max-width:100%}
.mk-stats{display:grid;gap:8px}
.mk-stats div{background:#fff;border-radius:var(--r-btn);padding:10px 12px}
.mk-stats small{display:block;font-size:12px;color:var(--text2)}
.mk-stats b{font-family:var(--font-display);font-size:22px}
.mk-stats b.ok{color:var(--ok)}
.mk-ch4{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:20px}
.mk-chc{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden}
.mk-chc.hi{border-color:var(--orange)}
.mk-vis{padding:16px;background:var(--bg3);height:150px;display:grid;gap:8px;align-content:center;font-size:12px}
.mk-chc .in{padding:18px 22px 22px;display:flex;flex-direction:column;flex:1}
.mk-chc .in p{margin:0 0 14px;font-size:15px;line-height:1.55;color:var(--text2)}
.mk-chc .mk-chips{margin-top:auto}
.mk-row{background:#fff;border-radius:var(--r-btn);padding:8px 11px;border-left:3px solid transparent}
.mk-row.on{border-left-color:var(--orange)}
.mk-row b{font-weight:700;margin-right:6px}
.mk-auth{display:flex;gap:8px}
.mk-auth span{padding:2px 9px;border-radius:var(--r-pill);background:#DDF3E5;color:#14683A;font-size:12px;font-weight:700}
.mk-note{font-size:12px;color:var(--text2)}
.mk-note.blue{color:#1E4F9C;font-weight:600}
.mk-push{display:flex;gap:10px;align-items:center;background:#fff;border-radius:var(--r-btn);padding:10px 12px}
.mk-push i{flex:none;width:26px;height:26px;border-radius:var(--r-sm);background:var(--orange)}
.mk-push b{display:block}
.mk-banner{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-top:24px;padding:18px 24px;background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card)}
.mk-banner p{margin:0;font-size:16px}

.mk-plat td:first-child{font-weight:700}
.mk-platnote{margin:18px 0 0;font-size:15px;color:var(--text2)}
.mk-platnote a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

.mk-ai{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:28px;margin-top:36px;align-items:start}
.mk-aig{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mk-aic{background:var(--card-dark);border:1px solid rgba(255,255,255,.1);border-radius:var(--r-card);padding:20px}
.mk-aic h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0 0 8px;color:#fff}
.mk-aic p{margin:0;font-size:14px;line-height:1.55;color:rgba(255,255,255,.72)}

.mk-who{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:34px}
.mk-wc{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:26px}
.mk-wc h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 14px}
.mk-wc ul{margin:0 0 18px;padding:0 0 0 20px;display:grid;gap:7px;font-size:16px}

.mk-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin-top:34px}
.mk-step{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:18px}
.mk-step .t{font-family:var(--font-mono);font-size:12px;color:var(--orange-ink);margin-bottom:10px}
.mk-step h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0 0 6px}
.mk-step p{margin:0;font-size:14px;line-height:1.5;color:var(--text2)}

.mk-rc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:start}
.mk-res{margin:24px 0 0;border-top:1px solid var(--border2)}
.mk-res div{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:14px;padding:13px 4px;border-bottom:1px solid var(--border2);font-size:15px}
.mk-res b{font-weight:700}
.mk-res span{color:var(--text2)}
.mk-comp{margin:22px 0 0;padding:0 0 0 20px;display:grid;gap:12px;font-size:16px;line-height:1.55}

.mk-proof{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr) minmax(0,.9fr);gap:20px;margin-top:34px;align-items:stretch}
.mk-quote{margin:0;padding:24px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);display:flex;flex-direction:column;gap:14px}
.mk-quote .tg{font-family:var(--font-mono);font-size:12px;color:var(--orange-ink)}
.mk-quote blockquote{margin:0;font-size:17px;line-height:1.55}
.mk-quote figcaption{margin-top:auto;font-size:14px;color:var(--text2)}
.mk-quote figcaption b{color:var(--text)}

.mk-others{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 0}
.mk-others a{padding:10px 18px;border:1px solid var(--border2);border-radius:var(--r-pill);background:#fff;color:var(--text);font-size:15px;text-decoration:none;transition:border-color .15s,color .15s}
.mk-others a:hover{border-color:var(--orange);color:var(--orange-ink)}

@media (max-width:1180px){.mk-jgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.mk-steps{grid-template-columns:repeat(3,minmax(0,1fr))}.mk-aig{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:960px){.mk-two,.mk-rc,.mk-wa,.mk-ch4,.mk-who,.mk-proof,.mk-ai,.mk-jintro{grid-template-columns:minmax(0,1fr);gap:28px}.mk-jintro .sp-visual{max-width:360px}}
@media (max-width:640px){.mk-jgrid,.mk-aig,.mk-steps{grid-template-columns:1fr}.mk-demo{grid-template-columns:1fr}.mk-wa{padding:18px}}
`
