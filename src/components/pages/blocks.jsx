import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { withPostOverrides } from '@/components/blog/registry'
import { breadcrumbSchema } from '@/lib/schema'
import { CaseCard, CS_CSS } from '@/app/case-studies/shared'
import { attachCovers } from '@/app/case-studies/covers'
import { AUDIT_HREF, WHATSAPP_HREF } from '@/lib/nav'
import { cutAtWord } from '@/lib/text'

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

// `dark` is for a page that puts its hero on the site's black (the Industries pages do): light breadcrumb text.
export function Crumbs({ items, dark }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, ...items])} />
      <nav aria-label="Breadcrumb" className="crumbs-nav" style={{ ...mono, fontSize: '12px', letterSpacing: '0.06em', color: dark ? 'rgba(255,255,255,.6)' : 'var(--text3)', marginBottom: '22px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
        {items.map((c, i) => (
          <span key={c.url} style={{ display: 'inline-flex', gap: '8px' }}>
            <span aria-hidden="true">›</span>
            {i < items.length - 1 ? <Link href={c.url} style={{ color: 'inherit', textDecoration: 'none' }}>{c.name}</Link> : <span style={{ color: dark ? '#fff' : 'var(--text2)' }}>{c.name}</span>}
          </span>
        ))}
      </nav>
    </>
  )
}

// Hero rule (2026-12-08): every page opens on the near-black (--bg-dark) like the home page, so pages pass `dark`. The cream variant is kept for a page that needs it.
export function Hero({ crumbs, eyebrow, title, intro, children, dark }) {
  return (
    <div style={{ ...(dark ? { '--orange-ink': 'var(--orange)' } : null), borderBottom: dark ? 'none' : '1px solid var(--border)', background: dark ? 'var(--bg-dark)' : 'var(--bg2)', padding: 'var(--sec-y-sm) 0' }}>
      <div style={wrap}>
        {crumbs && <Crumbs items={crumbs} dark={dark} />}
        {eyebrow && <div style={{ ...mono, fontSize: '12px', color: dark ? 'var(--orange)' : 'var(--orange-ink)', letterSpacing: '0.1em', marginBottom: '14px', textTransform: 'uppercase' }}>{eyebrow}</div>}
        <h1 style={{ ...display, fontSize: 'var(--fs-h1)', fontWeight: 600, lineHeight: 1.1, color: dark ? '#fff' : 'var(--text)', margin: '0 0 20px', maxWidth: '900px' }}>{title}</h1>
        {intro && <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.65, color: dark ? 'rgba(255,255,255,.82)' : 'var(--text2)', maxWidth: '720px', margin: '0 0 28px' }}>{intro}</p>}
        {children}
      </div>
    </div>
  )
}

// `dark` puts the section on the near-black (eyebrow turns orange, title white); `lead` is an optional intro line under the title.
export function Section({ eyebrow, title, lead, children, bg, narrow, dark, id }) {
  const tone = dark ? { '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D' } : null
  return (
    <section id={id} style={{ ...tone, background: dark ? 'var(--bg-dark)' : (bg || 'var(--bg)'), padding: 'var(--sec-y) 0', borderBottom: dark ? 'none' : '1px solid var(--border)' }}>
      <div style={wrap}>
        <div style={narrow ? { maxWidth: '900px' } : undefined}>
          {eyebrow && <div style={{ ...mono, fontSize: '12px', color: 'var(--orange-ink)', letterSpacing: '0.1em', marginBottom: '12px', textTransform: 'uppercase' }}>{eyebrow}</div>}
          {title && <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 600, lineHeight: 1.15, color: dark ? '#fff' : 'var(--text)', margin: lead ? '0 0 12px' : '0 0 26px' }}>{title}</h2>}
          {lead && <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.65, color: dark ? 'rgba(255,255,255,.8)' : 'var(--text2)', maxWidth: '720px', margin: '0 0 28px' }}>{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}

// `dark` is for a button that sits on the black: the outlined (ghost) one gets white text and a white outline.
// `audit` (also on when the button goes to the booking form) gives the outlined "Book your free AI audit" look of the menu button.
export const Btn = ({ href, children, ghost, external, dark, audit }) => (
  <Link href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)} className={audit || href === AUDIT_HREF ? 'audit-btn' : undefined}
    style={{ display: 'inline-flex', padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', fontSize: 'var(--fs-card)', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap',
      background: ghost ? 'transparent' : 'var(--orange)', color: ghost ? (dark ? '#fff' : 'var(--text)') : 'var(--on-orange)', border: ghost ? (dark ? '1px solid rgba(255,255,255,.6)' : '1px solid var(--border2)') : '1px solid var(--orange)' }}>
    {children}
  </Link>
)

