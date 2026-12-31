// Styles for the new blog post template. Prefix bt- keeps them away from every other page.
// Colours and fonts come from the site's CSS variables; dark areas use --bg-dark.
export const TEMPLATE_CSS = `
.bt{--bt-answer:var(--orange-light);color:var(--text)}
.bt-wrap{max-width:1280px;margin:0 auto;padding:0 24px}

/* hero: near-black like the home page and every other page; the colour tokens are swapped inside it so the text, links and badge turn light */
.bt-hero{background:var(--bg-dark);--text:#fff;--text2:rgba(255,255,255,.8);--text3:#9A9B9D;--orange-ink:var(--orange);--border:rgba(255,255,255,.2);--border2:rgba(255,255,255,.28);padding-top:36px;padding-bottom:44px}
.bt-hero .bt-badge{background:rgba(253,105,7,.14);border-color:rgba(253,105,7,.55)}
.bt-hero .bt-by a{color:var(--peach,#FF8A3D)}
.bt-crumbs{display:flex;flex-wrap:wrap;gap:6px;font-size:13px;color:var(--text2);margin:0 0 20px}
.bt-crumbs{align-items:center}
.bt-crumbs a,.bt-more-head a{display:inline-flex;align-items:center;min-height:24px}
.bt-crumbs a{color:var(--text2);text-decoration:underline;text-underline-offset:2px}
.bt-crumbs a:hover{color:var(--orange-ink)}
.bt-badge{display:inline-block;background:var(--orange-light);border:1px solid var(--orange-border);color:var(--orange-ink);font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;padding:5px 14px;border-radius:var(--r-pill);text-decoration:none;margin-bottom:20px}
.bt-h1{font-family:var(--font-display);font-size:var(--fs-h1-article);line-height:1.15;letter-spacing:var(--h-track);font-weight:var(--h-weight);margin:0 0 20px;max-width:960px;color:var(--text);text-wrap:balance}
.bt-intro{font-size:var(--fs-lead);line-height:1.65;color:var(--text2);max-width:860px;margin:0 0 26px;border-left:3px solid var(--orange-ink);padding-left:18px}
.bt-by{display:flex;gap:14px;align-items:center;margin-bottom:32px;color:var(--text2)}
.bt-by img,.bt-by .bt-ph{width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:center 15%;flex:0 0 46px;background:var(--bg4);border:2px solid #fff;box-shadow:0 0 0 1px var(--border)}
.bt-by b{color:var(--text);font-size:15px}
.bt-by span{display:block;font-size:13px;color:var(--text2);line-height:1.5}
.bt-by a{color:var(--orange-ink)}
/* with a cover image the header is two columns (text left, cover right), so it takes about half the height of a stacked header */
.bt-hero-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:56px;align-items:center}
.bt-hero-grid .bt-h1{max-width:none}
.bt-hero-grid .bt-intro{margin-bottom:24px}
.bt-hero-grid .bt-by{margin-bottom:0}
.bt-heroimg{margin:0;display:block}
.bt-heroimg img{display:block;width:100%;height:auto;border-radius:var(--r-card);border:1px solid var(--border);background:#fff}

/* layout */
.bt-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:56px;padding-top:48px;padding-bottom:var(--sec-y);align-items:start}
.bt-aside{position:sticky;top:90px;max-height:calc(100vh - 110px);overflow:auto}
.bt-toc-h{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--text2);margin:0 0 12px}
.bt-toc ul{list-style:none;margin:0;padding:0;border-left:1px solid var(--border2)}
.bt-toc a{display:block;padding:6px 0 6px 12px;margin-left:-1px;border-left:2px solid transparent;font-size:13px;line-height:1.4;color:var(--text2);text-decoration:none}
.bt-toc a:hover{color:var(--text)}
.bt-toc a.on{color:var(--text);font-weight:600;border-left-color:var(--orange-ink)}
.bt-sidecta{margin-top:22px;background:var(--bt-answer);border:1px solid var(--orange-border);border-radius:var(--r-card);padding:16px}
.bt-sidecta b{display:block;font-family:var(--font-display);font-size:15px;line-height:1.3;margin-bottom:6px}
.bt-sidecta p{font-size:13px;color:var(--text2);margin:0 0 12px;line-height:1.5}
/* jumping from "On this page" lands the heading below the sticky header, not under it */
.bt [id]{scroll-margin-top:88px}
/* phone and tablet: the sidebar is hidden, so its "On this page" list and call-to-action card appear above the article instead */
.bt-mside{display:none}
.bt-mtoc{background:#fff;border:1px solid var(--border2);border-radius:var(--r-card)}
.bt-mtoc summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:14px 16px;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--text2)}
.bt-mtoc summary::-webkit-details-marker{display:none}
.bt-mtoc summary span{margin-left:auto;font-weight:500;letter-spacing:.04em;color:var(--text3)}
.bt-mtoc summary::after{content:'';flex:none;width:7px;height:7px;margin-top:-3px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .18s}
.bt-mtoc[open] summary::after{transform:rotate(-135deg);margin-top:3px}
.bt-mtoc .bt-toc{padding:0 16px 14px}
.bt-mtoc .bt-toc-h{display:none}
.bt-mtoc .bt-toc a{font-size:14px;padding:8px 0 8px 12px}
.bt-mside .bt-sidecta{margin-top:14px}
.bt-btn{display:inline-flex;align-items:center;justify-content:center;padding:12px 20px;border-radius:var(--r-btn);font-weight:600;font-size:15px;text-decoration:none;text-align:center;border:1px solid transparent;transition:background .15s,transform .15s}
.bt-btn:hover{transform:translateY(-1px)}
.bt-btn-primary{background:var(--orange);color:var(--on-orange)}
.bt-btn-primary:hover{background:var(--orange2)}
.bt-btn-light{background:#fff;color:var(--text)}
.bt-sidecta .bt-btn{width:100%}
.bt-main{max-width:780px;min-width:0}

/* key takeaways */
.bt-take{border:1px solid var(--border);border-radius:var(--r-card);padding:24px 26px;margin-bottom:8px;background:#fff}
.bt-take h2{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink);margin:0 0 16px}
.bt-take ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.bt-take li{display:flex;gap:14px;font-size:16px;line-height:1.6}
.bt-take li i{font-style:normal;font-family:var(--font-mono);font-weight:700;font-size:13px;color:var(--orange-ink);padding-top:2px}

/* article body */
.bt-body h2{font-family:var(--font-display);font-size:var(--fs-h2-article);line-height:1.2;letter-spacing:var(--h-track);font-weight:var(--h-weight);margin:52px 0 18px;color:var(--text)}
.bt-body h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.015em;font-weight:700;margin:32px 0 12px}
.bt-body p{font-size:16px;line-height:1.75;margin:0 0 18px;color:#262626}
.bt-body p,.bt-body li,.bt-html ol li{max-width:68ch}
.bt-body p a,.bt-body li a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:2px}
.bt-body [style*="bg-dark"]{--orange-ink:var(--orange)}
.bt-body [style*="background:var(--orange);"] *,.bt-body [style*="background: var(--orange);"] *{color:var(--on-orange)!important}
.bt-body ul{margin:0 0 20px;padding-left:22px}
.bt-body ol{margin:0 0 20px;padding-left:24px}
/* "Check one order now" (OrderCheck.jsx): four numbers and the result */
.bt-check{margin:8px 0 24px;padding:22px 24px;border:1px solid var(--border);border-radius:var(--r-card);background:var(--bg3)}
.bt-check-h{display:block;margin-bottom:14px;font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.01em}
.bt-check-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px}
.bt-check-grid label{display:block;font-size:14px;font-weight:600;color:var(--text)}
.bt-check-grid input{display:block;width:100%;margin-top:8px;padding:11px 12px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;font:inherit;font-size:16px;font-weight:400;color:var(--text)}
.bt-check-out{margin-top:18px;padding-top:16px;border-top:1px solid var(--border)}
.bt-check-out strong{display:block;font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.01em;color:var(--danger-ink)}
.bt-check-out.ok strong{color:var(--ok)}
.bt-check-out p{margin:6px 0 0;font-size:15px;line-height:1.6;color:var(--text2)}
@media(max-width:560px){.bt-check-grid{grid-template-columns:1fr}}
/* cost check (CostCheck.jsx) and the shift timeline (block 'timeline') */
.bt-check-out.cost strong{color:var(--orange-ink)}
.bt-check-grid label:last-child:nth-child(odd){grid-column:1 / -1}
.bt-timeline{list-style:none;margin:6px 0 24px;padding:0;border-left:3px solid var(--border);display:grid;gap:4px}
.bt-timeline li{display:flex;gap:16px;padding:14px 16px 14px 18px;border-radius:0 var(--r-card) var(--r-card) 0}
.bt-timeline li.hot{background:var(--orange-light)}
.bt-timeline time{flex:none;width:76px;font-family:var(--font-mono,monospace);font-size:var(--fs-small);font-weight:700;color:var(--orange-ink)}
.bt-timeline b{display:block;font-size:var(--fs-body)}
.bt-timeline p{margin:4px 0 0;font-size:var(--fs-card);line-height:1.55;color:var(--text2);max-width:none}
@media(max-width:560px){.bt-timeline li{flex-direction:column;gap:4px}.bt-timeline time{width:auto}}
/* day breakdown bars (block 'bars') and the 6-question check (PlanCheck.jsx) */
.bt-bars{margin:6px 0 22px;padding:20px 22px;border-radius:var(--r-card);background:var(--bg3);display:grid;gap:16px}
.bt-bars p{display:flex;justify-content:space-between;gap:16px;margin:0 0 6px;max-width:none;font-size:14px;line-height:1.4}
.bt-bars p b{flex:none;font-weight:700}
.bt-bars u{display:block;height:12px;border-radius:3px;background:transparent;text-decoration:none}
.bt-bars u i{display:block;height:100%;border-radius:3px;background:var(--bg-dark)}
.bt-bars u i.grey{background:var(--text2)}
.bt-bars u i.orange{background:var(--orange)}
.bt-pcheck{margin:8px 0 8px;padding:22px 24px;border:1px solid var(--border);border-radius:var(--r-card);background:var(--bg3)}
.bt-pcheck-list{display:grid;gap:10px;margin-bottom:6px}
.bt-pcheck-list label{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-btn);background:#fff;font-size:15px;cursor:pointer}
.bt-pcheck-list label.on{border-color:var(--orange);background:var(--orange-light)}
.bt-pcheck-list input{flex:none;width:18px;height:18px;accent-color:var(--orange)}
.bt-pcheck-out{margin-top:14px}
.bt-pcheck-out strong{display:block;font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.01em;color:var(--orange-ink)}
.bt-pcheck-out p{margin:6px 0 0;font-size:15px;line-height:1.6;color:var(--text2)}
.bt-body li{font-size:16px;line-height:1.7;margin-bottom:8px;color:#262626}
.bt-answer{background:var(--bt-answer);border-radius:var(--r-card);padding:18px 22px;margin:0 0 22px;font-size:16px;line-height:1.7;font-weight:500;color:var(--text)}
.bt-body p.bt-strong{font-weight:700;color:var(--text)}

.bt-stat{display:grid;grid-template-columns:auto minmax(0,1fr);gap:22px;align-items:center;background:var(--bg2);border:1px solid var(--border);border-left:4px solid var(--orange);color:var(--text);border-radius:var(--r-card);padding:22px 28px;margin:6px 0 24px}
.bt-stat b{font-family:var(--font-display);font-size:var(--fs-stat);line-height:1;letter-spacing:-.03em;color:var(--orange-lg)}
.bt-stat p{margin:0 0 8px;color:var(--text);font-size:15px;line-height:1.55}
.bt-stat small{font-size:12px;color:var(--text2);display:block}

.bt-cards{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:6px 0 22px}
.bt-cards.c3{grid-template-columns:repeat(3,minmax(0,1fr))}
.bt-card{background:var(--bg2);border:1px solid transparent;border-radius:var(--r-card);padding:18px 20px}
.bt-card b{display:block;font-size:15px;margin-bottom:6px}
.bt-card p{margin:0;font-size:14px;line-height:1.6;color:var(--text2)}
.bt-card p strong{color:var(--text)}
.bt-card .bt-tag{display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:8px}
.bt-card.hot{background:var(--orange-light);border-color:var(--orange)}
.bt-body p.bt-em{font-style:italic;color:var(--text2)}
.bt-body p.bt-note{font-size:13px;color:var(--text2);margin:-8px 0 20px}
.bt-roll.c4{grid-template-columns:repeat(4,minmax(0,1fr))}

.bt-svgwrap{overflow-x:auto;margin:6px 0 26px}
.bt-svgwrap svg{margin:14px auto !important}
.bt-tablewrap{overflow-x:auto;border:1px solid var(--border);border-radius:var(--r-card);margin:6px 0 26px}
.bt-table{width:100%;border-collapse:collapse;min-width:560px}
.bt-table th{background:var(--bg3);color:var(--text);text-align:left;font-size:13px;font-weight:700;padding:13px 16px;border-bottom:2px solid var(--orange-ink)}
.bt-table td{padding:13px 16px;font-size:14px;line-height:1.5;color:var(--text2);border-top:1px solid var(--border);vertical-align:top}
.bt-table td:first-child{color:var(--text)}
.bt-table td strong{color:var(--text)}
.bt-table .bad{color:#A32619;font-weight:700}
.bt-pill{display:inline-block;padding:3px 10px;border-radius:var(--r-pill);font-size:12px;font-weight:700;line-height:1.4}
.bt-pill.yes{background:#E7F5EC;color:#166534}
.bt-pill.no{background:#FDE9E7;color:#A32619}
.bt-pill.weak{background:#FFF4DD;color:#8A5A00}

.bt-callout{border:1.5px solid var(--orange);border-radius:var(--r-card);background:var(--sand-soft);padding:20px 24px;margin:6px 0 24px}
.bt-callout b{display:block;font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:8px}
.bt-callout p{margin:0 0 10px;font-size:16px;font-weight:500;color:var(--text)}
.bt-callout small{font-size:12px;color:var(--text2)}
.bt-stat small a,.bt-callout small a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.bt-closing{margin-top:44px}

.bt-loop{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;background:var(--bg2);border-radius:var(--r-card);padding:14px;margin:6px 0 24px}
.bt-step{background:#fff;border:1px solid var(--border);border-radius:var(--r-card);padding:16px}
.bt-step i{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:var(--bg-dark);color:#fff;font-style:normal;font-size:12px;font-weight:700;margin-bottom:12px}
.bt-step.last i{background:var(--orange);color:var(--on-orange)}
.bt-step b{display:block;font-family:var(--font-display);font-size:16px;margin-bottom:6px}
.bt-step p{margin:0;font-size:13px;line-height:1.55;color:var(--text2)}

.bt-fig{margin:6px 0 26px}
.bt-fig img{display:block;width:100%;height:auto;border-radius:var(--r-card);border:1px solid var(--border)}
.bt-fig figcaption{font-size:13px;color:var(--text2);margin-top:10px}

.bt-tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:6px 0 24px}
.bt-tier{border:1px solid var(--border);border-radius:var(--r-card);padding:18px;background:#fff}
.bt-tier.hot{border:1.5px solid var(--orange);background:var(--sand-soft)}
.bt-tier span{display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text2);margin-bottom:8px}
.bt-tier.hot span{color:var(--orange-ink)}
.bt-tier b{display:block;font-family:var(--font-display);font-size:17px;margin-bottom:8px}
.bt-tier p{margin:0;font-size:14px;line-height:1.6;color:var(--text2)}

.bt-roll{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:6px 0 26px}
.bt-rstep{background:var(--bg2);border-top:3px solid var(--bg-dark);border-radius:4px 4px var(--r-card) var(--r-card);padding:16px 18px}
.bt-rstep:first-child{border-top-color:var(--orange)}
.bt-rstep.wide{grid-column:1/-1}
.bt-rstep span{display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:8px}
.bt-rstep b{display:block;font-family:var(--font-display);font-size:16px;margin-bottom:6px}
.bt-rstep p{margin:0;font-size:14px;line-height:1.6;color:var(--text2)}

.bt-cta{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:26px;align-items:center;background:var(--orange);color:var(--on-orange);border-radius:var(--r-card);padding:26px 28px;margin:10px 0 8px}
.bt-cta h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.25;letter-spacing:-.02em;color:var(--on-orange);margin:0 0 8px}
.bt-body .bt-cta p{margin:0;color:var(--on-orange);font-size:14px;line-height:1.6}
.bt-cta .bt-btns{display:flex;flex-direction:column;gap:10px}
.bt-cta .bt-btn{width:100%}
.bt-cta .bt-btn-primary{background:var(--bg-dark);color:#fff}
.bt-cta .bt-btn-primary:hover{background:#262626}

.bt-horizon{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:var(--r-card);overflow:hidden;margin:4px 0 22px}
.bt-horizon div{padding:14px 18px;font-size:13px;line-height:1.45}
.bt-horizon b{display:block;font-size:13px;margin-bottom:2px}
.bt-horizon div:nth-child(1){background:#E5E5E5;color:var(--text)}
.bt-horizon div:nth-child(2){background:#FFD9C2;color:var(--text)}
.bt-horizon div:nth-child(3){background:var(--orange);color:var(--on-orange)}

/* FAQ + author */
.bt-faq{margin-top:52px}
.bt-faq h2{margin-top:0}
.bt-faq article{border-top:1px solid var(--border);padding:22px 0 8px}
.bt-faq article:last-child{border-bottom:1px solid var(--border);margin-bottom:0}
.bt-faq h3{font-family:var(--font-body);font-size:16px;font-weight:700;letter-spacing:0;margin:0 0 10px}
.bt-faq p{font-size:16px;line-height:1.7;color:var(--text2)}
.bt-author{display:grid;grid-template-columns:72px minmax(0,1fr);gap:20px;background:var(--bg2);border-radius:var(--r-card);padding:26px;margin-top:40px}
.bt-author img{width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:center 15%}
.bt-author small{display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:6px}
.bt-author h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 4px}
.bt-author .bt-cred{font-size:13px;color:var(--text2);margin:0 0 10px}
.bt-author .bt-cred a{color:var(--orange-ink)}
.bt-author p.bt-bio{font-size:15px;line-height:1.7;color:var(--text2);margin:0}

/* posts rendered from the CMS HTML (database posts): the classes the editor already uses get the same look as the blocks above */
.bt-hero-flat{padding-bottom:44px}
.bt-ph{display:block;width:46px;height:46px;border-radius:50%;background:#262626}
.bt-author .bt-ph{width:72px;height:72px;background:#D2D2D2}
.bt-overview b{display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:8px}
.bt-soon{color:var(--text2);font-family:var(--font-mono);font-size:13px}
.bt-html > :first-child{margin-top:0}
.bt-html h4{font-family:var(--font-display);font-size:16px;font-weight:700;margin:24px 0 10px}
.bt-html ol{margin:0 0 20px;padding-left:22px}
.bt-html ol li{font-size:16px;line-height:1.7;margin-bottom:8px;color:#262626}
.bt-html a:not([class]){color:var(--orange-ink)}
.bt-html blockquote{margin:26px 0;padding:6px 0 6px 20px;border-left:3px solid var(--orange);color:var(--text2);font-style:italic}
.bt-html blockquote p{margin:0 0 10px;color:var(--text2)}
.bt-html hr{border:0;border-top:1px solid var(--border);margin:36px 0}
.bt-html img{display:block;max-width:100%;height:auto;border-radius:var(--r-card);margin:20px 0}
.bt-html .standfirst,.bt-html .lead{font-size:18px;line-height:1.65;font-weight:500;color:var(--text)}
.bt-html .direct-answer{background:var(--bt-answer);border-radius:var(--r-card);padding:18px 22px;margin:0 0 24px}
.bt-html .direct-answer h2{font-size:18px;line-height:1.3;letter-spacing:-.01em;margin:0 0 10px}
.bt-html .direct-answer p{font-weight:500;color:var(--text);margin:0 0 10px}
.bt-html .direct-answer > :last-child{margin-bottom:0}
.bt-html .stat-callout{background:var(--bg2);border:1px solid var(--border);border-left:4px solid var(--orange);border-radius:var(--r-card);padding:22px 28px;margin:8px 0 26px}
.bt-html .stat-callout:has(.stat-figure){display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:24px;align-items:center}
.bt-html .stat-callout p{color:var(--text);margin:0 0 8px;font-size:15px;line-height:1.55}
.bt-html .stat-callout .stat-figure{grid-row:1 / span 2;margin:0;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1;letter-spacing:var(--h-track);font-weight:600;color:var(--orange-lg)}
.bt-html .stat-callout .stat-source{color:var(--text2);font-size:13px;margin:0}
.bt-html .stat-callout a{color:var(--orange-ink)}
.bt-html aside.stat{border:1.5px solid var(--orange);border-radius:var(--r-card);background:var(--sand-soft);padding:20px 24px;margin:8px 0 24px}
.bt-html aside.stat p{margin:0 0 10px;font-weight:500;color:var(--text)}
.bt-html aside.stat p:last-child{margin:0;font-size:13px;font-weight:400;color:var(--text2)}
.bt-html .faq-item{border-top:1px solid var(--border);padding:20px 0 6px}
.bt-html .faq-item h3{font-family:var(--font-body);font-size:16px;font-weight:700;letter-spacing:0;margin:0 0 10px}
.bt-html .faq-item p{color:var(--text2)}
.bt-html .usecase-block{border-left:3px solid var(--orange);background:var(--bg2);border-radius:0 var(--r-card) var(--r-card) 0;padding:20px 24px;margin:36px 0}
.bt-html .usecase-block h2{margin:0 0 14px;font-size:22px}
.bt-html section.step,.bt-html section.criterion{background:var(--bg2);border-radius:var(--r-card);padding:18px 22px;margin:0 0 14px}
.bt-html section.step h3,.bt-html section.criterion h3{margin:0 0 10px;font-size:var(--fs-h3-sm)}
.bt-html section.step > :last-child,.bt-html section.criterion > :last-child{margin-bottom:0}
.bt-html .cta-block{background:var(--orange);border-radius:var(--r-card);padding:26px 30px;margin:32px 0}
.bt-html .cta-block p{color:rgba(0,0,0,.82);margin:0 0 10px;font-size:15px}
.bt-html .cta-block p:first-child{color:var(--on-orange);font-family:var(--font-display);font-size:20px;line-height:1.3}
.bt-html .cta-block p:first-child strong{color:var(--on-orange)}
.bt-html .cta-block a{display:inline-block;background:var(--bg-dark);color:#fff;text-decoration:none;font-weight:600;padding:11px 18px;border-radius:var(--r-btn);margin:2px 0 6px}
.bt-html .about-stratai{background:var(--bg2);border-radius:var(--r-card);padding:20px 24px;margin:36px 0 0}
.bt-html .about-stratai h2{font-size:18px;margin:0 0 10px}
.bt-html .about-stratai p{font-size:15px;color:var(--text2)}
.bt-html .field-data{border:1px solid var(--border);border-left:3px solid var(--orange);border-radius:0 var(--r-card) var(--r-card) 0;padding:14px 18px;margin:18px 0;background:var(--sand-soft)}
.bt-html .field-data p{margin:0 0 8px;font-size:15px}
.bt-html .field-data .field-label{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-ink)}
.bt-table tbody th{background:var(--bg2);color:var(--text);font-weight:700}
.bt-table th,.bt-table td{border-top:1px solid var(--border)}
.bt-table thead th{border-top:0}
.bt-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin-top:36px}
.bt-gallery figure{margin:0}
.bt-gallery img{display:block;width:100%;height:auto;border-radius:var(--r-card);border:1px solid var(--border)}
.bt-gallery figcaption{font-size:13px;color:var(--text2);margin-top:6px}

.bt-pages{border:1px solid var(--border);border-radius:var(--r-card);background:var(--orange-light);padding:18px 22px;margin:28px 0 0}
.bt-pages small{display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:8px}
.bt-pages p{margin:0 0 8px;font-size:15px;line-height:1.65;color:var(--text2)}
.bt-pages p:last-child{margin:0}
.bt-pages a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.bt-about{border:1px solid var(--border);border-radius:var(--r-card);background:#fff;padding:18px 22px;margin-top:16px}
.bt-about small{display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:8px}
.bt-about p{margin:0 0 8px;font-size:15px;line-height:1.65;color:var(--text2)}
.bt-about p:last-child{margin:0;font-size:14px}
.bt-about a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:2px}

/* keep reading */
.bt-more{background:var(--bg2);padding:64px 0}
.bt-more-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin-bottom:24px}
.bt-more-head h2{font-family:var(--font-display);font-size:28px;letter-spacing:-.025em;margin:0}
.bt-more-head a{color:var(--orange-ink);font-weight:600;font-size:14px}
.bt-more-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.bt-more-card{display:flex;flex-direction:column;background:var(--orange-light);border:1px solid var(--orange-border);border-radius:var(--r-card);padding:20px 22px;text-decoration:none;color:inherit;transition:border-color .15s,background .15s,transform .15s}
.bt-more-card:hover{border-color:var(--orange);background:#FFE9DC;transform:translateY(-2px)}
.bt-more-card span{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-ink);margin-bottom:10px}
.bt-more-card b{font-family:var(--font-display);font-size:18px;line-height:1.3;letter-spacing:-.02em;margin-bottom:12px}
.bt-more-card i{font-style:normal;margin-top:auto;font-size:14px;font-weight:700;color:var(--orange-ink)}

@media (max-width:1000px){
  .bt-hero-grid{grid-template-columns:1fr;gap:28px}
  .bt-svgwrap svg{min-width:720px}
  .bt-layout{grid-template-columns:1fr;gap:0}
  .bt-aside{display:none}
  .bt-mside{display:block;margin:0 0 26px}
  .bt-loop,.bt-tiers,.bt-roll,.bt-roll.c4,.bt-more-grid,.bt-cards.c3{grid-template-columns:1fr 1fr}
  .bt-rstep.wide{grid-column:1/-1}
}
@media (max-width:640px){
  .bt-wrap{padding:0 18px}
  .bt-cards,.bt-cards.c3,.bt-loop,.bt-tiers,.bt-roll,.bt-roll.c4,.bt-more-grid,.bt-horizon{grid-template-columns:1fr}
  .bt-stat{grid-template-columns:1fr;gap:10px;padding:20px}
  .bt-cta{grid-template-columns:1fr;padding:22px}
  .bt-author{grid-template-columns:1fr}
  .bt-take{padding:20px}
  .bt-heroimg img{border-radius:var(--r-card) var(--r-card) 0 0}
}
`
