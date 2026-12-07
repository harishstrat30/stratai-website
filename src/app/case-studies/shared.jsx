import Link from 'next/link'
import { CARD_EYEBROW } from './content'
import { CASE_STRUCTURE, BASIS } from './structure'
import { cutAtWord } from '@/lib/text'
import { polishText } from '@/lib/textFixes'

export const CS_CSS = `
.cs-wrap{max-width:1280px;margin:0 auto;padding:0 24px}
.cs-hero-grid{display:grid;grid-template-columns:minmax(0,1.33fr) minmax(0,1fr);gap:87px;align-items:end}
.cs-stats{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cs-featured{display:grid;grid-template-columns:1.05fr 1fr;border:1px solid var(--border);border-radius:var(--r-card);overflow:hidden;background:var(--bg)}
.cs-feat-media{display:flex;flex-direction:column;background:var(--bg-dark)}
.cs-feat-stats{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;color:#fff;padding:22px 26px}
.cs-feat-stat+.cs-feat-stat{border-left:1px solid rgba(255,255,255,.14);padding-left:20px;margin-left:20px}
.cs-feat-body{display:flex;flex-direction:column;justify-content:center;padding:40px 44px}
.cs-card-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;min-height:96px;background:var(--bg-dark);color:#fff;padding:14px 18px 16px}
.cs-card-stat+.cs-card-stat{border-left:1px solid rgba(255,255,255,.14);padding-left:16px;margin-left:16px}
/* .cs-grid is also a .cg (globals.css), which sets its columns from the number of cards, so no row is left short */
.cs-two{display:grid;grid-template-columns:1fr 1.1fr;gap:56px;align-items:start}
.cs-four{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cs-solutions{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
.cs-cta{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start}
.cs-card{transition:border-color .15s,transform .15s}
.cs-card:hover{border-color:var(--orange);transform:translateY(-2px)}
.cs-basis{display:inline-block;align-self:flex-start;margin:0 0 16px;padding:3px 10px;border-radius:var(--r-pill);border:1px solid var(--border2);background:var(--bg3);font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--text2)}
.cs-basis.measured{background:var(--orange-light);border-color:var(--orange-border);color:var(--orange-ink)}
.cs-slides{display:grid}
.cs-slide{grid-area:1/1;opacity:0;visibility:hidden;transition:opacity .45s ease,visibility .45s}
.cs-slide.on{opacity:1;visibility:visible}
.cs-logo-tile{display:flex;align-items:center;justify-content:center;flex-shrink:0;min-width:64px;height:64px;padding:0 14px;background:#fff;border:1px solid var(--border2);border-radius:var(--r-card)}
.cs-arrow{width:40px;height:40px;border-radius:50%;border:1px solid var(--border2);background:var(--bg);color:var(--text);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:border-color .15s,color .15s}
.cs-arrow:hover{border-color:var(--orange);color:var(--orange-ink)}
.cs-dot{background:none;border:0;padding:9px 8px;cursor:pointer;display:flex}
.cs-dot span{display:block;width:8px;height:8px;border-radius:var(--r-pill);background:var(--border2);transition:width .25s,background .25s}
.cs-dot span.on{width:24px;background:var(--orange)}
@media (prefers-reduced-motion:reduce){.cs-slide,.cs-dot span{transition:none}}
.cs-chip{transition:background .15s,color .15s,border-color .15s}
.cs-chip:hover{border-color:var(--text)}
.cs-faq summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px}
.cs-faq summary::-webkit-details-marker{display:none}
.cs-faq summary::before{content:'▶';font-size:12px}
.cs-faq[open] summary::before{content:'▼'}
@media (max-width:980px){
  .cs-hero-grid,.cs-featured,.cs-two,.cs-cta{grid-template-columns:1fr}
  .cs-hero-grid{gap:32px}.cs-two,.cs-cta{gap:32px}
  .cs-solutions{grid-template-columns:repeat(2,1fr)}
}
@media (max-width:620px){
  .cs-feat-stats{grid-template-columns:1fr;gap:14px;padding:20px 22px}
  .cs-feat-stat{display:flex;align-items:baseline;gap:14px}
  .cs-feat-stat+.cs-feat-stat{border-left:0;padding-left:0;margin-left:0}
  .cs-feat-stat>div:first-child{flex:0 0 96px}
  .cs-feat-stat>div:last-child{margin-top:0!important}
  .cs-feat-body{padding:28px 22px 30px}
  .cs-four,.cs-stats{grid-template-columns:1fr}
  .cs-solutions{grid-template-columns:1fr}
}
`

export const mono = { fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', textTransform: 'uppercase' }
export const display = { fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }
export const orangeLink = { color: 'var(--orange-ink)', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }

export function firstSentence(t = '', max = 130) {
  const s = t.replace(/\s+/g, ' ').trim()
  const cut = s.split(/(?<=[.!?])\s/)[0] || s
  return cutAtWord(cut, max)
}

// Cover image: the one uploaded in the CMS if there is one, else the bundled flat cover in /public/case-covers.
export const caseCover = item => item.featured_image_public_url || `/case-covers/${item.slug}.webp`

export function CaseCard({ item }) {
  const struct = CASE_STRUCTURE[item.slug]
  const sentence = s => (s ? s.charAt(0) + s.slice(1).toLowerCase() : '')
  const basis = struct?.basis && BASIS[struct.basis]
  const eyebrow2 = CARD_EYEBROW[item.slug] || item.tags?.[1] || item.client
  // Two headline figures shown on a dark strip under the cover: written per case in structure.js (`strip`), else the first two CMS KPIs.
  const strip = struct?.strip || (!struct?.hideKpis && Array.isArray(item.kpis) ? item.kpis.slice(0, 2).map(k => ({ value: k.value, label: sentence(k.label) })) : [])
  return (
    <Link href={`/case-studies/${item.slug}/`} className="cs-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)', textDecoration: 'none', color: 'inherit' }}>
      <img src={caseCover(item)} alt="" loading="lazy" decoding="async" width="1280" height="720" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', borderBottom: strip.length ? 0 : '1px solid var(--border)' }} />
      {strip.length > 0 && (
        <div className="cs-card-stats">
          {strip.map((m, i) => (
            <div key={m.label} className="cs-card-stat">
              <div style={{ ...display, fontSize: 'clamp(20px,1.7vw,24px)', fontWeight: 600, lineHeight: 1.1, color: i === 0 ? 'var(--orange2)' : '#fff' }}>{m.value}</div>
              <div style={{ fontSize: '12px', lineHeight: 1.4, color: 'rgba(255,255,255,0.68)', marginTop: '5px' }}>{m.label}</div>
            </div>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '28px' }}>
      <div style={{ ...mono, fontSize: '12px', fontWeight: 600, color: 'var(--text3)', marginBottom: basis ? '12px' : '18px' }}>{item.industry} · {eyebrow2}</div>
      {basis && <span className={'cs-basis ' + struct.basis} title={struct.basisNote}>{basis.label}</span>}
      <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.01em', margin: '0 0 10px', color: 'var(--text)' }}>{polishText(item.title)}</h3>
      <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text2)', margin: '0 0 18px' }}>{firstSentence(item.challenge)}</p>
      <span style={{ ...orangeLink, marginTop: 'auto' }}>Read case study →</span>
      </div>
    </Link>
  )
}

