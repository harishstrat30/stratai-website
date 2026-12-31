import { INDUSTRY_CSS } from '../industry-page/styles'

// The HR AI page (/services/hr-ai-for-manufacturing/) is built on the same template as the Engineering Drawing AI page (src/components/solution-engineering-drawing), so it uses the same
// building blocks and the website's own colours as the industry pages (sp-, sv-, mk- and ip- classes); this adds what only this template has (hr- classes): the "what is" card, key takeaways, stat strips, quote cards, call-to-action bands, capability cards,
// numbered steps, the manual-vs-AI table head, benefit cards on black, sector cards, fit lists, the team card, proof cards, term cards and the closing band.
export const HR_CSS = INDUSTRY_CSS + `
/* shared */
.sp-dark .sp-eyebrow{color:var(--peach)}
.hr-afterband{padding-top:24px}

/* hero */
.hr-ticks{display:flex;flex-wrap:wrap;gap:8px 24px;margin:0 0 4px;padding:0;list-style:none;font-size:14px;color:rgba(255,255,255,.82)}
.hr-ticks li::before{content:'\\2713';margin-right:8px;font-weight:700;color:var(--orange)}
/* hero form, made like the home page's audit form (.hp-hf) */
.hr-hf{align-self:center;background:#fff;color:var(--text);padding:24px 26px 20px;border:1px solid var(--dark-line);border-radius:var(--r-card);box-shadow:0 24px 60px rgba(0,0,0,.45);--orange-ink:#B84400;--text3:#5D5E60}
.hr-hf h2{font-family:var(--font-display);font-size:20px;line-height:1.25;letter-spacing:-.02em;margin:0 0 6px;color:var(--text)}
.hr-hf-sub{margin:0 0 16px;font-size:14px;line-height:1.5;color:var(--text2)}
.hr-hf-sub b{color:var(--text)}
.hr-hf-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin-bottom:14px}
.hr-hf input:not(.hr-hf-trap){width:100%;padding:12px 14px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text);font:14px var(--font-body)}
.hr-hf input::placeholder{color:var(--text3)}
.hr-hf-trap{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.hr-hf-btn{width:100%;padding:13px 20px}
.hr-hf-err{margin:14px 0 0;padding:10px 12px;border-radius:var(--r-btn);background:rgba(220,38,38,.07);border:1px solid rgba(220,38,38,.25);color:var(--danger);font-size:13px}
.hr-hf-foot{display:flex;justify-content:space-between;align-items:center;gap:8px 16px;flex-wrap:wrap;margin:12px 0 0;font-size:13px;color:var(--text2)}
.hr-hf-foot a{color:var(--ok);font-weight:600;text-decoration:none}
.hr-hf-foot a:hover{text-decoration:underline;text-underline-offset:3px}
.hr-hf-done{padding:40px 26px;text-align:center}
.hr-hf-done h2 span{color:var(--orange-ink)}
.hr-hf-done p{margin:0 0 10px;font-size:15px;line-height:1.6;color:var(--text2)}
.hr-hf-done a{color:var(--audit-ink);font-weight:600}
.hr-vid{min-width:0}
.hr-video{display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:var(--r-card);background:var(--bg-dark);object-fit:cover}
.hr-vcap{margin:12px 0 0;font-size:14px;line-height:1.5;color:rgba(255,255,255,.72)}
.hr-byline{margin:0;font-size:14px;line-height:1.5;color:var(--text2)}
.hr-byline a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}

/* what is / takeaways / numbers */
.hr-top{padding-top:28px;padding-bottom:var(--sec-y)}
.hr-what{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,.85fr);gap:48px;margin-top:20px;padding:32px 36px;background:var(--cream);border:1px solid var(--line);border-radius:var(--r-card)}
.hr-what h2,.hr-take h2{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em;margin:0 0 12px}
.hr-what p{margin:0;font-size:16px;line-height:1.7;color:var(--text2)}
.hr-short h3{margin:2px 0 12px;font-size:15px;font-weight:700}
.hr-short ul{margin:0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;line-height:1.5;color:var(--text2)}
.hr-short b{color:var(--text)}
.hr-take{margin-top:16px;padding:28px 36px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-take ul{margin:0;padding:0 0 0 20px;display:grid;gap:10px;font-size:16px;line-height:1.6}
.hr-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:16px 0 0;padding:0;list-style:none}
.hr-stats li{padding:24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-stats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em}
.hr-stats li.partner b{font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em}
.hr-stats span{display:block;margin-top:8px;font-size:14px;line-height:1.5;color:var(--text2)}

/* problem */
.hr-ph{max-width:880px}
.hr-pstats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.hr-pstats li{padding:26px 24px;border-radius:var(--r-card);background:#fff;border:1px solid var(--line)}
.hr-pstats b{display:block;font-family:var(--font-display);font-size:var(--fs-stat);line-height:1.1;letter-spacing:-.03em;color:var(--orange-ink)}
.hr-pstats p{margin:12px 0 0;font-size:15px;line-height:1.6}
.hr-pstats em{display:block;margin-top:12px;font-size:12px;font-style:normal;line-height:1.4;color:var(--text2)}

/* quote cards (light on white or cream, dark on black) */
.hr-q{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 18px;margin-top:16px;padding:26px 30px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-q i{grid-row:1 / span 3;font-family:var(--font-display);font-style:normal;font-size:56px;line-height:.9;color:var(--orange)}
.hr-q blockquote{margin:0;font-family:var(--font-display);font-size:clamp(19px,1.8vw,22px);line-height:1.35;letter-spacing:-.01em;font-weight:600}
.hr-q figcaption{display:block;margin:8px 0 0;font-size:14px;line-height:1.5;color:var(--text2)}
.hr-q figcaption span{font-style:italic}
.hr-q p{margin:10px 0 0;font-size:15px;line-height:1.6}
.hr-q.dk{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.2);color:#fff}
.hr-q.dk blockquote{color:#fff}
.hr-q.dk figcaption{color:rgba(255,255,255,.72)}
.hr-q.dk p{color:rgba(255,255,255,.85)}

/* call-to-action bands */
.hr-bandsec{padding-top:40px;padding-bottom:40px}
.hr-band{display:flex;align-items:center;justify-content:space-between;gap:28px 40px;flex-wrap:wrap;padding:30px 34px;border-radius:var(--r-card);border:1px solid #FFD9C2;background:var(--orange-light)}
.hr-band > div:first-child{flex:1 1 440px;min-width:0}
.hr-band .sp-eyebrow{margin-bottom:10px}
.hr-band h2,.hr-band h3{font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em;margin:0 0 8px;max-width:640px;text-wrap:balance}
.hr-band p{margin:0;font-size:16px;line-height:1.6;color:var(--text2);max-width:640px}
.hr-band .sp-btns{margin:0;flex:none}
.hr-band.dark{background:var(--bg-dark);border-color:var(--bg-dark);color:#fff}
.hr-band.dark .sp-eyebrow{color:var(--peach)}
.hr-band.dark p{color:rgba(255,255,255,.78)}
.hr-band.dark .sp-btn-line{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
.hr-band.dark .sp-btn-line:hover{background:#fff;color:#000}

/* what we build: five cards and the "not sure" card */
.hr-caps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.hr-cap{padding:26px 24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-cap small{display:block;margin-bottom:12px;font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--orange-ink)}
.hr-cap h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 10px}
.hr-cap p{margin:0;font-size:15px;line-height:1.65;color:var(--text2)}
.hr-cap p a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.hr-cap.dark{display:flex;flex-direction:column;justify-content:space-between;gap:24px;background:var(--bg-dark);border-color:var(--bg-dark);color:#fff}
.hr-cap.dark h3{color:#fff;font-size:var(--fs-h3)}
.hr-cap.dark p{color:rgba(255,255,255,.78)}
.hr-cap.dark a{color:var(--peach);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* how it works: five numbered steps */
.hr-steps5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.hr-steps5 li{padding:24px 20px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-steps5 .n{display:flex;align-items:center;justify-content:center;width:34px;height:34px;margin-bottom:16px;border-radius:50%;background:var(--orange);color:var(--on-orange);font-size:15px;font-weight:700}
.hr-steps5 h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 8px}
.hr-steps5 p{margin:0;font-size:14px;line-height:1.6;color:var(--text2)}

/* before and after */
.hr-story p{margin:0 0 12px;font-size:15px;line-height:1.6}
.hr-story p:last-child{margin-bottom:0}
.hr-story p b{font-weight:700}
.hr-cardsub{margin:0 0 6px;font-size:15px;line-height:1.55;color:var(--text2)}

/* table */
.hr-table .sp-table{margin-top:28px}
.hr-table th{background:var(--bg-dark);color:#fff;border-bottom:0;padding:16px}
.hr-table td:first-child{font-weight:700}

/* benefits on black */
.hr-bens{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.hr-bens li{padding:26px 24px;border:1px solid rgba(255,255,255,.2);border-radius:var(--r-card);background:rgba(255,255,255,.03)}
.hr-bens .ar{display:block;margin-bottom:14px;font-size:24px;line-height:1;color:var(--orange)}
.hr-bens h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 8px;color:#fff}
.hr-bens p{margin:0;font-size:15px;line-height:1.6;color:rgba(255,255,255,.76)}

/* who it is for, fit lists */
.hr-who{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.hr-wc{padding:22px 24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-wc h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);line-height:1.3;letter-spacing:-.01em;margin:0 0 8px}
.hr-wc p{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}
.hr-wc a{display:inline-block;margin-top:10px;font-size:15px;font-weight:600;color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.hr-fith{margin:56px 0 0;font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.02em}
.hr-fit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:20px}
.hr-fit > div{padding:24px 28px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-fit > div.no{background:var(--cream)}
.hr-fit h3{margin:0 0 12px;font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em}
.hr-fit ul{margin:0;padding:0 0 0 20px;display:grid;gap:8px;font-size:15px;line-height:1.55}
.hr-fit p{margin:16px 0 0;font-size:14px;line-height:1.55;color:var(--text2)}

/* why StratAI */
.hr-why{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);gap:56px;align-items:start}
.hr-why-items{margin-top:28px;display:grid;gap:22px}
.hr-why-items h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 6px}
.hr-why-items p{margin:0;font-size:16px;line-height:1.65;color:var(--text2)}
.hr-why a,.hr-proof a,.hr-tl a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.hr-tcard{padding:28px 30px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-tphoto{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:var(--r-card);margin:0 0 20px;background:var(--bg3)}
.hr-tphoto+.hr-tnote{margin:-12px 0 18px;font-size:12px;line-height:1.4;color:var(--text3)}
.hr-faces{display:flex;margin:0 0 20px}
.hr-faces img{width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #fff;margin-right:-8px;background:var(--bg3)}
.hr-tcard blockquote{margin:0 0 12px;font-family:var(--font-display);font-size:clamp(19px,1.8vw,22px);line-height:1.4;letter-spacing:-.01em;font-weight:600}
.hr-tcard p{margin:0 0 12px;font-size:15px;line-height:1.6;color:var(--text2)}
.hr-tcard p:last-child{margin-bottom:0}

/* proof */
.hr-proofs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:32px 0 0;padding:0;list-style:none}
.hr-proofs li{padding:24px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-proofs b{display:block;font-family:var(--font-display);font-size:var(--fs-h3);line-height:1.2;letter-spacing:-.03em}
.hr-proofs span{display:block;margin-top:10px;font-size:15px;line-height:1.55;color:var(--text2)}
.hr-proofs a{display:inline-block;margin-top:12px;font-size:15px;font-weight:600}
.hr-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px}
.hr-two > div{padding:28px 30px;border-radius:var(--r-card)}
.hr-two h3{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 12px}
.hr-two p{margin:0 0 14px;font-size:15px;line-height:1.6}
.hr-two ul{margin:0;padding:0 0 0 20px;display:grid;gap:6px;font-size:15px;line-height:1.55}
.hr-two .m{background:var(--cream);border:1px solid var(--line)}
.hr-two .m p{color:var(--text2)}
.hr-two .p{display:flex;flex-direction:column;justify-content:space-between;gap:18px;background:var(--bg-dark);color:#fff}
.hr-two .p h3{color:#fff}
.hr-two .p p{color:rgba(255,255,255,.8);margin:0}
.hr-two .p a{color:var(--peach);font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* project steps, try it, glossary, guides */
.hr-tl{margin-top:28px}
.hr-try-form{min-width:0}
.hr-lines{margin:22px 0 0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;color:rgba(255,255,255,.88)}
.hr-lines a{color:var(--peach);text-decoration:underline;text-underline-offset:3px}
.hr-terms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:28px 0 0}
.hr-terms div{padding:20px 22px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff}
.hr-terms dt{font-family:var(--font-display);font-size:var(--fs-h3-sm);letter-spacing:-.01em;margin:0 0 6px}
.hr-terms dd{margin:0;font-size:15px;line-height:1.6;color:var(--text2)}
.hr-gr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:start}
.hr-gr h2{font-family:var(--font-display);font-size:var(--fs-h3);letter-spacing:-.02em;line-height:1.2;margin:0 0 18px}
.hr-gl{margin:0;padding:0;list-style:none;display:grid;gap:12px;font-size:16px;line-height:1.5}
.hr-gl a{color:var(--orange-ink);text-decoration:underline;text-underline-offset:3px}
.hr-rel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.hr-rel a{padding:16px 18px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff;color:var(--text);font-weight:600;text-decoration:none;transition:border-color .15s,color .15s}
.hr-rel a:hover{border-color:var(--orange);color:var(--orange-ink)}

/* closing band and sources */
.hr-final{padding:44px 0;background:var(--orange);color:var(--on-orange)}
.hr-final .in{display:flex;align-items:center;justify-content:space-between;gap:24px 40px;flex-wrap:wrap}
.hr-final h2{font-family:var(--font-display);font-size:var(--fs-h2);line-height:1.15;letter-spacing:var(--h-track);margin:0 0 8px;max-width:720px;text-wrap:balance}
.hr-final p{margin:0;font-size:17px;line-height:1.55;max-width:640px}
.hr-final .sp-btn{background:var(--bg-dark);border-color:var(--bg-dark);color:#fff}
.hr-final .sp-btn:hover{background:var(--dark-line);border-color:var(--dark-line)}
.hr-src{padding-top:40px;padding-bottom:48px}
.hr-src h2{margin:0 0 8px;font-size:13px;font-weight:700;font-family:var(--font-body);letter-spacing:0;text-transform:none}
.hr-src p{margin:0;max-width:1100px;font-size:13px;line-height:1.7;color:var(--text2)}

@media (max-width:1180px){
  .hr-stats,.hr-pstats,.hr-bens,.hr-proofs{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hr-steps5{grid-template-columns:repeat(3,minmax(0,1fr))}
  .hr-caps,.hr-who,.hr-terms{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:960px){
  .hr-hf{align-self:auto}
  .hr-what,.hr-why,.hr-two,.hr-fit,.hr-gr{grid-template-columns:minmax(0,1fr);gap:28px}
  .hr-what{padding:26px 24px}
  .hr-take{padding:24px}
  .hr-band{padding:26px 24px}
}
@media (max-width:640px){
  .hr-hf-grid{grid-template-columns:1fr}
  .hr-hf{padding:20px 20px 18px}
  .hr-hf input:not(.hr-hf-trap){min-height:44px}
  .hr-hf-foot a{display:inline-block;padding:12px 0}
  .hr-stats,.hr-pstats,.hr-bens,.hr-proofs,.hr-caps,.hr-who,.hr-terms,.hr-rel,.hr-steps5{grid-template-columns:minmax(0,1fr)}
  .hr-q{padding:22px;grid-template-columns:minmax(0,1fr)}
  .hr-q i{display:none}
  .hr-band .sp-btns{width:100%}
  .hr-band .sp-btns .sp-btn{width:100%}
  .hr-final .sp-btn{width:100%}
  .hr-tcard{padding:22px}
}
`
