import { withSocial } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { INDUSTRIES, AUDIT_HREF } from '@/lib/nav'
import { INDUSTRY_PAGES } from '@/lib/industriesData'
import { SOLUTION_PAGES } from '@/lib/solutionsData'
import { pageServiceSchema } from '@/lib/schema'
import { Hero, Section, Btn, AuditCta, CaseCards, PostCards, LinkCard, JsonLd } from '@/components/pages/blocks'

// Lower-case a name inside a sentence but keep acronyms (D2C, FMCG) in capitals.
const lowerName = s => s.split(' ').map(w => (/^[A-Z0-9&]+$/.test(w) ? w : w.toLowerCase())).join(' ')

// These industries have their own page in a fixed folder (app/industries/{slug}/page.js). They must NOT be listed here: in a production
// build a [slug] route that lists a slug prerenders the generic page over the fixed one (the dev server lets the fixed page win, so it
// looks right locally and wrong live). Same fix as app/services/[slug].
const FIXED_PAGE_SLUGS = new Set(['textile-spinning', 'garment-manufacturing', 'jewellery-manufacturing', 'd2c-fmcg-manufacturing', 'medical-devices'])

export function generateStaticParams() {
  return INDUSTRIES.filter(i => !FIXED_PAGE_SLUGS.has(i.slug)).map(i => ({ slug: i.slug }))
}

export function generateMetadata({ params }) {
  const nav = INDUSTRIES.find(i => i.slug === params.slug)
  const p = INDUSTRY_PAGES[params.slug]
  if (!nav || !p) return { title: 'Industry not found | StratAI™' }
  return withSocial({
    title: { absolute: `${p.heading} | StratAI™` },
    description: p.seoDesc,
    openGraph: { title: `${p.heading} | StratAI™`, description: p.seoDesc, images: [DEFAULT_OG_IMAGE] },
  }, `/industries/${params.slug}/`)
}

export default function IndustryPage({ params }) {
  const nav = INDUSTRIES.find(i => i.slug === params.slug)
  const p = INDUSTRY_PAGES[params.slug]
  if (!nav || !p) notFound()
  const others = INDUSTRIES.filter(i => i.slug !== params.slug)
  // Sections alternate white and shaded: solutions, then (case study, our work, blog posts) when present, then "other industries".
  const sectionsBefore = 1 + (p.cases.length > 0 ? 1 : 0) + (p.work ? 1 : 0) + (p.posts?.length > 0 ? 1 : 0)
  const othersShaded = sectionsBefore % 2 === 1

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <JsonLd data={pageServiceSchema({ name: p.heading, description: p.seoDesc, serviceType: 'Industry AI Consulting', path: `/industries/${params.slug}/` })} />

      <Hero dark
        crumbs={[{ name: 'Industries', url: '/industries/' }, { name: nav.name, url: `/industries/${params.slug}/` }]}
        eyebrow={`Industries · ${nav.name}`}
        title={p.heading}
        intro={p.lead}
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Btn href={AUDIT_HREF}>Book your free AI audit</Btn>
          <Btn href="/case-studies/" ghost dark>See case studies</Btn>
        </div>
      </Hero>

      <Section eyebrow="Where AI Advantage Systems apply" title={`The solutions we bring to ${lowerName(nav.name)}`}>
        <div className="cg">
          {p.solutions.map(slug => {
            const s = SOLUTION_PAGES[slug]
            return <LinkCard key={slug} href={`/solutions/${slug}/`} kicker={s.abbr} title={s.name} text={s.purpose} cta={`Explore ${s.name} →`} />
          })}
        </div>
        {p.note && <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--text2)', maxWidth: '760px', margin: '28px 0 0' }}>{[].concat(p.note).map((n, i) => (typeof n === 'string' ? n : <Link key={i} href={n[1]} style={{ color: 'var(--orange-ink)', fontWeight: 600 }}>{n[0]}</Link>))}</p>}
      </Section>

      {p.cases.length > 0 && (
        <Section eyebrow="In practice" title="Case study" bg="var(--bg2)">
          <CaseCards slugs={p.cases} />
        </Section>
      )}

      {p.work && (
        <Section eyebrow="In practice" title="Our work in this industry" bg="var(--bg2)">
          <div className="cg">
            <LinkCard href={p.work.href} kicker={p.work.kicker} title={p.work.title} text={p.work.text} cta={p.work.cta} />
          </div>
        </Section>
      )}

      {p.posts?.length > 0 && (
        <Section eyebrow="Keep reading" title={`From the blog: AI for ${lowerName(nav.name)}`}>
          <PostCards slugs={p.posts} />
        </Section>
      )}

      <Section eyebrow="Other industries" title="Explore other sectors" bg={othersShaded ? 'var(--bg2)' : undefined}>
        <div className="cg">
          {others.map(i => <LinkCard key={i.slug} href={`/industries/${i.slug}/`} title={i.name} text={i.desc} cta="See the industry →" />)}
        </div>
        <p style={{ margin: '22px 0 0', fontSize: '15px' }}><Link href="/industries/" style={{ color: 'var(--orange-ink)', fontWeight: 600 }}>View all industries →</Link></p>
      </Section>

      <AuditCta title={`Where could AI move the P&L in your ${lowerName(nav.name)} business?`} />
    </div>
  )
}
