import { ECOMMERCE_CSS } from '../service-ecommerce/styles'

// The How we work page reuses the Services hub, marketing and e-commerce page styles (sp-, sv-, mk- and ec- classes, the website's
// own colours); this adds what only this page has (hw- classes): the 6-month horizon card, the stage table pills, the stage callouts,
// the retainer comparison, the timeline / change cards, "what we need" cards, the proof row, next-step cards and the guide cards.
export const ENGAGE_CSS = ECOMMERCE_CSS + `
.hw-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.hw-hero .sp-lead{margin-bottom:0}
.hw-hero .sp-lead + .sp-lead{margin-top:14px}

/* the 6-month P&L horizon card */
.hw-hz{margin:0;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:22px 24px 24px;box-shadow:0 18px 44px rgba(0,0,0,.09)}
.hw-hz-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 20px}
.hw-hz-h b{font-family:var(--font-display);font-size:18px;letter-spacing:-.02em}
.hw-hz-h span{font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;color:var(--text3)}
.hw-hz-bars,.hw-hz-lab{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}
.hw-hz-bars{align-items:end;height:178px;border-bottom:1px solid var(--line)}
.hw-hz-bars i{display:block;border-radius:4px 4px 0 0;background:#D2D2D2}
.hw-hz-bars i.p{background:#FFD9C2}
.hw-hz-bars i.p2{background:#FF8A3D}
.hw-hz-bars i.o{background:var(--orange)}
.hw-hz-lab{margin-top:10px;text-align:center}
.hw-hz-lab b{display:block;font-size:13px}
.hw-hz-lab small{display:block;margin-top:2px;font-size:12px;line-height:1.25;color:var(--text2)}
.hw-hz-leg{display:grid;grid-template-columns:1.4fr 1fr .8fr;gap:8px;margin-top:18px}
.hw-hz-leg span{padding:9px 10px;border-radius:var(--r-btn);text-align:center;font-size:12px;font-weight:600;line-height:1.3}
.hw-hz-leg .g{background:#EEEEEE;color:var(--text2)}
.hw-hz-leg .p{background:var(--orange-light);color:#B84400}
.hw-hz-leg .o{background:var(--orange);color:var(--on-orange)}

/* at a glance table */
.hw-glance td:first-child{white-space:nowrap}
.hw-glance td:first-child i{display:inline-block;width:34px;font-style:normal;font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--orange-ink)}
.hw-glance td:first-child b{font-weight:700}
.hw-fee{display:inline-block;padding:3px 11px;border-radius:var(--r-pill);background:var(--bg3);font-size:12px;font-weight:700;color:var(--text2)}
.hw-fee.free{background:#E7F5EC;color:#166534}
.hw-fee.retainer{background:var(--orange-light);color:#B84400}

/* roadmap card */
.hw-rcard{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:28px}
.hw-rcard h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 16px}
.hw-rcard ul{margin:0;padding:0 0 0 20px;display:grid;gap:10px;font-size:16px;line-height:1.5}
.hw-rcard li::marker{color:var(--orange-ink)}

/* stages */
.hw-jhead{padding-bottom:40px}
.hw-steps{margin-top:32px}
.hw-steps ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.hw-steps a{display:flex;flex-direction:column;gap:4px;height:100%;padding:16px 18px;background:var(--cream);border:1px solid var(--line);border-top:3px solid var(--orange);border-radius:var(--r-card);color:var(--text);text-decoration:none;transition:border-color .15s,box-shadow .15s}
.hw-steps a:hover{border-color:var(--orange);box-shadow:0 6px 18px rgba(0,0,0,.08)}
.hw-st-n{font-family:var(--font-mono);font-size:13px;font-weight:600;letter-spacing:.04em;color:var(--orange-ink)}
.hw-steps b{font-family:var(--font-display);font-size:17px;font-weight:600;line-height:1.25;letter-spacing:-.01em}
.hw-steps small{font-size:13px;line-height:1.4;color:var(--text2)}
.hw-stage .sp-btns{margin:0;align-items:center;gap:14px 18px}
.hw-out{margin:0 0 24px;padding:14px 18px;border-left:3px solid var(--orange);font-size:16px;line-height:1.55;max-width:640px}
.sp-paper .hw-out{background:var(--cream)}
.sp-cream .hw-out{background:#fff}
.hw-out b{font-weight:700}
.hw-dec{font-size:15px;color:var(--text2)}
.hw-dec b{color:var(--text)}
.hw-stage .sp-sys-grid{align-items:center}

/* retainer */
.hw-ret{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px;align-items:center}
.hw-ret h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:-.03em;margin:0 0 16px}
.hw-ret .l{font-size:18px;line-height:1.6;margin:0 0 14px;color:#fff}
.hw-ret .l b{font-weight:700}
.hw-ret .p{font-size:16px;line-height:1.7;margin:0;color:rgba(255,255,255,.78)}
.hw-ret .sv-vendor table{margin-top:0;min-width:520px}
.hw-ret .sv-vendor td:first-child{font-size:15px}

/* timeline and change management */
.hw-duo{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.hw-card{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:32px}
.hw-card h2{font-family:var(--font-display);font-size:var(--fs-h2-article);line-height:1.2;letter-spacing:-.03em;margin:0 0 16px}
.hw-card p{margin:0 0 14px;font-size:16px;line-height:1.65}
.hw-card p:last-child{margin-bottom:0}
.hw-card p.m{color:var(--text2)}
.hw-card ul{margin:0 0 16px;padding:0 0 0 20px;display:grid;gap:10px;font-size:16px;line-height:1.55}
.hw-card li::marker{color:var(--orange-ink)}

/* what we need */
.hw-need{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:32px}
.hw-nc{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:20px}
.hw-nc h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.02em;margin:0 0 8px}
.hw-nc p{margin:0;font-size:15px;line-height:1.55;color:var(--text2)}

/* proof */
.hw-proof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:34px;align-items:stretch}
.hw-case{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden;color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.hw-case:hover{border-color:var(--orange);transform:translateY(-2px)}
.hw-case .hp-sv{height:190px}
.hw-case div.in{display:flex;flex-direction:column;flex:1;padding:18px 20px 22px}
.hw-case .tg{font-family:var(--font-mono);font-size:12px;color:var(--orange-ink);margin-bottom:10px}
.hw-case h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0}
.hw-proof .mk-quote blockquote{font-size:18px}

/* audit form bullets */
.hw-checks{margin:22px 0 0;padding:0 0 0 20px;display:grid;gap:8px;font-size:16px;color:rgba(255,255,255,.85)}
.hw-checks li::marker{color:var(--peach)}

/* where to go next, guides */
.hw-next{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:26px}
.hw-nx{display:flex;flex-direction:column;gap:6px;padding:20px;border-radius:var(--r-card);background:var(--bg-dark);color:#fff;text-decoration:none;transition:transform .15s,background .15s}
.hw-nx:hover{background:var(--card-dark);transform:translateY(-2px)}
.hw-nx small{font-family:var(--font-mono);font-size:12px;letter-spacing:.04em;color:var(--peach)}
.hw-nx b{font-family:var(--font-display);font-size:17px;line-height:1.3;letter-spacing:-.01em}
.hw-guides{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:30px}
.hw-guide{display:block;padding:18px 20px 20px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.hw-guide:hover{border-color:var(--orange);transform:translateY(-2px)}
.hw-guide small{display:block;margin-bottom:6px;font-size:13px;color:var(--text2)}
.hw-guide h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0}

@media (max-width:1180px){.hw-need,.hw-next{grid-template-columns:repeat(2,minmax(0,1fr))}.hw-proof{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:960px){.hw-ret,.hw-duo{grid-template-columns:1fr;gap:32px}.hw-guides{grid-template-columns:repeat(2,minmax(0,1fr))}.hw-proof .mk-quote{grid-column:1/-1}}
@media (max-width:640px){.hw-need,.hw-next,.hw-guides,.hw-proof{grid-template-columns:1fr}.hw-hz{padding:18px 16px 20px}.hw-hz-bars,.hw-hz-lab{gap:7px}.hw-hz-lab small{font-size:12px}.hw-hz-leg{grid-template-columns:1fr}.hw-card{padding:24px 20px}.hw-hz-bars{height:150px}}
`
