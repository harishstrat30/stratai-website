import { withSocial } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { SOLUTION_PAGES, SOLUTION_ORDER } from '@/lib/solutionsData'
import { industriesForSolution } from '@/lib/industriesData'
import { pageServiceSchema, webPageSchema } from '@/lib/schema'
import { Hero, Section, Btn, AuditCta, CaseCards, LinkCard, JsonLd } from '@/components/pages/blocks'
import { AUDIT_HREF } from '@/lib/nav'

export function generateStaticParams() {
  return SOLUTION_ORDER.map(slug => ({ slug }))
}

export function generateMetadata({ params }) {
  const s = SOLUTION_PAGES[params.slug]
  if (!s) return { title: 'Solution not found | StratAI™' }
  return withSocial({
    title: { absolute: `${s.seoTitle} | StratAI™` },
    description: s.seoDesc,
    keywords: s.keywords,
    openGraph: { title: `${s.heading} | StratAI™`, description: s.seoDesc, images: [DEFAULT_OG_IMAGE] },
  }, `/solutions/${params.slug}/`)
}

export default function SolutionPage({ params }) {
  const s = SOLUTION_PAGES[params.slug]
  if (!s) notFound()
  const others = SOLUTION_ORDER.filter(x => x !== params.slug)
  const industries = industriesForSolution(params.slug)

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <JsonLd data={[
        pageServiceSchema({ name: `${s.name} (${s.abbr}): ${s.heading}`, description: s.seoDesc, serviceType: s.serviceType, path: `/solutions/${params.slug}/` }),
        webPageSchema({ path: `/solutions/${params.slug}/`, name: `${s.name} (${s.abbr}): ${s.heading}`, description: s.seoDesc, dateModified: '2026-12-21' }),
      ]} />

      <Hero dark
        crumbs={[{ name: 'Solutions', url: '/solutions/' }, { name: s.name, url: `/solutions/${params.slug}/` }]}
        title={s.heading}
        intro={s.purpose}
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Btn href={AUDIT_HREF}>Book your free AI audit</Btn>
          <Btn href="/engagement-model/" ghost dark>See how we work</Btn>
        </div>
      </Hero>

      <Section eyebrow="What moves in your P&L" title="The outcome this system is built for">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '16px', marginBottom: '22px' }}>
          {s.outcomes.map(o => (
            <div key={o} style={{ padding: '26px', border: '1px solid var(--orange-border)', borderRadius: 'var(--r-card)', background: 'var(--orange-light)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text)' }}>{o}</div>
          ))}
        </div>
        <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'var(--text2)', maxWidth: '760px', margin: 0 }}>{s.outcomeNote}</p>
      </Section>

      <Section eyebrow="What the system includes" title={`What we build in ${s.name}`} bg="var(--bg2)">
        <ul className="cg cg-text" style={{ listStyle: 'none', margin: 0, padding: 0, gap: '14px' }}>
          {s.detail.map((d, i) => (
            <li key={d} style={{ display: 'flex', gap: '14px', padding: '20px 22px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)' }}>
              <span style={{ flex: 'none', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--orange-ink)', marginTop: '2px' }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--text)' }}>{d}</span>
            </li>
          ))}
        </ul>
        <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text2)', maxWidth: '760px', margin: '24px 0 0' }}>
          Built the way every StratAI system is built: designed around your people, processes and data, tested on your real production data, and measured against agreed P&amp;L targets. See <Link href="/engagement-model/" style={{ color: 'var(--orange-ink)', fontWeight: 600 }}>how we work</Link>.
        </p>
        {s.services?.length > 0 && (
          <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text2)', maxWidth: '760px', margin: '14px 0 0' }}>
            Related services: {s.services.map(([n, h], i) => <span key={h}>{i > 0 && ' · '}<Link href={h} style={{ color: 'var(--orange-ink)', fontWeight: 600 }}>{n}</Link></span>)}
          </p>
        )}
      </Section>

      {industries.length > 0 && (
        <Section eyebrow="Where it applies" title={`${s.name} by industry`}>
          <div className="cg">
            {industries.map(i => <LinkCard key={i.slug} href={`/industries/${i.slug}/`} title={i.name} text={i.desc} cta="See the industry →" />)}
          </div>
        </Section>
      )}

      {s.cases.length > 0 && (
        <Section eyebrow="In practice" title="Related case studies" bg="var(--bg2)">
          <CaseCards slugs={s.cases} />
          {[s.blog, ...(s.moreBlogs || [])].filter(Boolean).map(b => <p key={b.href} style={{ margin: '22px 0 0', fontSize: '15px' }}><Link href={b.href} style={{ color: 'var(--orange-ink)', fontWeight: 600 }}>Read: {b.title} →</Link></p>)}
        </Section>
      )}
      {s.cases.length === 0 && s.blog && (
        <Section eyebrow="Read more" title="From the Knowledge Hub" bg="var(--bg2)">
          {[s.blog, ...(s.moreBlogs || [])].map((b, i) => <p key={b.href} style={{ margin: i ? '10px 0 0' : 0, fontSize: '16px' }}><Link href={b.href} style={{ color: 'var(--orange-ink)', fontWeight: 600 }}>{b.title} →</Link></p>)}
        </Section>
      )}

      <Section eyebrow="Other solutions" title="Explore the other four">
        <div className="cg">
          {others.map(slug => {
            const o = SOLUTION_PAGES[slug]
            return <LinkCard key={slug} href={`/solutions/${slug}/`} kicker={o.abbr} title={o.name} text={o.outcomes.join('  ·  ')} cta={`Explore ${o.name} →`} />
          })}
        </div>
      </Section>

      <AuditCta title={`Is ${s.name} the right first system for your plant?`} />
    </div>
  )
}
