'use client'
import { polishText } from '@/lib/textFixes'
import { useEffect, useRef, useState } from 'react'
import YouTubeFacade from '@/components/ui/YouTubeFacade'
import { logoFor } from '@/app/case-studies/clientLogos'

const TYPE_LABEL = { video: '▶ VIDEO', audio: '♫ AUDIO', text: '" WRITTEN' }
const TYPE_COLOR = { video: 'var(--orange-ink)', audio: 'var(--info)', text: 'var(--text3)' }

// The page shows each kind of testimonial in its own row of equal cards: a video card is tall (a vertical video), a written
// card is short, so mixing them in one grid left a tall empty card next to every video. Order of the groups = order here.
const GROUPS = [
  { type: 'video', heading: 'Video testimonials' },
  { type: 'audio', heading: 'Audio testimonials' },
  { type: 'text',  heading: 'Written testimonials' },
]

// Three columns on a desktop, two on a tablet, one on a phone; the gap is the same everywhere.
const GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,320px),1fr))', gap: '24px' }

function StarRating({ rating = 5 }) {
  return (
    <div style={{ color: 'var(--orange-ink)', fontSize: '13px', letterSpacing: '1px' }} aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(rating)}{'☆'.repeat(Math.max(0, 5 - rating))}
    </div>
  )
}

function PersonFooter({ t }) {
  const initials = (t.client_name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const logo = logoFor(t.company)   // the client's logo (see case-studies/clientLogos.js) stands in when there is no photo of the person
  return (
    <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
      {t.avatar_public_url ? (
        <img src={t.avatar_public_url} alt="" width={40} height={40} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
      ) : logo ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, minWidth: 48, height: 48, padding: '0 10px', background: '#fff', border: '1px solid var(--border2)', borderRadius: 'var(--r-btn)' }}>
          <img src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} loading="lazy" decoding="async" style={{ width: 'auto', height: 'auto', maxWidth: 92, maxHeight: 32, objectFit: 'contain', display: 'block' }} />
        </div>
      ) : (
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--text3)', flexShrink: 0 }}>
          {initials}
        </div>
      )}
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>{t.client_name}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', letterSpacing: '0.04em' }}>
          {[t.role, t.company].filter(Boolean).join(' · ').toUpperCase()}
        </div>
      </div>
    </div>
  )
}

function TestimonialCard({ t }) {
  const [showTranscript, setShowTranscript] = useState(false)
  const written = t.type === 'text'

  return (
    <div style={{
      padding: '24px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 'var(--r-card)',
      display: 'flex', flexDirection: 'column', gap: '16px', height: '100%',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: TYPE_COLOR[t.type] }}>
          {TYPE_LABEL[t.type] || t.type}
        </span>
        <StarRating rating={t.rating || 5} />
      </div>

      {t.type === 'video' && t.video_url && (
        <YouTubeFacade url={t.video_url} title={`${t.client_name} testimonial`} shortsWidth={300} />
      )}

      {t.type === 'audio' && t.audio_public_url && (
        <div>
          {/* eslint-disable-next-line jsx-a11y/media-has-caption -- transcript is provided as text below, per accessibility rules */}
          <audio controls preload="none" style={{ width: '100%' }} src={t.audio_public_url} />
          {t.transcript && (
            <div style={{ marginTop: '10px' }}>
              <button
                onClick={() => setShowTranscript(v => !v)}
                aria-expanded={showTranscript}
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--orange-ink)', letterSpacing: '0.05em' }}
              >
                {showTranscript ? 'HIDE TRANSCRIPT −' : 'SHOW TRANSCRIPT +'}
              </button>
              {/* Kept in the DOM either way so screen readers and search engines always have it; only the visual reveal is toggled. */}
              <p style={{ marginTop: '10px', fontSize: '13px', lineHeight: 1.7, color: 'var(--text2)', display: showTranscript ? 'block' : 'none' }}>
                {polishText(t.transcript)}
              </p>
            </div>
          )}
        </div>
      )}

      {t.quote && (
        // a written card has nothing else in it, so its quote is set larger and takes the free height; the person stays at the bottom
        <p style={{ fontSize: written ? '18px' : '15px', lineHeight: written ? 1.6 : 1.75, color: 'var(--text)', fontStyle: 'italic', margin: 0, flex: written ? 1 : undefined }}>
          &ldquo;{polishText(t.quote)}&rdquo;
        </p>
      )}

      <PersonFooter t={t} />
    </div>
  )
}

// `featured` (the pinned video) and `testimonials` (the current page's items) are resolved server-side by the page:
// pagination and filtering mean "which video is featured" can't be derived from whatever page of results is in view.
// The pinned video is simply the first card of the video row.
export default function TestimonialsPageGrid({ testimonials = [], featured = null }) {
  const refs = useRef([])

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)' }
      })
    }, { threshold: 0.1 })
    refs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [testimonials, featured])

  const all = featured ? [featured, ...testimonials] : testimonials

  if (all.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em' }}>
        TESTIMONIALS COMING SOON
      </div>
    )
  }

  const groups = GROUPS
    .map(g => ({ ...g, items: all.filter(t => t.type === g.type) }))
    .filter(g => g.items.length > 0)
  // anything with a type this page does not know yet still shows, after the known groups
  const known = new Set(GROUPS.map(g => g.type))
  const other = all.filter(t => !known.has(t.type))
  if (other.length) groups.push({ type: 'other', heading: 'More testimonials', items: other })

  const showHeadings = groups.length > 1   // with one kind only (a filter is on) the filter bar already says which
  let n = 0

  return (
    <div className="tm-in" style={{ display: 'grid', gap: '48px' }}>   {/* .tm-in is defined in app/testimonials/page.js */}
      {groups.map(g => (
        <section key={g.type} aria-label={showHeadings ? undefined : g.heading} aria-labelledby={showHeadings ? `tm-${g.type}` : undefined}>
          {showHeadings && (
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: '2px solid var(--orange)', paddingBottom: '12px', marginBottom: '24px' }}>
              <h2 id={`tm-${g.type}`} style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2-article)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text)', margin: 0 }}>{g.heading}</h2>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--orange-ink)', fontWeight: 600 }}>{g.items.length}</span>
            </div>
          )}
          <div style={GRID}>
            {g.items.map(t => {
              const i = n++
              return (
                <div
                  key={t.id}
                  ref={el => refs.current[i] = el}
                  style={{ opacity: 0, transform: 'translateY(16px)', transition: `opacity 0.6s ease ${i * 0.06}s, transform 0.6s ease ${i * 0.06}s` }}
                >
                  <TestimonialCard t={t} />
                </div>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
