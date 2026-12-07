import { AUDIT_HREF } from '@/lib/nav'
import { Hero, Section, Btn, LinkCard } from '@/components/pages/blocks'

// Shown for any address that does not exist (the site answers it with a real 404 status).
export const metadata = {
  title: { absolute: 'Page not found | StratAI™' },
  robots: { index: false, follow: true },
}

const PLACES = [
  { href: '/solutions/', title: 'Solutions', text: 'The five AI Advantage Systems for quality, throughput, delivery, revenue and procurement.', cta: 'See the five systems →' },
  { href: '/industries/', title: 'Industries', text: 'AI for textile, garment, jewellery, D2C and FMCG, and medical device manufacturers.', cta: 'Pick your sector →' },
  { href: '/services/', title: 'Services', text: 'AI strategy, Zoho CRM AI, marketing automation and e-commerce AI.', cta: 'See our services →' },
  { href: '/case-studies/', title: 'Case studies', text: 'Work that shipped, with the results it produced.', cta: 'Read the case studies →' },
  { href: '/engagement-model/', title: 'How we work', text: 'From the free half-day audit to a long-term retainer.', cta: 'See the process →' },
  { href: '/blog/', title: 'Blog', text: 'Guides and articles on AI for manufacturing companies.', cta: 'Browse the blog →' },
]

export default function NotFound() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Hero
        dark
        eyebrow="404"
        title="That page isn’t here."
        intro="The address may have changed, or the page may have moved. These are the places people usually look for."
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Btn href={AUDIT_HREF}>Book your free AI audit</Btn>
          <Btn href="/" ghost dark>Go to the home page</Btn>
        </div>
      </Hero>

      <Section eyebrow="Where to next" title="Pick up where you left off">
        <div className="cg">
          {PLACES.map(p => <LinkCard key={p.href} {...p} />)}
        </div>
      </Section>
    </div>
  )
}
