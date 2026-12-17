import { withSocial } from '@/lib/seo'
import Link from 'next/link'
import { getTestimonials, getFeaturedVideoTestimonial } from '@/lib/supabase'
import { testimonialSchema, breadcrumbSchema, serializeSchema } from '@/lib/schema'
import TestimonialsPageGrid from '@/components/sections/TestimonialsPageGrid'

export const revalidate = 60

export const metadata = withSocial({
  title: { absolute: 'Client Testimonials — Video, Audio & Written Reviews | StratAI™' },
  description: "Hear directly from StratAI's manufacturing clients — video testimonials, audio interviews with transcripts, and written reviews on the AI Advantage Systems that moved their P&L.",
  keywords: [
    'stratai testimonials', 'stratai client reviews', 'ai manufacturing case studies',
    'client video testimonials', 'manufacturing ai reviews',
  ],
}, '/testimonials/')

const LIMIT = 12
const TYPE_TABS = [
  { key: null, label: 'ALL' },
  { key: 'video', label: '▶ VIDEO' },
  { key: 'audio', label: '♫ AUDIO' },
  { key: 'text', label: '" WRITTEN' },
]

function buildHref({ type, page }) {
  const params = new URLSearchParams()
  if (type) params.set('type', type)
  if (page && page > 1) params.set('page', String(page))
  const qs = params.toString()
  return qs ? `/testimonials/?${qs}` : '/testimonials/'
}

export default async function TestimonialsPage({ searchParams }) {
  const type = searchParams?.type && ['video', 'audio', 'text'].includes(searchParams.type) ? searchParams.type : null
  const page = Math.max(1, parseInt(searchParams?.page || '1', 10) || 1)

  // The pinned hero is only ever *shown* on the unfiltered first page, but it must
  // stay excluded from the underlying paginated set on every page of the unfiltered
  // view — otherwise it silently rejoins the list on page 2+, which shifts every
  // later page by one and duplicates an item across the page boundary. Once a type
  // filter is active there's no separate hero, so it's just a normal grid item there.
  const featuredForExclusion = !type ? await getFeaturedVideoTestimonial().catch(() => null) : null
  const featured = page === 1 ? featuredForExclusion : null

  const { testimonials, total } = await getTestimonials({
    type, page, limit: LIMIT, excludeId: featuredForExclusion?.id || null,
  }).catch(() => ({ testimonials: [], total: 0 }))

  const totalPages = Math.max(1, Math.ceil(total / LIMIT))
  const allSchemaItems = featured ? [featured, ...testimonials] : testimonials

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* the same page column as the header and every other page: 1232px of content, 24px sides (18px on a phone) */}
      <style>{`.tm-in{max-width:1280px;margin:0 auto;padding:0 24px}@media (max-width:640px){.tm-in{padding:0 18px}}`}</style>
      <div style={{ padding: 'var(--sec-y) 0 var(--sec-y-sm)', background: 'var(--bg-dark)' }}>
        <div className="tm-in">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--orange)', letterSpacing: '0.1em', marginBottom: '12px' }}>CLIENT VOICES</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h1)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, color: '#fff', marginBottom: '18px' }}>
            What our clients <span style={{ color: 'var(--orange)' }}>say.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,.82)', fontSize: '17px', maxWidth: '520px', lineHeight: '1.65' }}>
            Video, audio, and written testimonials from manufacturing leaders who put StratAI's AI Advantage Systems to work.
          </p>
        </div>
      </div>

      {/* Filter bar — same ?type= pattern as Knowledge Hub */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)', position: 'sticky', top: '67px', zIndex: 100 }}>
        <div className="tm-in" style={{ paddingTop: '12px', paddingBottom: '12px', display: 'flex', gap: '4px', overflowX: 'auto' }}>
          {TYPE_TABS.map(t => {
            const active = type === t.key
            return (
              <Link key={t.key || 'all'} href={buildHref({ type: t.key, page: 1 })} style={{
                padding: '7px 16px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-mono)', fontSize: '12px',
                fontWeight: 600, letterSpacing: '0.07em', textDecoration: 'none', whiteSpace: 'nowrap',
                background: active ? 'var(--text)' : 'transparent',
                color: active ? '#fff' : 'var(--text2)',
                border: active ? '1px solid var(--text)' : '1px solid var(--border)',
              }}>{t.label}</Link>
            )
          })}
        </div>
      </div>

      <div style={{ padding: '40px 0 var(--sec-y-sm)' }}>
        <TestimonialsPageGrid testimonials={testimonials} featured={featured} />

        {totalPages > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', marginTop: '40px' }}>
            {page > 1 && (
              <Link href={buildHref({ type, page: page - 1 })} style={{ padding: '8px 20px', border: '1px solid var(--border)', borderRadius: 'var(--r-btn)', fontSize: 'var(--fs-small)', color: 'var(--text2)', textDecoration: 'none' }}>
                ← PREV
              </Link>
            )}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)' }}>{page} / {totalPages}</span>
            {page < totalPages && (
              <Link href={buildHref({ type, page: page + 1 })} style={{ padding: '8px 20px', border: '1px solid var(--border)', borderRadius: 'var(--r-btn)', fontSize: 'var(--fs-small)', color: 'var(--text2)', textDecoration: 'none' }}>
                NEXT →
              </Link>
            )}
          </div>
        )}
      </div>

      {allSchemaItems.map(t => (
        <script key={t.id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(testimonialSchema(t)) }} />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Testimonials', url: '/testimonials/' }])) }}
      />
    </div>
  )
}
