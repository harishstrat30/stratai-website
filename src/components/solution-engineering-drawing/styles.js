import { INDUSTRY_CSS } from '../industry-page/styles'

// The Engineering Drawing AI page uses the same building blocks and the website's own colours as the industry pages (sp-, sv-, mk- and ip- classes);
// this adds what only this page has (ed- classes): the "what is" card, key takeaways, stat strips, quote cards, call-to-action bands, capability cards,
// numbered steps, the manual-vs-AI table head, benefit cards on black, sector cards, fit lists, the team card, proof cards, term cards and the closing band.
export const ED_CSS = INDUSTRY_CSS + `
/* shared */
.sp-dark .sp-eyebrow{color:var(--peach)}
.ed-afterband{padding-top:24px}

/* hero */
.ed-ticks{display:flex;flex-wrap:wrap;gap:8px 24px;margin:0 0 4px;padding:0;list-style:none;font-size:14px;color:rgba(255,255,255,.82)}
.ed-ticks li::before{content:'\\2713';margin-right:8px;font-weight:700;color:var(--orange)}
/* hero form, made like the home page's audit form (.hp-hf) */
.ed-hf{align-self:center;background:#fff;color:var(--text);padding:24px 26px 20px;border:1px solid var(--dark-line);border-radius:var(--r-card);box-shadow:0 24px 60px rgba(0,0,0,.45);--orange-ink:#B84400;--text3:#5D5E60}
.ed-hf h2{font-family:var(--font-display);font-size:20px;line-height:1.25;letter-spacing:-.02em;margin:0 0 6px;color:var(--text)}
.ed-hf-sub{margin:0 0 16px;font-size:14px;line-height:1.5;color:var(--text2)}
.ed-hf-sub b{color:var(--text)}
.ed-hf-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin-bottom:14px}
.ed-hf input:not(.ed-hf-trap){width:100%;padding:12px 14px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text);font:14px var(--font-body)}
.ed-hf input::placeholder{color:var(--text3)}
.ed-hf-trap{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.ed-hf-btn{width:100%;padding:13px 20px}
.ed-hf-err{margin:14px 0 0;padding:10px 12px;border-radius:var(--r-btn);background:rgba(220,38,38,.07);border:1px solid rgba(220,38,38,.25);color:var(--danger);font-size:13px}
.ed-hf-foot{display:flex;justify-content:space-between;align-items:center;gap:8px 16px;flex-wrap:wrap;margin:12px 0 0;font-size:13px;color:var(--text2)}
.ed-hf-foot a{color:var(--ok);font-weight:600;text-decoration:none}
.ed-hf-foot a:hover{text-decoration:underline;text-underline-offset:3px}
.ed-hf-done{padding:40px 26px;text-align:center}
.ed-hf-done h2 span{color:var(--orange-ink)}
.ed-hf-done p{margin:0 0 10px;font-size:15px;line-height:1.6;color:var(--text2)}
.ed-hf-done a{color:var(--audit-ink);font-weight:600}
.ed-vid{min-width:0}
.ed-video{display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:var(--r-card);background:var(--bg-dark);object-fit:cover}
.ed-vcap{margin:12px 0 0;font-size:14px;line-height:1.5;color:rgba(255,255,255,.72)}
.ed-byline{margin:0;font-size:14px;line-height:1.5;color:var(--text2)}
.ed-byline a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

/* what is / takeaways / numbers */
.ed-top{padding-top:28px;padding-bottom:var(--sec-y)}
.ed-what{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,.85fr);gap:48px;margin-top:20px;padding:32px 36px;background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card)}
.ed-what h2,.ed-take h2{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em;margin:0 0 12px}
.ed-what p{margin:0;font-size:16px;line-height:1.7;color:var(--text2)}
.ed-short h3{margin:2px 0 12px;font-size:15px;font-weight:700}
.ed-short ul{margin:0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;line-height:1.5;color:var(--text2)}
.ed-short b{color:var(--text)}
.ed-take{margin-top:16px;padding:28px 36px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-take ul{margin:0;padding:0 0 0 20px;display:grid;gap:10px;font-size:16px;line-height:1.6}
.ed-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:16px 0 0;padding:0;list-style:none}
.ed-stats li{padding:24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-stats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em}
.ed-stats li.partner b{font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em}
.ed-stats span{display:block;margin-top:8px;font-size:14px;line-height:1.5;color:var(--text2)}

/* problem */
.ed-ph{max-width:880px}
.ed-pstats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.ed-pstats li{padding:26px 24px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line)}
.ed-pstats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em;color:var(--orange-ink)}
.ed-pstats p{margin:12px 0 0;font-size:15px;line-height:1.6}
.ed-pstats em{display:block;margin-top:12px;font-size:12px;font-style:normal;line-height:1.4;color:var(--text2)}

/* quote cards (light on white or cream, dark on black) */
.ed-q{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 18px;margin-top:16px;padding:26px 30px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-q i{grid-row:1 / span 3;font-family:var(--font-display);font-style:normal;font-size:56px;line-height:.9;color:var(--orange)}
.ed-q blockquote{margin:0;font-family:var(--font-display);font-size:clamp(19px,1.8vw,22px);line-height:1.35;letter-spacing:-.01em;font-weight:600}
.ed-q figcaption{display:block;margin:8px 0 0;font-size:14px;line-height:1.5;color:var(--text2)}
.ed-q figcaption span{font-style:italic}
.ed-q p{margin:10px 0 0;font-size:15px;line-height:1.6}
.ed-q.dk{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.2);color:#fff}
.ed-q.dk blockquote{color:#fff}
.ed-q.dk figcaption{color:rgba(255,255,255,.72)}
.ed-q.dk p{color:rgba(255,255,255,.85)}

/* call-to-action bands */
.ed-bandsec{padding-top:40px;padding-bottom:40px}
.ed-band{display:flex;align-items:center;justify-content:space-between;gap:28px 40px;flex-wrap:wrap;padding:30px 34px;border-radius:var(--r-card);border:1px solid #FFD9C2;background:var(--orange-light)}
.ed-band > div:first-child{flex:1 1 440px;min-width:0}
.ed-band .sp-eyebrow{margin-bottom:10px}
.ed-band h2,.ed-band h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em;margin:0 0 8px;max-width:640px;text-wrap:balance}
.ed-band p{margin:0;font-size:16px;line-height:1.6;color:var(--text2);max-width:640px}
.ed-band .sp-btns{margin:0;flex:none}
.ed-band.dark{background:var(--bg-dark);border-color:var(--bg-dark);color:#fff}
.ed-band.dark .sp-eyebrow{color:var(--peach)}
.ed-band.dark p{color:rgba(255,255,255,.78)}
.ed-band.dark .sp-btn-line{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
.ed-band.dark .sp-btn-line:hover{background:#fff;color:#000}

/* what we build: five cards and the "not sure" card */
.ed-caps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.ed-cap{padding:26px 24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-cap small{display:block;margin-bottom:12px;font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--orange-ink)}
.ed-cap h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 10px}
.ed-cap p{margin:0;font-size:15px;line-height:1.65;color:var(--text2)}
.ed-cap p a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.ed-cap.dark{display:flex;flex-direction:column;justify-content:space-between;gap:24px;background:var(--bg-dark);border-color:var(--bg-dark);color:#fff}
.ed-cap.dark h3{color:#fff;font-size:var(--fs-h3)}
.ed-cap.dark p{color:rgba(255,255,255,.78)}
.ed-cap.dark a{color:var(--peach);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* how it works: five numbered steps */
.ed-steps5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.ed-steps5 li{padding:24px 20px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-steps5 .n{display:flex;align-items:center;justify-content:center;width:34px;height:34px;margin-bottom:16px;border-radius:50%;background:var(--orange);color:var(--on-orange);font-size:15px;font-weight:700}
.ed-steps5 h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 8px}
.ed-steps5 p{margin:0;font-size:14px;line-height:1.6;color:var(--text2)}

/* before and after */
.ed-story p{margin:0 0 12px;font-size:15px;line-height:1.6}
.ed-story p:last-child{margin-bottom:0}
.ed-story p b{font-weight:700}
.ed-cardsub{margin:0 0 6px;font-size:15px;line-height:1.55;color:var(--text2)}

/* table */
.ed-table .sp-table{margin-top:28px}
.ed-table th{background:var(--bg-dark);color:#fff;border-bottom:0;padding:16px}
.ed-table td:first-child{font-weight:700}

/* benefits on black */
.ed-bens{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.ed-bens li{padding:26px 24px;border:1px solid rgba(255,255,255,.2);border-radius:var(--r-card);background:rgba(255,255,255,.03)}
.ed-bens .ar{display:block;margin-bottom:14px;font-size:24px;line-height:1;color:var(--orange)}
.ed-bens h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 8px;color:#fff}
.ed-bens p{margin:0;font-size:15px;line-height:1.6;color:rgba(255,255,255,.76)}

/* who it is for, fit lists */
.ed-who{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.ed-wc{padding:22px 24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-wc h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 8px}
.ed-wc p{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}
.ed-wc a{display:inline-block;margin-top:10px;font-size:15px;font-weight:600;color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.ed-fith{margin:56px 0 0;font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em}
.ed-fit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:20px}
.ed-fit > div{padding:24px 28px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-fit > div.no{background:var(--cream)}
.ed-fit h3{margin:0 0 12px;font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em}
.ed-fit ul{margin:0;padding:0 0 0 20px;display:grid;gap:8px;font-size:15px;line-height:1.55}
.ed-fit p{margin:16px 0 0;font-size:14px;line-height:1.55;color:var(--text2)}

/* why StratAI */
.ed-why{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);gap:56px;align-items:start}
.ed-why-items{margin-top:28px;display:grid;gap:22px}
.ed-why-items h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 6px}
.ed-why-items p{margin:0;font-size:16px;line-height:1.65;color:var(--text2)}
.ed-why a,.ed-proof a,.ed-tl a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.ed-tcard{padding:28px 30px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-tphoto{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:var(--r-card);margin:0 0 20px;background:var(--bg3)}
.ed-tphoto+.ed-tnote{margin:-12px 0 18px;font-size:12px;line-height:1.4;color:var(--text3)}
.ed-faces{display:flex;margin:0 0 20px}
.ed-faces img{width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #fff;margin-right:-8px;background:var(--bg3)}
.ed-tcard blockquote{margin:0 0 12px;font-family:var(--font-display);font-size:clamp(19px,1.8vw,22px);line-height:1.4;letter-spacing:-.01em;font-weight:600}
.ed-tcard p{margin:0 0 12px;font-size:15px;line-height:1.6;color:var(--text2)}
.ed-tcard p:last-child{margin-bottom:0}

/* proof */
.ed-proofs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.ed-proofs li{padding:24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-proofs b{display:block;font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.03em}
.ed-proofs span{display:block;margin-top:10px;font-size:15px;line-height:1.55;color:var(--text2)}
.ed-proofs a{display:inline-block;margin-top:12px;font-size:15px;font-weight:600}
.ed-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px}
.ed-two > div{padding:28px 30px;border-radius:var(--r-card)}
.ed-two h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 12px}
.ed-two p{margin:0 0 14px;font-size:15px;line-height:1.6}
.ed-two ul{margin:0;padding:0 0 0 20px;display:grid;gap:6px;font-size:15px;line-height:1.55}
.ed-two .m{background:var(--cream);border:1px solid var(--line)}
.ed-two .m p{color:var(--text2)}
.ed-two .p{display:flex;flex-direction:column;justify-content:space-between;gap:18px;background:var(--bg-dark);color:#fff}
.ed-two .p h3{color:#fff}
.ed-two .p p{color:rgba(255,255,255,.8);margin:0}
.ed-two .p a{color:var(--peach);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* project steps, try it, glossary, guides */
.ed-tl{margin-top:28px}
.ed-try-form{min-width:0}
.ed-lines{margin:22px 0 0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;color:rgba(255,255,255,.88)}
.ed-lines a{color:var(--peach);text-decoration:underline;text-underline-offset:3px}
.ed-terms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:28px 0 0}
.ed-terms div{padding:20px 22px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.ed-terms dt{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 6px}
.ed-terms dd{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}
.ed-gr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:start}
.ed-gr h2{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;line-height:1.2;margin:0 0 18px}
.ed-gl{margin:0;padding:0;list-style:none;display:grid;gap:12px;font-size:16px;line-height:1.5}
.ed-gl a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.ed-rel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.ed-rel a{padding:16px 18px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff;color:var(--text);font-weight:600;text-decoration:none;transition:border-color .15s,color .15s}
.ed-rel a:hover{border-color:var(--orange);color:var(--orange-ink)}

/* closing band and sources */
.ed-final{padding:44px 0;background:var(--orange);color:var(--on-orange)}
.ed-final .in{display:flex;align-items:center;justify-content:space-between;gap:24px 40px;flex-wrap:wrap}
.ed-final h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:var(--h-track);margin:0 0 8px;max-width:720px;text-wrap:balance}
.ed-final p{margin:0;font-size:17px;line-height:1.55;max-width:640px}
.ed-final .sp-btn{background:var(--bg-dark);border-color:var(--bg-dark);color:#fff}
.ed-final .sp-btn:hover{background:var(--dark-line);border-color:var(--dark-line)}
.ed-src{padding-top:40px;padding-bottom:48px}
.ed-src h2{margin:0 0 8px;font-size:13px;font-weight:700;font-family:var(--font-body);letter-spacing:0;text-transform:none}
.ed-src p{margin:0;max-width:1100px;font-size:13px;line-height:1.7;color:var(--text2)}

@media (max-width:1180px){
  .ed-stats,.ed-pstats,.ed-bens,.ed-proofs{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ed-steps5{grid-template-columns:repeat(3,minmax(0,1fr))}
  .ed-caps,.ed-who,.ed-terms{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:960px){
  .ed-hf{align-self:auto}
  .ed-what,.ed-why,.ed-two,.ed-fit,.ed-gr{grid-template-columns:minmax(0,1fr);gap:28px}
  .ed-what{padding:26px 24px}
  .ed-take{padding:24px}
  .ed-band{padding:26px 24px}
}
@media (max-width:640px){
  .ed-hf-grid{grid-template-columns:1fr}
  .ed-hf{padding:20px 20px 18px}
  .ed-hf input:not(.ed-hf-trap){min-height:44px}
  .ed-hf-foot a{display:inline-block;padding:12px 0}
  .ed-stats,.ed-pstats,.ed-bens,.ed-proofs,.ed-caps,.ed-who,.ed-terms,.ed-rel,.ed-steps5{grid-template-columns:minmax(0,1fr)}
  .ed-q{padding:22px;grid-template-columns:minmax(0,1fr)}
  .ed-q i{display:none}
  .ed-band .sp-btns{width:100%}
  .ed-band .sp-btns .sp-btn{width:100%}
  .ed-final .sp-btn{width:100%}
  .ed-tcard{padding:22px}
}
`
