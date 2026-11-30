import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { withPostOverrides } from '@/components/blog/registry'
import { breadcrumbSchema } from '@/lib/schema'
import { CaseCard, CS_CSS } from '@/app/case-studies/shared'
import { attachCovers } from '@/app/case-studies/covers'
import { AUDIT_HREF, WHATSAPP_HREF } from '@/lib/nav'

// Small building blocks shared by the new menu pages (solutions, industries, services, free audit).

const mono = { fontFamily: 'var(--font-mono)' }
const display = { fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }
export const wrap = { maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(16px,4vw,24px)' }

export function JsonLd({ data }) {
  const list = Array.isArray(data) ? data : [data]
  return list.filter(Boolean).map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }} />
  ))
}

export function Crumbs({ items }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, ...items])} />
      <nav aria-label="Breadcrumb" style={{ ...mono, fontSize: '11px', letterSpacing: '0.06em', color: 'var(--text3)', marginBottom: '22px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
        {items.map((c, i) => (
          <span key={c.url} style={{ display: 'inline-flex', gap: '8px' }}>
            <span aria-hidden="true">›</span>
            {i < items.length - 1 ? <Link href={c.url} style={{ color: 'inherit', textDecoration: 'none' }}>{c.name}</Link> : <span style={{ color: 'var(--text2)' }}>{c.name}</span>}
          </span>
        ))}
      </nav>
    </>
  )
}

export function Hero({ crumbs, eyebrow, title, intro, children }) {
  return (
    <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg2)', padding: 'clamp(32px,5vw,56px) 0 clamp(36px,5vw,64px)' }}>
      <div style={wrap}>
        {crumbs && <Crumbs items={crumbs} />}
        {eyebrow && <div style={{ ...mono, fontSize: '11px', color: 'var(--orange)', letterSpacing: '0.1em', marginBottom: '14px', textTransform: 'uppercase' }}>{eyebrow}</div>}
        <h1 style={{ ...display, fontSize: 'clamp(32px,5vw,62px)', fontWeight: 600, lineHeight: 1.05, color: 'var(--text)', margin: '0 0 20px', maxWidth: '900px' }}>{title}</h1>
        {intro && <p style={{ fontSize: '18px', lineHeight: 1.65, color: 'var(--text2)', maxWidth: '720px', margin: '0 0 28px' }}>{intro}</p>}
        {children}
      </div>
    </div>
  )
}

export function Section({ eyebrow, title, children, bg, narrow }) {
  return (
    <section style={{ background: bg || 'var(--bg)', padding: 'clamp(40px,6vw,72px) 0', borderBottom: '1px solid var(--border)' }}>
      <div style={wrap}>
        <div style={narrow ? { maxWidth: '900px' } : undefined}>
          {eyebrow && <div style={{ ...mono, fontSize: '11px', color: 'var(--orange)', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>{eyebrow}</div>}
          {title && <h2 style={{ ...display, fontSize: 'clamp(24px,3.4vw,38px)', fontWeight: 600, lineHeight: 1.15, color: 'var(--text)', margin: '0 0 26px' }}>{title}</h2>}
          {children}
        </div>
      </div>
    </section>
  )
}

export const Btn = ({ href, children, ghost, external }) => (
  <Link href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
    style={{ display: 'inline-flex', padding: '13px 24px', borderRadius: '9px', fontSize: '14px', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap',
      background: ghost ? 'transparent' : 'var(--orange)', color: ghost ? 'var(--text)' : '#fff', border: ghost ? '1px solid var(--border2)' : '1px solid var(--orange)' }}>
    {children}
  </Link>
)

export function AuditCta({ title = 'Where could AI move your P&L first?', text = 'A free half-day audit: 3–5 AI use cases ranked by P&L impact. No fee, no commitment.' }) {
  return (
    <section style={{ background: 'var(--bg-dark)', color: '#fff', padding: 'clamp(44px,6vw,72px) 0' }}>
      <div style={{ ...wrap, display: 'flex', gap: '32px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ maxWidth: '640px' }}>
          <h2 style={{ ...display, fontSize: 'clamp(26px,3.6vw,42px)', fontWeight: 600, lineHeight: 1.1, margin: '0 0 14px' }}>{title}</h2>
          <p style={{ fontSize: '17px', lineHeight: 1.65, color: 'rgba(255,255,255,0.8)', margin: 0 }}>{text}</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href={AUDIT_HREF} style={{ padding: '14px 26px', borderRadius: '9px', background: 'var(--orange)', color: '#fff', fontWeight: 600, fontSize: '15px', textDecoration: 'none' }}>Book Free AI Audit</Link>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" style={{ padding: '14px 26px', borderRadius: '9px', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', fontWeight: 600, fontSize: '15px', textDecoration: 'none' }}>Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

// Cards for the published case studies with these slugs (same card as the Case Studies page).
export async function CaseCards({ slugs }) {
  if (!slugs?.length) return null
  const { data } = await supabase
    .from('case_studies')
    .select('id,title,slug,client,industry,challenge,kpis,tags,sort_order')
    .eq('status', 'published')
    .in('slug', slugs)
  const rows = await attachCovers((data || []).sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug)))
  if (!rows.length) return null
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CS_CSS }} />
      <div className="cs-grid">{rows.map(r => <CaseCard key={r.id} item={r} />)}</div>
    </>
  )
}

// Cards for the published blog posts with these slugs, in the order given.
export async function PostCards({ slugs }) {
  if (!slugs?.length) return null
  const { data } = await supabase
    .from('v_published_posts')
    .select('id,title,slug,excerpt,category_name')
    .in('slug', slugs)
  const rows = withPostOverrides(data || []).sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug))
  if (!rows.length) return null
  return (
    <div style={cardGrid}>
      {rows.map(r => (
        <LinkCard key={r.id} href={`/blog/${r.slug}/`} kicker={(r.category_name || 'BLOG').toUpperCase()} title={r.title}
          text={r.excerpt ? r.excerpt.slice(0, 140) + (r.excerpt.length > 140 ? '…' : '') : ''} cta="Read the post →" />
      ))}
    </div>
  )
}

// A bordered card used for lists of solutions, industries and services.
export function LinkCard({ href, kicker, title, text, cta = 'Learn more →' }) {
  return (
    <Link href={href} className="cs-card" style={{ display: 'flex', flexDirection: 'column', padding: '26px', border: '1px solid var(--border)', borderRadius: '14px', background: 'var(--bg)', textDecoration: 'none', color: 'inherit' }}>
      {kicker && <div style={{ ...mono, fontSize: '11px', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.08em', marginBottom: '12px' }}>{kicker}</div>}
      <h3 style={{ ...display, fontSize: '22px', fontWeight: 600, lineHeight: 1.2, color: 'var(--text)', margin: '0 0 10px' }}>{title}</h3>
      <p style={{ fontSize: '15px', lineHeight: 1.6, color: 'var(--text2)', margin: '0 0 18px' }}>{text}</p>
      <span style={{ marginTop: 'auto', fontSize: '14px', fontWeight: 600, color: 'var(--orange)' }}>{cta}</span>
    </Link>
  )
}

export const cardGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '18px' }
