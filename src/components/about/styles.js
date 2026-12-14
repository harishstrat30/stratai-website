import { ENGAGE_CSS } from '../engagement-model/styles'

// The About page reuses the Services hub, marketing, e-commerce and How we work styles (sp-, sv-, mk-, ec- and hw- classes, the
// website's own colours); this adds what only this page has (ab- classes): the "at a glance" card, the beliefs card, the five
// prerequisites, the board-to-shop-floor steps, the numbers band, the team cards, clients and credentials, the address and map.
export const ABOUT_CSS = ENGAGE_CSS + `
.ab-glance{margin:0}
.ab-glance h2{font-family:var(--font-display);font-size:22px;line-height:1.2;letter-spacing:-.02em;margin:0 0 18px}
.ab-glance dl{display:grid;grid-template-columns:128px minmax(0,1fr);gap:0;margin:0;font-size:15px;line-height:1.45}
.ab-glance dt,.ab-glance dd{padding:11px 0;border-top:1px solid var(--line)}
.ab-glance dt:first-of-type,.ab-glance dd:first-of-type{border-top:0}
.ab-glance dt{color:var(--text2)}
.ab-glance dd{margin:0;font-weight:600}
.ab-glance dd a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

.ab-bel{background:var(--bg-dark);color:#fff;border-radius:var(--r-card);padding:30px}
.ab-bel h3{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;margin:0 0 20px;color:#fff}
.ab-bel p{margin:0 0 16px;padding-left:16px;border-left:2px solid rgba(255,255,255,.22);font-size:16px;line-height:1.6;color:rgba(255,255,255,.75)}
.ab-bel p:last-child{margin-bottom:0}
.ab-bel b{color:#fff;font-weight:700}

.ab-fhead{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;flex-wrap:wrap}
.ab-fhead > div{flex:1 1 560px}
.ab-fhead .sp-lead{flex:0 1 320px;font-size:16px;color:var(--text)}
.ab-fhead .sp-lead b{font-weight:700}
.ab-five{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin-top:34px}
.ab-fc{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:22px 20px}
.ab-fc i{display:block;font-style:normal;font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--orange-ink);margin-bottom:12px}
.ab-fc h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.25;letter-spacing:-.02em;margin:0 0 10px}
.ab-fc p{margin:0;font-size:14px;line-height:1.6;color:var(--text2)}
.ab-quote{margin:20px 0 0;padding:24px 30px;border-radius:var(--r-card);background:rgba(253,105,7,.07);font-family:var(--font-display);font-size:clamp(17px,1.7vw,21px);line-height:1.5;letter-spacing:-.01em}

.ab-lvgrid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;align-items:center}
.ab-lv{display:grid;gap:12px}
.ab-lvgrid .ab-bar{grid-template-columns:150px minmax(0,1fr)}
.ab-bar{display:grid;grid-template-columns:200px minmax(0,1fr);gap:24px;align-items:center;padding:20px 28px;border-radius:var(--r-card);color:#fff}
.ab-bar h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0;color:#fff}
.ab-bar p{margin:0;font-size:15px;line-height:1.5;color:rgba(255,255,255,.88)}
.ab-bar.b1{background:var(--bg-dark)}
.ab-bar.b2{background:#5D5E60}
.ab-bar.b3{background:var(--orange)}
.ab-bar.b3,.ab-bar.b3 h3{color:var(--on-orange)}
.ab-bar.b3 p{color:rgba(0,0,0,.82)}
.ab-lvlink{margin:24px 0 0}

.ab-nums{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-top:34px}
.ab-num{padding-top:20px;border-top:2px solid rgba(255,255,255,.2)}
.ab-num:first-child{border-top-color:var(--orange)}
.ab-num b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1;letter-spacing:var(--h-track);color:#fff}
.ab-num strong{display:block;margin-top:12px;font-size:16px;color:#fff}
.ab-num span{display:block;margin-top:4px;font-size:14px;color:rgba(255,255,255,.62)}
.ab-numtext{margin:36px 0 0;max-width:760px;font-size:16px;line-height:1.7;color:rgba(255,255,255,.82)}
.ab-numtext b{color:#fff}

.ab-team{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:34px}
.ab-tc{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:18px 18px 24px}
/* the photos are used exactly as supplied (full width, no tight crop, no zoom). The frames are all the same shape, 8:7, which is between
   the three photos' own shapes (1.25, 1.02 and 1.15 wide), so each is trimmed by well under a tenth at the sides or the bottom at most
   and the cards line up. The top is never cut, so the heads stay in frame. */
.ab-ph{overflow:hidden;aspect-ratio:8/7;border-radius:var(--r-btn);background:#262626}
.ab-ph img{display:block;width:100%;height:100%;object-fit:cover;object-position:center top}
.ab-tc h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em;margin:20px 0 6px}
.ab-tc .role{margin:0 0 14px;font-family:var(--font-mono);font-size:12px;line-height:1.55;letter-spacing:.05em;text-transform:uppercase;color:var(--text2)}
.ab-tc .bio{margin:0 0 18px;font-size:16px;line-height:1.6}
.ab-tc .mk-chips{margin:auto 0 18px}
.ab-tc .lk{display:grid;justify-items:start;gap:8px;font-size:15px}
/* three cards in a row: reserve two lines for the role so the bios, chips and links start at the same height in every card */
@media (min-width:961px){.ab-tc .role{min-height:3.1em}}
.ab-tc .lk a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}

.ab-cc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:start}
.ab-cc .sp-lead{margin-bottom:24px}
.ab-cl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.ab-cl > div{display:flex;align-items:center;justify-content:space-between;gap:14px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:14px 14px 14px 18px}
.ab-cl > div:last-child:nth-child(odd){grid-column:1 / -1}
.ab-clt{min-width:0}
.ab-cl b{display:block;font-family:var(--font-display);font-size:16px;line-height:1.25;letter-spacing:-.01em;margin-bottom:3px}
.ab-clt span{display:block;font-size:13px;line-height:1.4;color:var(--text2)}
/* the client logo sits in a white tile on the right of the card; every logo is cropped to fit it (object-fit: contain keeps the whole mark) */
.ab-clg{flex:none;display:flex;align-items:center;justify-content:center;width:84px;height:54px;padding:6px 8px;background:#fff;border:1px solid var(--line);border-radius:var(--r-btn);overflow:hidden}
.ab-clg.wide{width:104px}
.ab-clg img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}
.ab-ind{margin:22px 0 0;font-size:15px}
.ab-ind a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.ab-cr{display:grid;gap:14px;margin-top:24px}
.ab-cr article{display:flex;gap:16px;align-items:center;padding:20px;background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card)}
.ab-cr i{flex:none;width:46px;height:46px;border-radius:var(--r-card);display:flex;align-items:center;justify-content:center;font-style:normal;font-family:var(--font-display);font-weight:700;font-size:20px;background:#fff;color:var(--orange-ink);border:1px solid var(--line)}
.ab-cr i.dk{background:var(--bg-dark);border-color:var(--bg-dark);color:var(--peach)}
.ab-cr h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 3px}
.ab-cr p{margin:0;font-size:15px;line-height:1.5;color:var(--text2)}
.ab-cr a{color:var(--orange-ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* clients and credentials sit on the site's black (the section is .sp-dark): the clients are dark cards with white text and peach links;
   the credentials column on the right keeps its light cards (cream, dark text, orange links) */
.sp-dark .ab-cl > div{background:var(--card-dark);border-color:rgba(255,255,255,.12)}
.sp-dark .ab-cl b{color:#fff}
.sp-dark .ab-clt span{color:rgba(255,255,255,.65)}
.sp-dark .ab-clg{background:#fff;border-color:#fff}
.sp-dark .ab-ind{color:rgba(255,255,255,.82)}
.sp-dark .ab-ind a{color:var(--peach)}
.sp-dark .ab-cr article{color:var(--text)}
.ab-wh{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:stretch}
.ab-wh .l{font-size:18px;line-height:1.6;margin:0 0 14px}
.ab-wh .l b{font-weight:700}
.ab-wh .p{margin:0 0 24px;font-size:16px;line-height:1.7;color:var(--text2)}
.ab-addr{background:#fff;border:1px solid var(--line);border-radius:var(--r-card);padding:22px 24px;font-size:15px;line-height:1.6}
.ab-addr b{display:block;font-family:var(--font-display);font-size:17px;margin-bottom:6px}
.ab-addr address{font-style:normal;margin:0 0 10px;color:var(--text2)}
.ab-addr a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.ab-map{position:relative;border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden;background:var(--bg3);min-height:380px}
/* soft grey map: Google's embed cannot be restyled, so the iframe is desaturated with a filter and our own brand-orange pin is drawn over
   Google's pin. The embed puts its pin's tip at the exact centre of the frame, so the overlay's tip sits at 50% / 50% (a little larger, so
   it fully covers the grey one) */
.ab-map iframe{display:block;width:100%;height:100%;min-height:380px;border:0}
.ab-pin{position:absolute;left:50%;top:calc(50% + 2px);width:31px;height:41px;transform:translate(-50%,-100%);pointer-events:none}

.ab-ex{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:28px}
.ab-ex a{display:flex;flex-direction:column;gap:6px;padding:20px;background:#fff;border:1px solid var(--line);border-radius:var(--r-card);color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.ab-ex a:hover{border-color:var(--orange);transform:translateY(-2px)}
.ab-ex small{font-family:var(--font-mono);font-size:12px;letter-spacing:.04em;color:var(--orange-ink)}
.ab-ex b{font-family:var(--font-display);font-size:17px;line-height:1.3;letter-spacing:-.01em}

@media (max-width:1180px){.ab-five{grid-template-columns:repeat(3,minmax(0,1fr))}.ab-ex{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:960px){.ab-cc,.ab-wh{grid-template-columns:1fr;gap:36px}.ab-team{grid-template-columns:1fr}.ab-tc{display:grid;grid-template-columns:240px minmax(0,1fr);column-gap:26px;align-content:start}.ab-ph{grid-row:1/span 6}.ab-tc h3{margin-top:0}.ab-tc .mk-chips{margin-top:4px}.ab-nums{grid-template-columns:repeat(2,minmax(0,1fr))}.ab-lvgrid{grid-template-columns:minmax(0,1fr);gap:28px}.ab-map,.ab-map iframe{min-height:320px}}
@media (max-width:640px){.ab-tc{display:flex}.ab-ph{grid-row:auto}.ab-tc h3{margin-top:20px}.ab-tc .mk-chips{margin-top:0}.ab-five,.ab-team,.ab-ex,.ab-cl{grid-template-columns:1fr}.ab-bar,.ab-lvgrid .ab-bar{grid-template-columns:1fr;gap:6px;padding:18px 20px}.ab-glance dl{grid-template-columns:104px minmax(0,1fr)}.ab-nums{gap:28px 16px}.ab-bel{padding:24px 20px}.ab-quote{padding:20px}}
`