// The closing band. `primary` and `secondary` ({ href, label, external }) replace the default "Book your free AI audit" and "Chat on WhatsApp" buttons.
// Visible question-and-answer list (h3 question, paragraph answer). Pair it with faqSchema() on the same array so the markup
// and the page text say exactly the same thing.
export function FaqList({ items }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '16px' }}>
      {items.map(f => (
        <article key={f.question} style={{ padding: '24px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)' }}>
          <h3 style={{ ...display, fontSize: 'var(--fs-h3-sm)', fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 10px', color: 'var(--text)' }}>{f.question}</h3>
          <p style={{ fontSize: 'var(--fs-card)', lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{f.answer}</p>
        </article>
      ))}
    </div>
  )
}

export function AuditCta({ title = 'Where could AI move your P&L first?', text = 'A free half-day audit: 3–5 AI use cases ranked by P&L impact. No fee, no commitment.', primary, secondary }) {
  const p = primary || { href: AUDIT_HREF, label: 'Book your free AI audit' }
  const q = secondary || { href: WHATSAPP_HREF, label: 'Chat on WhatsApp', external: true }
  const ext = x => (x.external ? { target: '_blank', rel: 'noopener noreferrer' } : null)
  return (
    <section className="own-cta" style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', background: 'var(--bg-dark)', color: '#fff', padding: 'var(--sec-y-sm) 0' }}>
      <div style={{ ...wrap, display: 'flex', gap: '32px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ maxWidth: '640px' }}>
          <h2 style={{ ...display, fontSize: 'var(--fs-h2)', fontWeight: 600, lineHeight: 1.15, margin: '0 0 14px' }}>{title}</h2>
          <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.65, color: 'rgba(255,255,255,0.8)', margin: 0 }}>{text}</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href={p.href} {...ext(p)} className={p.href === AUDIT_HREF ? 'audit-btn' : undefined} style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', background: 'var(--orange)', color: 'var(--on-orange)', fontWeight: 600, fontSize: 'var(--fs-card)', textDecoration: 'none' }}>{p.label}</Link>
          <Link href={q.href} {...ext(q)} style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', fontWeight: 600, fontSize: 'var(--fs-card)', textDecoration: 'none' }}>{q.label}</Link>
        </div>
      </div>
    </section>
  )
}

// A bordered card that is not a link: requirements, benefits, levels, deployments. Use inside className="cg".
// kicker = small label above the title, points = checklist (bullet = a glyph such as ✓ or ✕ instead of the orange dot), foot = status line at the bottom, dark = for a black section, active = highlighted.
export function InfoCard({ kicker, title, text, points, foot, dark, active, bullet, bulletColor }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '26px', borderRadius: 'var(--r-card)', border: '1px solid ' + (active ? 'var(--orange)' : dark ? 'rgba(255,255,255,.14)' : 'var(--border)'), boxShadow: active ? '0 0 0 1px var(--orange)' : 'none', background: dark ? '#161616' : 'var(--bg)' }}>
      {kicker && <div style={{ ...mono, fontSize: '12px', fontWeight: 700, color: 'var(--orange-ink)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>{kicker}</div>}
      <h3 style={{ ...display, fontSize: 'var(--fs-h3)', fontWeight: 600, lineHeight: 1.2, color: dark ? '#fff' : 'var(--text)', margin: '0 0 10px' }}>{title}</h3>
      {text && <p style={{ fontSize: '15px', lineHeight: 1.6, color: dark ? 'rgba(255,255,255,.75)' : 'var(--text2)', margin: points ? '0 0 16px' : 0 }}>{text}</p>}
      {points && (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '10px' }}>
          {points.map((p, i) => (
            <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', lineHeight: 1.55, color: dark ? 'rgba(255,255,255,.75)' : 'var(--text2)' }}>
              {bullet
                ? <span aria-hidden="true" style={{ flexShrink: 0, width: '14px', fontWeight: 700, color: bulletColor || 'var(--orange-ink)' }}>{bullet}</span>
                : <span aria-hidden="true" style={{ flexShrink: 0, width: '6px', height: '6px', borderRadius: '50%', background: 'var(--orange)', marginTop: '8px' }} />}
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}
      {foot && (
        <div style={{ marginTop: 'auto', paddingTop: '18px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--ok)' }}>
          <span aria-hidden="true" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--ok)' }} />
          {foot}
        </div>
      )}
    </div>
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
      <div className="cs-grid cg">{rows.map(r => <CaseCard key={r.id} item={r} />)}</div>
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
    <div className="cg">
      {rows.map(r => (
        <LinkCard key={r.id} href={`/blog/${r.slug}/`} kicker={(r.category_name || 'BLOG').toUpperCase()} title={r.title}
          text={r.excerpt ? cutAtWord(r.excerpt, 140) : ''} cta="Read the post →" />
      ))}
    </div>
  )
}

// A bordered card used for lists of solutions, industries and services.
// align: the cards of one grid row share their title, text and link rows (CSS subgrid), so a title that wraps to two lines
// in one card never pushes its neighbours' text out of line. Use it on a .cg grid of LinkCards without a kicker.
export function LinkCard({ href, kicker, title, text, cta = 'Learn more →', align = false }) {
  const layout = align
    ? { display: 'grid', gridRow: 'span 3', gridTemplateRows: 'subgrid', rowGap: 0 }
    : { display: 'flex', flexDirection: 'column' }
  return (
    <Link href={href} className="cs-card" style={{ ...layout, padding: '26px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)', textDecoration: 'none', color: 'inherit' }}>
      {kicker && <div style={{ ...mono, fontSize: '12px', fontWeight: 700, color: 'var(--orange-ink)', letterSpacing: '0.08em', marginBottom: '12px' }}>{kicker}</div>}
      <h3 style={{ ...display, fontSize: 'var(--fs-h3)', fontWeight: 600, lineHeight: 1.2, color: 'var(--text)', margin: '0 0 10px' }}>{title}</h3>
      <p style={{ fontSize: '15px', lineHeight: 1.6, color: 'var(--text2)', margin: '0 0 18px' }}>{text}</p>
      <span style={{ ...(align ? { alignSelf: 'end' } : { marginTop: 'auto' }), fontSize: '14px', fontWeight: 600, color: 'var(--orange-ink)' }}>{cta}</span>
    </Link>
  )
}

// Lists of cards use className="cg" (globals.css): the number of cards picks the column spans, so the last row is never short.
