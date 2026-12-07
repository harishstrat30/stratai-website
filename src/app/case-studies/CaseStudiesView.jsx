'use client'
import { useState } from 'react'
import Link from 'next/link'
import {
  GOALS, GOALS_BY_SLUG, FEATURED, FIXED_STATS, FIRST_RESULTS, HERO_COPY,
  WHAT_EVERY_ONE_SHOWS, SOLUTIONS, FAQS, WHATSAPP_HREF,
} from './content'
import { CS_CSS, mono, display, orangeLink, CaseCard, caseCover } from './shared'
import DiagnosticForm from './DiagnosticForm'
import QuoteSlider from './QuoteSlider'

function Hero({ stats }) {
  return (
    <section style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', background: 'var(--bg-dark)', color: '#fff', padding: '28px 0 var(--sec-y)' }}>
      <div className="cs-wrap">
        <nav aria-label="Breadcrumb" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.55)', marginBottom: '44px' }}>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Home</Link> › Case Studies
        </nav>
        <div className="cs-hero-grid">
          <div>
            <div style={{ ...mono, fontSize: '13px', fontWeight: 600, color: 'var(--orange2)', marginBottom: '18px' }}>Case studies · Measured in the P&amp;L</div>
            <h1 style={{ ...display, fontSize: 'var(--fs-h1)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1, margin: '0 0 22px' }}>AI Case Studies: Results From Real Manufacturing Projects</h1>
            <p style={{ fontSize: '18px', lineHeight: 1.6, color: 'rgba(255,255,255,0.75)', margin: 0 }}>{HERO_COPY}</p>
          </div>
          <div className="cs-stats">
            {stats.map(s => (
              <div key={s.label} style={{ padding: '22px 22px 20px', borderRadius: 'var(--r-card)', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)' }}>
                <div style={{ ...display, fontSize: '34px', fontWeight: 600, lineHeight: 1.1 }}>{s.value}</div>
                <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', marginTop: '6px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Filters({ goal, setGoal, counts }) {
  const chip = active => ({
    padding: '9px 18px', borderRadius: 'var(--r-pill)', fontSize: '14px', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
    border: `1px solid ${active ? 'var(--text)' : 'var(--border)'}`, background: active ? 'var(--text)' : 'var(--bg)', color: active ? '#fff' : 'var(--text)',
  })
  return (
    <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div className="cs-wrap" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', padding: '27px 24px' }}>
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text3)' }}>Filter by goal:</span>
        <button className="cs-chip" style={chip(goal === 'all')} onClick={() => setGoal('all')} aria-pressed={goal === 'all'}>All</button>
        {GOALS.map(g => (
          <button key={g.key} className="cs-chip" style={chip(goal === g.key)} onClick={() => setGoal(g.key)} aria-pressed={goal === g.key}>
            {g.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Featured() {
  return (
    <article className="cs-featured">
      <div className="cs-feat-media">
        <img src={caseCover(FEATURED)} alt="" decoding="async" width="1280" height="720" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover' }} />
        <div className="cs-feat-stats">
          {FEATURED.metrics.map((m, i) => (
            <div key={m.label} className="cs-feat-stat">
              <div style={{ ...display, fontSize: 'clamp(26px,2.5vw,34px)', fontWeight: 600, lineHeight: 1.05, color: i === 0 ? 'var(--orange2)' : '#fff' }}>{m.value}</div>
              <div style={{ fontSize: '13px', lineHeight: 1.4, color: 'rgba(255,255,255,0.68)', marginTop: '6px' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="cs-feat-body">
        <div style={{ ...mono, fontSize: '13px', fontWeight: 700, color: 'var(--orange-ink)', marginBottom: '16px' }}>{FEATURED.eyebrow}</div>
        <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 600, lineHeight: 1.15, margin: '0 0 18px', color: 'var(--text)' }}>{FEATURED.title}</h2>
        <p style={{ fontSize: '17px', lineHeight: 1.65, color: 'var(--text2)', margin: '0 0 20px' }}>
          <strong style={{ color: 'var(--text)' }}>Challenge:</strong> {FEATURED.challenge} <strong style={{ color: 'var(--text)' }}>What we built:</strong> {FEATURED.built}
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '22px' }}>
          {FEATURED.chips.map(c => <span key={c} style={{ padding: '6px 12px', borderRadius: 'var(--r-pill)', background: 'var(--bg4)', fontSize: '13px', fontWeight: 500, color: 'var(--text)' }}>{c}</span>)}
        </div>
        <Link href={FEATURED.href} style={orangeLink}>Read the full case study →</Link>
      </div>
    </article>
  )
}

// Slim call-to-action band under the grid (it used to be a short card inside the grid, which left a hole beside two tall cards).
function CtaBand() {
  return (
    <div className="cs-cta-band" style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px 40px', flexWrap: 'wrap', marginTop: '20px', padding: '26px 30px', borderRadius: 'var(--r-card)', background: 'var(--bg-dark)', color: '#fff' }}>
      <div style={{ maxWidth: '640px' }}>
        <div style={{ ...mono, fontSize: '12px', fontWeight: 700, color: 'var(--orange2)', marginBottom: '10px' }}>Your plant · Next case study</div>
        <h3 style={{ ...display, fontSize: 'var(--fs-h3)', fontWeight: 700, lineHeight: 1.2, margin: '0 0 8px' }}>Could your plant be our next result?</h3>
        <p style={{ fontSize: '15px', lineHeight: 1.65, color: 'rgba(255,255,255,0.72)', margin: 0 }}>A free 30-minute diagnostic shows which result is within reach and what it would take.</p>
      </div>
      <a href="#diagnostic" style={{ display: 'inline-flex', padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', background: 'var(--orange)', color: 'var(--on-orange)', fontWeight: 600, fontSize: 'var(--fs-card)', textDecoration: 'none', whiteSpace: 'nowrap' }}>Book a plant diagnostic</a>
    </div>
  )
}

export default function CaseStudiesView({ items, quotes }) {
  const [goal, setGoal] = useState('all')
  const industries = new Set([FEATURED.industry, ...items.map(i => i.industry).filter(Boolean)])
  const stats = [
    { value: String(items.length + 1), label: 'Case studies published' },
    { value: String(industries.size), label: 'Industries served' },
    FIRST_RESULTS,
    ...FIXED_STATS,
  ]
  const inGoal = slug => goal === 'all' || (GOALS_BY_SLUG[slug] || []).includes(goal)
  const counts = {}
  for (const g of GOALS) counts[g.key] = [FEATURED.slug, ...items.map(i => i.slug)].filter(s => (GOALS_BY_SLUG[s] || []).includes(g.key)).length
  const showFeatured = inGoal(FEATURED.slug)
  const shown = items.filter(i => inGoal(i.slug))
  const none = !showFeatured && shown.length === 0
  const cells = shown.map(item => <CaseCard key={item.id || item.slug} item={item} />)

  return (
    <div style={{ background: 'var(--bg)' }}>
      <style dangerouslySetInnerHTML={{ __html: CS_CSS }} />
      <Hero stats={stats} />
      <Filters goal={goal} setGoal={setGoal} counts={counts} />

      <section style={{ padding: 'var(--sec-y) 0 24px' }}>
        <div className="cs-wrap">
          {none ? (
            <div style={{ textAlign: 'center', padding: '56px 24px', border: '1px dashed var(--border2)', borderRadius: 'var(--r-card)' }}>
              <h2 style={{ ...display, fontSize: 'var(--fs-h3)', margin: '0 0 8px', color: 'var(--text)' }}>No published case study for this goal yet</h2>
              <p style={{ color: 'var(--text2)', margin: '0 0 18px' }}>Book a diagnostic and we will show you what is within reach.</p>
              <a href="#diagnostic" style={orangeLink}>Book a plant diagnostic →</a>
            </div>
          ) : (
            <>
              {showFeatured && <Featured />}
              <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 700, margin: showFeatured ? '56px 0 24px' : '0 0 24px', color: 'var(--text)' }}>{showFeatured ? 'More AI case studies' : 'AI case studies'}</h2>
              <div className="cs-grid cg cg-wide">
                {cells}
              </div>
              <CtaBand />
            </>
          )}
        </div>
      </section>

      <section style={{ background: 'var(--bg2)', padding: '96px 0', marginTop: '56px' }}>
        <div className="cs-wrap cs-two">
          <QuoteSlider quotes={quotes} />
          <div>
            <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 700, margin: '0 0 18px', color: 'var(--text)' }}>What every StratAI case study shows</h2>
            <div className="cs-four">
              {WHAT_EVERY_ONE_SHOWS.map(w => (
                <div key={w.title} style={{ padding: '18px 20px', border: '1px solid var(--orange-border)', borderRadius: 'var(--r-btn)', background: 'var(--orange-light)' }}>
                  <div style={{ ...mono, fontSize: '12px', fontWeight: 700, color: 'var(--orange-ink)', marginBottom: '6px' }}>{w.n}</div>
                  <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text)', marginBottom: '4px' }}>{w.title}</div>
                  <div style={{ fontSize: '14px', color: 'var(--text2)' }}>{w.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: 'var(--sec-y) 0' }}>
        <div className="cs-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
            <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 700, margin: 0, color: 'var(--text)' }}>Get results like these in your plant</h2>
            <Link href="/solutions/" style={orangeLink}>All AI solutions →</Link>
          </div>
          <div className="cs-solutions">
            {SOLUTIONS.map(s => (
              <Link key={s.name} href={s.href} className="cs-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)', textDecoration: 'none', color: 'inherit' }}>
                {s.image && <img src={s.image} alt="" loading="lazy" decoding="async" width="1000" height="563" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', borderBottom: '1px solid var(--border)' }} />}
                <div style={{ padding: '18px 20px 20px' }}>
                  <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text)', marginBottom: '6px', lineHeight: 1.3 }}>{s.name}</div>
                  <div style={{ fontSize: '14px', color: 'var(--text2)' }}>{s.outcome}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg2)', padding: 'var(--sec-y) 0' }}>
        <div className="cs-wrap">
          <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 700, margin: '0 0 24px', color: 'var(--text)' }}>Questions about our results</h2>
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {FAQS.map((f, i) => (
              <details key={f.q} className="cs-faq" open={i === 0} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)', padding: '18px 22px' }}>
                <summary style={{ fontWeight: 600, fontSize: '18px', color: 'var(--text)' }}>{f.q}</summary>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--text2)', margin: '12px 0 0' }}>
                  {f.a}{f.link && <> <Link href={f.link.href} style={{ color: 'var(--orange-ink)', textDecoration: 'underline' }}>{f.link.text}</Link>.</>}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="diagnostic" className="own-cta" style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', background: 'var(--bg-dark)', color: '#fff', padding: '80px 0' }}>
        <div className="cs-wrap cs-cta">
          <div>
            <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 700, lineHeight: 1.15, margin: '0 0 18px' }}>Want results like these?</h2>
            <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'rgba(255,255,255,0.72)', margin: '0 0 26px', maxWidth: '460px' }}>Book a free 30-minute plant diagnostic. We will show you which result is within reach for your plant, and what it would take.</p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', border: '1px solid rgba(255,255,255,0.28)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 'var(--fs-card)' }}>Chat on WhatsApp</a>
              <Link href="/engagement-model/" style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', border: '1px solid rgba(255,255,255,0.28)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 'var(--fs-card)' }}>See pricing</Link>
            </div>
          </div>
          <DiagnosticForm />
        </div>
      </section>
    </div>
  )
}
