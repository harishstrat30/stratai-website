'use client'
import { useState } from 'react'
import Link from 'next/link'

// The tabbed module list on /claude-training/. Same card look as the other pages: rounded border, body-font tabs, orange dots for lists.
// Mono type is kept for small labels only.
const label = { fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--orange-ink)' }
const pill = { display: 'inline-block', fontSize: '13px', fontWeight: 600, borderRadius: 'var(--r-pill)', padding: '4px 12px', marginBottom: '16px' }

export default function TrainingSyllabus({ modules }) {
  const [active, setActive] = useState(0)
  const mod = modules[active]

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-card)', overflow: 'hidden', background: 'var(--bg)' }}>
      <div role="tablist" aria-label="Training modules" style={{ display: 'flex', overflowX: 'auto', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
        {modules.map((m, i) => {
          const isActive = i === active
          return (
            <button key={m.tab} role="tab" aria-selected={isActive} onClick={() => setActive(i)}
              style={{
                flexShrink: 0, padding: '15px 20px', fontFamily: 'inherit', fontSize: '14px',
                fontWeight: 600, cursor: 'pointer',
                background: isActive ? 'var(--bg)' : 'transparent', border: 'none',
                borderRight: i < modules.length - 1 ? '1px solid var(--border)' : 'none',
                borderBottom: isActive ? '2px solid var(--orange)' : '2px solid transparent',
                color: isActive ? 'var(--text)' : 'var(--text2)',
                transition: 'background 0.15s, color 0.15s', whiteSpace: 'nowrap',
              }}>
              {m.tab}
            </button>
          )
        })}
      </div>

      <div role="tabpanel" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.25fr) minmax(0,.75fr)' }} className="contrast-grid">
        <div style={{ padding: 'clamp(24px,4vw,36px)' }}>
          {mod.badge && <div style={{ ...pill, color: 'var(--orange-ink)', border: '1px solid var(--orange)' }}>{mod.badge}</div>}
          {mod.duration && !mod.badge && <div style={{ ...pill, color: 'var(--text2)', border: '1px solid var(--border)' }}>{mod.duration}</div>}
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text)', margin: '0 0 12px', lineHeight: 1.2 }}>
            {mod.title}
          </h3>
          <p style={{ fontSize: '15px', color: 'var(--text2)', lineHeight: 1.65, margin: '0 0 24px', maxWidth: '640px' }}>{mod.desc}</p>

          {mod.points[0]?.num ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
              {mod.points.map((p, i) => (
                <div key={i} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', padding: '16px 18px' }}>
                  <div style={{ ...label, marginBottom: '6px' }}>{p.num}</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginBottom: '4px', lineHeight: 1.4 }}>{p.title}</div>
                  {p.sub && <div style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: 1.5 }}>{p.sub}</div>}
                </div>
              ))}
            </div>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '12px' }}>
              {mod.points.map((p, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: 'var(--text2)', lineHeight: 1.55 }}>
                  <span aria-hidden="true" style={{ flexShrink: 0, width: '6px', height: '6px', borderRadius: '50%', background: 'var(--orange)', marginTop: '9px' }} />
                  <span>{p.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div style={{ padding: 'clamp(24px,4vw,36px)', background: 'var(--bg2)', borderLeft: '1px solid var(--border)' }} className="syl-outcome">
          <div style={{ ...label, marginBottom: '14px' }}>What your team leaves with</div>
          <p style={{ fontSize: '16px', color: 'var(--text)', lineHeight: 1.65, fontWeight: 500, margin: mod.cta ? '0 0 24px' : 0 }}>{mod.outcome}</p>
          {mod.cta && (
            <Link href="/contact/" style={{ display: 'inline-flex', padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', background: 'var(--orange)', border: '1px solid var(--orange)', fontSize: 'var(--fs-card)', fontWeight: 600, color: 'var(--on-orange)', textDecoration: 'none' }}>
              Tell us your industry →
            </Link>
          )}
        </div>
      </div>
      <style>{`@media (max-width:768px){.syl-outcome{border-left:0 !important;border-top:1px solid var(--border)}}`}</style>
    </div>
  )
}
