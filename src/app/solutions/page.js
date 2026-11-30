import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { SOLUTION_PAGES, SOLUTION_ORDER, WHAT_IS_AAS } from '@/lib/solutionsData'
import { Hero, Section, Btn, AuditCta, LinkCard, JsonLd, cardGrid } from '@/components/pages/blocks'
import { pageServiceSchema } from '@/lib/schema'
import { AUDIT_HREF } from '@/lib/nav'
import OldAnchorRedirect from '@/components/pages/OldAnchorRedirect'

export const metadata = withSocial({
  title: { absolute: 'AI Solutions for Manufacturers | Quality, Throughput, Delivery, Revenue & Procurement AI | StratAI™' },
  description: "StratAI's five manufacturing AI solutions: Quality AI, Throughput AI, Delivery AI, Revenue AI and Procurement AI. Each built to move a specific P&L line, measurable within 6 months.",
  keywords: ['manufacturing ai solutions', 'ai advantage systems', 'ai defect detection', 'ai predictive maintenance', 'ai supply chain services', 'ai demand forecasting manufacturing'],
  openGraph: {
    title: 'AI Solutions for Manufacturers | StratAI™',
    description: 'Five AI Advantage Systems for mid-market manufacturers in India, each built to move a specific P&L line.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/solutions/')

export default function SolutionsPage() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <OldAnchorRedirect />
      <JsonLd data={pageServiceSchema({ name: 'AI Advantage Systems for manufacturers', description: metadata.description, serviceType: 'Manufacturing AI Solutions', path: '/solutions/' })} />
      <Hero
        crumbs={[{ name: 'Solutions', url: '/solutions/' }]}
        eyebrow="AI Advantage Systems · Results you can measure"
        title="Manufacturing AI solutions: quality, throughput, delivery, revenue and procurement."
        intro="Five AI Advantage Systems for mid-market manufacturers in India. Each one is built to move a specific P&L line, measurable within 6 months of deployment."
      >
        <Btn href={AUDIT_HREF}>Book Free AI Audit</Btn>
      </Hero>

      <Section eyebrow="Choose a lever" title="Five solutions, one per P&L line">
        <div style={cardGrid}>
          {SOLUTION_ORDER.map(slug => {
            const s = SOLUTION_PAGES[slug]
            return <LinkCard key={slug} href={`/solutions/${slug}/`} kicker={`${s.abbr} · ${s.system}`} title={s.name} text={s.purpose} cta={`Explore ${s.name} →`} />
          })}
        </div>
      </Section>

      <Section eyebrow="What is an AI Advantage System?" bg="var(--bg2)" narrow>
        <p style={{ fontSize: '18px', lineHeight: 1.75, color: 'var(--text)', margin: 0, borderLeft: '4px solid var(--orange)', paddingLeft: '24px' }}>{WHAT_IS_AAS}</p>
      </Section>

      <AuditCta />
    </div>
  )
}
