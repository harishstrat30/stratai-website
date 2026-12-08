import { SERVICES_CSS } from '../services-hub/styles'

// The AI strategy consulting page uses the same building blocks and website colours as the Services hub (sp- and sv- classes);
// this adds what only this page has (st- classes): the readiness questions, the deliverable cards and the system tiles.
export const STRATEGY_CSS = SERVICES_CSS + `
.st-tags{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 4px}
.st-tag{padding:9px 16px;border:1px solid var(--border2);border-radius:var(--r-pill);background:#fff;font-size:14px}
.st-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px}
.st-two h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:-.03em;margin:0 0 16px}
.st-two .b{font-size:18px;line-height:1.6;font-weight:700;margin:0 0 14px;max-width:560px}
.st-two p.p{font-size:16px;line-height:1.7;color:var(--text2);margin:0;max-width:560px}
.st-two p.p a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

.st-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:36px}
.st-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden}
.st-card .hp-sv{height:210px}
.st-cb{padding:18px 20px 22px}
.st-cb h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.02em;margin:0 0 6px}
.st-cb p{margin:0;font-size:15px;line-height:1.5;color:var(--text2)}

.st-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:36px}
.st-step{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:22px}
.st-step .t{font-family:var(--font-mono);font-size:12px;color:var(--orange-ink);margin-bottom:12px}
.st-step h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.02em;margin:0 0 8px}
.st-step p{margin:0 0 16px;font-size:15px;line-height:1.55;color:var(--text2)}
.st-step .sp-a{margin-top:auto;font-size:15px}

.st-ready{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:56px;align-items:start}
.st-ready .sp-lead{font-size:16px;margin-bottom:18px}
.st-ready .lk{display:grid;gap:8px}
.st-ready .lk a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px;font-size:15px}
.st-q{margin:0;padding:0;list-style:none;border-top:1px solid var(--border2)}
.st-q li{display:flex;align-items:center;gap:16px;padding:16px 4px;border-bottom:1px solid var(--border2);font-size:16px}
.st-q b{flex:none;width:28px;height:28px;border-radius:50%;background:var(--orange-light);color:var(--orange-ink);display:flex;align-items:center;justify-content:center;font-size:13px}

.st-sys{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:32px}
.st-sysc{display:block;padding:18px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.st-sysc:hover{border-color:var(--orange);transform:translateY(-2px)}
.st-sysc h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);margin:0 0 4px}
.st-sysc span{font-size:14px;color:var(--text2)}
.st-ind{margin:26px 0 0;font-size:15px}
.st-ind b{display:block;margin-bottom:8px}
.st-ind a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

.st-proof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:32px}
.st-quote{margin:0;padding:22px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);display:flex;flex-direction:column;gap:14px}
.st-quote blockquote{margin:0;font-size:16px;line-height:1.55}
.st-quote figcaption{margin-top:auto;font-size:14px;color:var(--text2)}
.st-quote figcaption b{color:var(--text)}
.st-lead{margin-top:36px}
.st-lead h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);margin:0 0 16px}
.st-lead-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,400px);align-items:center;gap:28px 48px}
.st-members{display:flex;flex-wrap:wrap;gap:24px 48px}
.st-meet{padding:20px 24px;background:#fff;border:1px solid var(--line);border-left:3px solid var(--orange);border-radius:var(--r-card)}
.st-meet b{display:block;font-family:var(--font-display);font-size:18px;letter-spacing:-.01em;margin-bottom:6px}
.st-meet p{margin:0 0 14px;font-size:15px;line-height:1.55;color:var(--text2)}
@media (max-width:960px){.st-lead-row{grid-template-columns:minmax(0,1fr)}}

.st-others{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 0}
.st-others a{padding:10px 18px;border:1px solid var(--border2);border-radius:var(--r-pill);background:#fff;color:var(--text);font-size:15px;text-decoration:none;transition:border-color .15s,color .15s}
.st-others a:hover{border-color:var(--orange);color:var(--orange-ink)}

@media (max-width:1180px){.st-cards,.st-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.st-sys{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:960px){.st-two,.st-ready,.st-proof{grid-template-columns:1fr;gap:36px}}
@media (max-width:640px){.st-cards,.st-steps,.st-sys{grid-template-columns:1fr}}
`
