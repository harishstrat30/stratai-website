import { SERVICES_CSS } from '../services-hub/styles'

// The Knowledge hub hero uses the same building blocks as the About, Services and Industries heroes (sp-, sv- classes: near-black band,
// breadcrumb, orange label, white headline with one orange phrase, chips, buttons, white card on the right). This adds only what the hub
// has on top (kh- classes): the topic chips and the "What's inside" card with its three counts and the latest article.
export const HUB_HERO_CSS = SERVICES_CSS + `
.kh-hero{--line:var(--border)}
.kh-hero .sp-hero{padding-bottom:var(--sec-y-lg)}
.kh-ext{margin-left:6px}
.kh-topics{margin:26px 0 0}
.kh-label{font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--on-dark-muted);margin:0 0 10px}
.kh-topics .sp-chip{padding:8px 14px;font-size:var(--fs-small)}
.kh-topics .sp-chip i{font-style:normal;color:var(--on-dark-muted);margin-left:6px}
.kh-topics + .sp-btns{margin-top:26px}
.kh-card h2{margin-bottom:6px}
.kh-rows{list-style:none;margin:0;padding:0}
.kh-rows li + li{border-top:1px solid var(--border)}
.kh-row{display:grid;grid-template-columns:64px minmax(0,1fr) 18px;gap:14px;align-items:center;padding:15px 0;color:var(--text);text-decoration:none}
.kh-n{font-family:var(--font-display);font-size:32px;font-weight:700;letter-spacing:-.03em;line-height:1;color:var(--orange-ink)}
.kh-t{display:block;font-size:16px;font-weight:600;line-height:1.3}
.kh-d{display:block;font-size:var(--fs-small);line-height:1.5;color:var(--text2);margin-top:3px}
.kh-go{font-family:var(--font-mono);font-size:15px;color:var(--orange-ink);transition:transform .15s}
.kh-row:hover .kh-t,.kh-last a:hover .kh-lt{color:var(--orange-ink)}
.kh-row:hover .kh-go{transform:translateX(3px)}
.kh-last{margin-top:4px;padding-top:18px;border-top:1px solid var(--border)}
.kh-last h3{font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--orange-ink);margin:0 0 12px}
.kh-last a{display:grid;grid-template-columns:112px minmax(0,1fr);gap:14px;align-items:center;color:var(--text);text-decoration:none}
.kh-last img{display:block;width:112px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:var(--r-card);background:var(--bg-dark)}
.kh-lt{display:block;font-size:var(--fs-small);font-weight:600;line-height:1.4}
.kh-lm{display:block;font-family:var(--font-mono);font-size:12px;color:var(--text2);margin-top:6px}
@media (prefers-reduced-motion:reduce){.kh-go{transition:none}.kh-row:hover .kh-go{transform:none}}
@media (max-width:640px){.kh-row{grid-template-columns:52px minmax(0,1fr) 16px;gap:12px}.kh-n{font-size:28px}.kh-last a{grid-template-columns:88px minmax(0,1fr)}.kh-last img{width:88px}}
`
