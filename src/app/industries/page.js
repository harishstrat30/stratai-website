import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { INDUSTRIES, AUDIT_HREF } from '@/lib/nav'
import { Hero, Section, Btn, AuditCta, LinkCard, JsonLd } from '@/components/pages/blocks'
import { pageServiceSchema } from '@/lib/schema'

export const metadata = withSocial({
  title: { absolute: 'AI for Manufacturing Industries | Textile, Garment, Jewellery, D2C & FMCG, Medical Devices | StratAI™' },
  description: 'AI built for your sector: textile spinning, garment manufacturing, jewellery manufacturing, D2C and FMCG manufacturing and medical devices. StratAI, Coimbatore.',
  keywords: ['ai for textile manufacturing', 'ai for garment manufacturing', 'ai for jewellery manufacturing', 'ai for fmcg manufacturing', 'ai for medical device manufacturing'],
  openGraph: {
    title: 'AI for Manufacturing Industries | StratAI™',
    description: 'AI built for your sector: textile, garment, jewellery, D2C and FMCG, and medical devices.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/industries/')

export default function IndustriesPage() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <JsonLd data={pageServiceSchema({ name: 'AI for manufacturing industries', description: metadata.description, serviceType: 'Industry AI Consulting', path: '/industries/' })} />
      <Hero
        dark
        crumbs={[{ name: 'Industries', url: '/industries/' }]}
        eyebrow="AI built for your sector"
        title="AI for the industries we work in."
        intro="The same five AI Advantage Systems, applied to the way each sector actually runs. Pick your industry to see where they apply and the case studies behind them."
      >
        <Btn href={AUDIT_HREF}>Book your free AI audit</Btn>
      </Hero>

      <Section eyebrow="Industries" title="Choose your sector">
        <div className="cg">
          {INDUSTRIES.map(i => <LinkCard key={i.slug} href={`/industries/${i.slug}/`} title={i.name} text={i.desc} cta={`AI for ${i.name} →`} align />)}
        </div>
      </Section>

      <AuditCta title="Not sure which system fits your sector?" />
    </div>
  )
}
