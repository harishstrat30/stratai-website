import { SAMPLE_CSS } from './sampleStyles'

// Styles for the home page. Everything is prefixed hp- so nothing leaks into other pages.
// Fonts and colours come from the site's CSS variables in globals.css.
export const HOME_CSS = `
.hp{--orange:#FD6907;--orange2:#E85F00;--orange-light:#FFF0E6;--bg-dark:#0D0D0D;--ink:#000000;--cream:#F5F5F5;--paper:#FEFEFE;--text:#000000;--border:#E4E4E4;--border2:#D2D2D2;--line:#E4E4E4;--bg3:#EEEEEE;--bg4:#E5E5E5;--peach:#FF8A3D;--card-dark:#161616;color:var(--text)}
.hp [id]{scroll-margin-top:90px}
.hp-wrap{max-width:1280px;margin:0 auto;padding:0 24px}
.hp-sec{padding:var(--sec-y) 0}
.hp-cream{background:var(--cream)}
.hp-white{background:var(--paper)}
.hp-dark{background:var(--bg-dark);color:#fff}
/* the page ends with its own audit form, so the site footer's "Your next move" band is hidden here */
body:has(.hp) .footer-cta{display:none}

.hp-eyebrow{display:block;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--orange-ink);margin:0 0 14px}
.hp-h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:var(--h-track);font-weight:var(--h-weight);margin:0 0 14px;max-width:1000px;text-wrap:balance}
.hp-lead{font-size:var(--fs-lead);line-height:1.65;color:var(--text2);max-width:700px;margin:0}
.hp-dark .hp-lead{color:rgba(255,255,255,.75)}
.hp-a{color:var(--orange-ink);font-weight:600;font-size:15px;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.hp-a:hover{text-decoration-thickness:2px}
.hp-more{margin-top:28px;display:flex;gap:28px;flex-wrap:wrap}
.hp-btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 24px;border:1px solid var(--orange);border-radius:var(--r-btn);background:var(--orange);color:var(--on-orange);font:600 var(--fs-card)/1.2 var(--font-body);text-align:center;text-decoration:none;cursor:pointer;transition:background .15s,transform .15s}
.hp-btn:hover{background:var(--orange2);transform:translateY(-1px)}
.hp-btn:disabled{opacity:.65;cursor:not-allowed;transform:none}
.hp-btn-line{background:transparent;color:var(--text);border-color:var(--text)}
.hp-btn-line:hover{background:var(--text);color:#fff}
.hp-btn-block{width:100%}
.hp input:focus-visible,.hp select:focus-visible,.hp textarea:focus-visible{outline:2px solid var(--orange);outline-offset:1px}

/* top strip (phones and tablets only; the site header has its own on wide screens) */
.hp-strip{display:none;background:var(--bg-dark);color:rgba(255,255,255,.8);font-size:13px}
.hp-strip .hp-wrap{display:flex;justify-content:space-between;gap:12px;padding-top:9px;padding-bottom:9px;flex-wrap:wrap}
.hp-strip a{color:#fff}

/* hero */
.hp-hero{padding-top:44px;padding-bottom:52px}
.hp-hero-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:start}
.hp-hero-main,.hp-hero-side{min-width:0}
.hp-h1{font-family:var(--font-display);font-size:var(--fs-h1-hero);line-height:1.05;letter-spacing:var(--h-track);font-weight:var(--h-weight);margin:0 0 18px;text-wrap:balance}
.hp-h1 em{font-style:normal;color:var(--orange)}
/* "in your P&L." never splits: the headline breaks as "AI that shows up / in your P&L." */
.hp-hero .hp-h1{text-wrap:wrap}
/* The hero headline is now the page title (59 characters). In the two-column layout it is sized by the column (44px at 1366 and wider, smaller as the column narrows) so it sets in two even lines instead of four. */
@media (min-width:961px){.hp-hero .hp-h1{font-size:min(44px,calc(3.74vw - 6.9px))}}
.hp-nw{white-space:nowrap}
.hp-hero .hp-eyebrow{display:flex;align-items:center;gap:10px}
.hp-hero .hp-eyebrow::before{content:"";flex:none;width:10px;height:10px;border-radius:50%;background:var(--orange);box-shadow:0 0 0 3px var(--dark-line)}
.hp-hero .hp-lead{font-size:16px;line-height:1.55;color:var(--on-dark-muted);max-width:580px}
.hp-hero .hp-lead b{font-weight:700;color:#fff}
.hp-chips{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0;padding:0;list-style:none}
.hp-chip{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border:1px solid var(--dark-line);border-radius:var(--r-pill);background:var(--dark-card);color:#fff;font-size:13px;font-weight:600;text-decoration:none;transition:border-color .15s}
.hp-chip svg{color:var(--orange);flex:none}
.hp-chip:hover{border-color:var(--orange)}
.hp-shiplabel{margin:24px 0 12px;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--on-dark-muted)}
.hp-ship{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:0;padding:0;list-style:none}
.hp-ship li{padding-left:12px;border-left:3px solid var(--orange)}
.hp-ship b{display:block;font-family:var(--font-display);font-size:clamp(22px,2.1vw,28px);line-height:1.1;letter-spacing:var(--h-track);color:#fff}
.hp-ship span{display:block;margin-top:5px;font-size:13px;line-height:1.4;color:var(--on-dark-muted)}
.hp-ship a{color:var(--orange-ink);font-weight:600;text-decoration:none}
.hp-ship a:hover{text-decoration:underline;text-underline-offset:3px}
.hp-proof{margin:20px 0 0;font-size:13px;line-height:1.6;color:var(--on-dark-muted)}
.hp-proof b{color:#fff;font-weight:600}
.hp-pbadge{display:inline-flex;align-items:center;gap:9px;margin-top:14px;padding:6px 14px;border:1px solid var(--dark-line);border-radius:var(--r-pill);background:var(--dark-card);color:#fff;font-size:13px;font-weight:600;text-decoration:none;transition:border-color .15s}
.hp-pbadge i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--orange)}
.hp-pbadge:hover{border-color:var(--orange)}
.hp-trust{margin:12px 0 0;font-size:13px;line-height:1.6;color:var(--on-dark-muted)}
.hp-trust b{color:#fff;font-weight:600}
.hp-done{font-size:15px;line-height:1.6}
.hp-f label,.hp-hurt legend{display:block;font-size:13px;font-weight:600;margin-bottom:6px;color:var(--text)}
.hp-f label span{font-weight:400;color:var(--text2)}
.hp-f input,.hp-f select,.hp-f textarea{width:100%;padding:12px 14px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text);font:var(--fs-body) var(--font-body)}
.hp-f textarea{resize:vertical;min-height:84px}
.hp-f input::placeholder,.hp-f textarea::placeholder{color:var(--text3)}
.hp-err{margin-top:14px;padding:10px 12px;border-radius:var(--r-btn);background:rgba(220,38,38,.07);border:1px solid rgba(220,38,38,.25);color:var(--danger);font-size:13px}

/* the hero sits on the website's own near-black with light text (white and --on-dark-muted only); the right-hand card is the dark
   calculator joined to the white audit form, with a hairline so it stands out from the black */
.hp-herodark{background:var(--bg-dark);color:#fff;position:relative;overflow:hidden;isolation:isolate}
/* the live site's moving-dots backdrop (HeroBackdrop.jsx) fills the section behind the content */
.hp-backdrop{position:absolute;inset:0;z-index:0;pointer-events:none}
.hp-backdrop canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.hp-backdrop-vignette{position:absolute;inset:0;background:radial-gradient(ellipse 80% 70% at 50% 50%,transparent 25%,rgba(0,0,0,.75) 100%)}
.hp-backdrop-glow{position:absolute;top:35%;left:50%;width:700px;height:700px;max-width:100%;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(253,105,7,.07) 0%,transparent 70%)}
.hp-herodark > .hp-strip,.hp-herodark > .hp-wrap{position:relative;z-index:1}
.hp-herodark .hp-strip{background:var(--dark-card)}

/* the hero card: calculator (dark) on top, audit form (white) joined underneath */
.hp-hc{border:1px solid var(--dark-line);border-radius:var(--r-card);overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.45)}
.hp-calc{background:var(--bg-dark);color:#fff;padding:20px 22px 16px}
.hp-calc-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:14px}
.hp-calc h2{font-family:var(--font-display);font-size:18px;line-height:1.2;letter-spacing:-.02em;margin:0;color:#fff}
.hp-live{flex:none;font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--orange-ink)}
.hp-sl{margin-bottom:14px}
.hp-sl-l{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:13px;color:var(--on-dark-muted);margin-bottom:9px}
.hp-sl-l output{font-weight:700;color:#fff}
.hp-sl input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:100%;height:4px;border-radius:var(--r-btn);outline:none;cursor:pointer;background:linear-gradient(to right,var(--orange) var(--fill),var(--dark-line) var(--fill))}
.hp-sl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--orange);border:0;box-shadow:0 0 0 4px var(--dark-line)}
.hp-sl input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--orange);border:0;box-shadow:0 0 0 4px var(--dark-line)}
.hp-calc-out{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0 10px}
.hp-calc-out div{border:1px solid var(--dark-line);border-radius:var(--r-card);padding:10px 14px}
.hp-calc-out .lose{background:rgba(255,107,94,.1);border-color:rgba(255,107,94,.4)}
.hp-calc-out .win{background:rgba(74,222,128,.08);border-color:rgba(74,222,128,.35)}
.hp-calc-out small{display:block;font-size:12px;color:var(--on-dark-muted);margin-bottom:3px}
.hp-calc-out strong{font-family:var(--font-display);font-size:28px;letter-spacing:-.02em;line-height:1.1}
.hp-calc-out .lose strong{color:var(--danger-on-dark)}
.hp-calc-out .win strong{color:var(--ok-on-dark)}
.hp-calc-note{margin:0;font-size:12px;line-height:1.5;color:var(--on-dark-muted)}
.hp-hf{background:#fff;color:var(--text);padding:18px 22px 16px}
.hp-hf h2{font-family:var(--font-display);font-size:17px;line-height:1.25;letter-spacing:-.02em;margin:0 0 5px;color:var(--text)}
.hp-hf-sub{margin:0 0 12px;font-size:13px;line-height:1.5;color:var(--text2)}
.hp-hf-sub b{color:var(--text)}
.hp-hf-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin-bottom:12px}
.hp-hf input:not(.hp-hf-trap){width:100%;padding:11px 13px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text);font:14px var(--font-body)}
.hp-hf input::placeholder{color:var(--text3)}
.hp-hf-trap{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.hp-hf .hp-btn{padding:12px 20px}
.hp-hf-foot{display:flex;justify-content:space-between;align-items:center;gap:8px 16px;flex-wrap:wrap;margin:10px 0 0;font-size:13px;color:var(--text2)}
.hp-hf-foot a{color:var(--ok);font-weight:600;text-decoration:none}
.hp-hf-foot a:hover{text-decoration:underline;text-underline-offset:3px}
.hp-hf-done{padding:40px 26px;text-align:center}
.hp-hf-done h2 span{color:var(--orange-ink)}
.hp-hf-done p{margin:0 0 10px;font-size:15px;line-height:1.6;color:var(--text2)}
.hp-hf-done a{color:var(--audit-ink);font-weight:600}

/* "StratAI at a glance" band, under the client logos, then stats + clients */
.hp-glance-sec{padding:56px 0}
.hp-glance{background:var(--bg-dark);color:#fff;border-radius:var(--r-card);padding:28px 34px 32px}
.hp-glance h2{font-family:var(--font-display);font-size:20px;letter-spacing:-.01em;margin:0 0 20px;color:#fff}
.hp-glance dl{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px}
.hp-glance dl > div{display:grid;grid-template-columns:128px minmax(0,1fr);gap:3px 20px;align-items:baseline;padding:13px 0;border-top:1px solid var(--dark-line)}
.hp-glance dl > div:nth-child(-n+2){border-top:0;padding-top:0}
.hp-glance dt{font-size:13px;color:var(--on-dark-muted);margin:0}
.hp-glance dd{margin:0;font-size:15px;font-weight:600;line-height:1.45;color:#fff}
.hp-glance dd a{color:var(--peach);text-decoration:underline;text-underline-offset:3px}
.hp-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;padding-top:44px;padding-bottom:44px}
.hp-stats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.05;letter-spacing:var(--h-track)}
.hp-stats span{display:block;margin-top:8px;font-size:15px;line-height:1.45;color:var(--text2);max-width:220px}
.hp-statbar{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.hp-clients-sec{padding:56px 0 64px}
.hp-clients-label{font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--text2);margin:0 0 22px}
.hp-marq{overflow:hidden;-webkit-mask-image:linear-gradient(to right,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(to right,transparent,#000 7%,#000 93%,transparent)}
.hp-track{display:flex;width:max-content;animation:hp-loop 92s linear infinite}
.hp-marq:hover .hp-track,.hp-marq:focus-within .hp-track{animation-play-state:paused}
.hp-set{display:flex;gap:14px;padding-right:14px}
@keyframes hp-loop{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.hp-client{flex:none;width:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:150px;padding:22px 18px 18px;background:#fff;border:1px solid var(--line);border-radius:var(--r-btn);text-align:center}
.hp-logo{display:flex;align-items:center;justify-content:center;width:100%;height:76px}
.hp-logo img{display:block;width:auto;max-width:100%;object-fit:contain;object-position:center}
.hp-client small{font-size:13px;line-height:1.4;color:var(--text2)}

/* different from typical consulting */
.hp-cmp{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:40px}
.hp-cmp > div{border:1px solid rgba(255,255,255,.14);border-radius:var(--r-card);padding:28px 30px}
.hp-cmp .us{border-color:var(--orange)}
.hp-cmp h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 18px;color:rgba(255,255,255,.7)}
.hp-cmp .us h3{color:#fff}
.hp-cmp ul{margin:0;padding:0;list-style:none;display:grid;gap:12px}
.hp-cmp li{position:relative;padding-left:20px;font-size:15px;color:rgba(255,255,255,.82)}
.hp-cmp li::before{content:'';position:absolute;left:3px;top:.62em;width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.5)}
.hp-cmp .us li::before{background:var(--orange)}

/* card grids */
.hp-grid{display:grid;gap:20px;margin-top:40px}
.hp-g5{grid-template-columns:repeat(5,minmax(0,1fr))}
.hp-g4{grid-template-columns:repeat(4,minmax(0,1fr))}
.hp-g3{grid-template-columns:repeat(3,minmax(0,1fr))}
/* industry names wrap to one or two lines; reserve two so the descriptions start at the same height in all five cards */
@media (min-width:1181px){.hp-ind .hp-cb h3{min-height:2.4em}}
.hp-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden;color:inherit;text-decoration:none;box-shadow:0 1px 2px rgba(0,0,0,.04);transition:border-color .15s,transform .15s,box-shadow .15s}
a.hp-card:hover,article.hp-card:hover{border-color:var(--orange);transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,0,0,.08)}
.hp-cb{display:flex;flex-direction:column;flex:1;padding:20px 22px 24px}
.hp-code{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em;color:var(--orange-ink);margin-bottom:8px}
.hp-cb h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em;margin:0 0 10px}
.hp-cb p{font-size:15px;line-height:1.55;color:var(--text2);margin:0}
.hp-cb p:not(:last-child){margin-bottom:18px}
.hp-cb .hp-a{margin-top:auto;padding-top:16px}
.hp-cb p + .hp-a{margin-top:auto;padding-top:14px;border-top:1px solid var(--line)}
.hp-step{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--orange-ink);margin-bottom:8px}
.hp-bannerbox{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;margin-top:28px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:20px 26px}
.hp-bannerbox p{margin:0;font-size:16px}
.hp-bannerbox div{display:flex;align-items:center;gap:22px;flex-wrap:wrap}

${SAMPLE_CSS}

/* claude zone */
.hp-two{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:56px;align-items:center}

/* case studies (dark) */
.hp-dark .hp-card{background:var(--card-dark);border-color:rgba(255,255,255,.1);color:#fff}
.hp-dark a.hp-card:hover{border-color:var(--orange);box-shadow:none}
.hp-dark .hp-sv{border-bottom-color:rgba(255,255,255,.1)}
.hp-dark .hp-cb h3{font-size:var(--fs-h3-sm);color:#fff}
.hp-cmeta{font-size:13px;color:rgba(255,255,255,.6);margin-bottom:10px}
.hp-result{margin-top:auto;padding-top:16px;font-family:var(--font-display);font-size:18px;line-height:1.3;letter-spacing:-.01em;font-weight:600;color:var(--peach)}
.hp-dark .hp-more .hp-a{color:var(--peach)}

/* cta band + reviews + team */
.hp-band{background:#FFE9DC;padding:44px 0}
.hp-band .hp-wrap{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}
.hp-band h2{font-family:var(--font-display);font-size:var(--fs-h2-article);letter-spacing:-.025em;line-height:1.2;margin:0 0 6px}
.hp-band p{margin:0;font-size:15px;color:var(--text)}
.hp-band .hp-btns{display:flex;gap:12px;flex-wrap:wrap}
.hp-rev{margin:0;padding:26px 26px 24px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);display:flex;flex-direction:column;gap:20px}
.hp-rev blockquote{margin:0;font-size:17px;line-height:1.55;color:var(--text)}
.hp-rev figcaption{margin-top:auto;min-height:3em;font-size:14px;line-height:1.5;color:var(--text2)}
.hp-rev figcaption b{color:var(--text)}
.hp-member{display:flex;gap:16px;align-items:stretch;padding:22px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card)}
.hp-photo{flex:none;width:64px;height:64px;border-radius:50%;overflow:hidden;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:700;color:var(--text2)}
.hp-photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 20%}
.hp-member > div:last-child{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
.hp-member .hp-a{margin-top:auto}
.hp-member h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.02em;margin:0 0 4px}
.hp-member p{margin:0 0 8px;font-size:14px;line-height:1.45;color:var(--text2)}

/* location */
.hp-loc{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:56px;align-items:start}
.hp-loc .hp-lead{font-size:16px;margin-bottom:18px}
.hp-addr{background:var(--bg-dark);border:1px solid var(--bg-dark);color:#fff;border-radius:var(--r-card);padding:24px}
.hp-addr h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 12px}
.hp-addr address{font-style:normal;font-size:15px;line-height:1.65;color:rgba(255,255,255,.82);margin-bottom:12px}
.hp-addr a{color:var(--peach);text-decoration:underline;text-underline-offset:3px;font-size:15px}
.hp-addr .row{display:grid;gap:4px;margin-bottom:16px}
.hp-addr .hp-maplink{display:inline-block;margin-top:12px}
.hp-map{position:relative;border:1px solid rgba(255,255,255,.14);border-radius:var(--r-btn);overflow:hidden;background:var(--bg3)}
.hp-map iframe{display:block;width:100%;height:230px;border:0}

/* knowledge hub */
.hp-kh img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;background:var(--bg3)}
.hp-kh .hp-cb{padding:16px 18px 20px}
.hp-kh small{display:block;font-size:13px;color:var(--text2);margin-bottom:6px}
.hp-kh h3{font-size:var(--fs-h3-sm);line-height:1.3;margin:0}

/* faq */
.hp-faq{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:56px;align-items:start}
.hp-faq-head{position:sticky;top:110px}
.hp-faq .hp-eyebrow,.hp-faq .hp-h2{text-align:left}
.hp-faq-i{padding:24px 0;border-top:1px solid var(--border2)}
.hp-faq-i:last-child{border-bottom:1px solid var(--border2)}
.hp-faq-i h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 8px}
.hp-faq-i p{margin:0;font-size:16px;line-height:1.65;color:var(--text2)}
.hp-faq-i a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

/* audit */
.hp-audit{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:56px;align-items:start}
.hp-audit h2.hp-h2{max-width:460px}
.hp-audit h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);margin:34px 0 12px;color:#fff}
.hp-audit ul{margin:0;padding:0 0 0 20px;display:grid;gap:10px;color:rgba(255,255,255,.82);font-size:15px;line-height:1.5}
.hp-rather{margin-top:30px;padding-top:24px;border-top:1px solid rgba(255,255,255,.14)}
.hp-rather p{margin:0 0 12px;font-size:14px;color:rgba(255,255,255,.65)}
.hp-rather a{display:block;margin-bottom:10px;color:#fff;font-weight:600;font-size:16px;text-decoration:underline;text-underline-offset:3px}
.hp-aform{background:#fff;color:var(--text);border-radius:var(--r-card);padding:28px}
.hp-aform-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 16px;margin-bottom:18px}
.hp-hurt{border:0;margin:0 0 18px;padding:0;display:flex;flex-wrap:wrap;gap:8px 22px}
.hp-hurt legend{width:100%;padding:0}
.hp-hurt label{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:var(--text);cursor:pointer}
.hp-hurt input,.hp-consent input{accent-color:var(--orange);width:16px;height:16px}
.hp-consent{display:flex;align-items:center;gap:8px;margin:16px 0 0;font-size:14px;color:var(--text2);cursor:pointer}
.hp-aform-foot{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:18px}
.hp-aform-foot span{font-size:13px;color:var(--text2)}
.hp-aform-foot .hp-btn{min-width:200px}
.hp-aform.hp-done{text-align:center;padding:56px 28px}
.hp-tick{font-size:34px;color:var(--ok);margin-bottom:8px}
.hp-aform.hp-done h3{font-family:var(--font-display);font-size:var(--fs-h3);margin:0 0 8px;color:var(--text)}
.hp-aform.hp-done p{margin:0;color:var(--text2)}

@media (max-width:1180px){
  .hp-g5{grid-template-columns:repeat(3,minmax(0,1fr))}
  .hp-g4{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1080px){
  .hp-strip{display:block}
}
@media (max-width:960px){
  .hp-sec{padding:68px 0}
  .hp-hero{padding-top:44px;padding-bottom:52px}
  .hp-hero-grid,.hp-two,.hp-loc,.hp-audit,.hp-cmp{grid-template-columns:1fr;gap:40px}
  .hp-cmp{gap:16px}
  .hp-glance-sec{padding:44px 0}
  .hp-glance dl{grid-template-columns:1fr}
  .hp-glance dl > div:nth-child(2){border-top:1px solid var(--dark-line);padding-top:13px}
  .hp-faq{grid-template-columns:1fr;gap:28px}
  .hp-faq-head{position:static}
  .hp-g3{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hp-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hp-aform-grid{grid-template-columns:1fr 1fr}
}
@media (max-width:640px){
  .hp-wrap{padding-left:18px;padding-right:18px}
  .hp-sec{padding:56px 0}
  .hp-g5,.hp-g4,.hp-g3{grid-template-columns:1fr}
  .hp-client{width:190px}
  .hp-track{animation-duration:45s}
  .hp-hf-grid,.hp-aform-grid,.hp-calc-out{grid-template-columns:1fr}
  .hp-ship{grid-template-columns:1fr;gap:18px}
  .hp-glance{padding:22px 20px}
  .hp-glance dl > div{grid-template-columns:1fr}
  .hp-stats{gap:28px 16px}
  .hp-calc{padding:22px 20px 18px}
  .hp-hf{padding:20px 20px 18px}
  /* finger-sized targets on phones */
  .hp-chip,.hp-pbadge{min-height:44px}
  .hp-hf input:not(.hp-hf-trap){min-height:44px}
  .hp-hf-foot a{display:inline-block;padding:12px 0}
  .hp-aform{padding:22px 18px}
  .hp-band .hp-btns .hp-btn,.hp-aform-foot .hp-btn{width:100%}
  .hp-strip .hp-wrap > span:last-child{display:none}
}
@media (prefers-reduced-motion:reduce){
  .hp-track{animation:none}
  .hp-marq{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
  .hp-set[aria-hidden]{display:none}
}
`
