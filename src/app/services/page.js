import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { supabase } from '@/lib/supabase'
import { SERVICE_GROUPS, AUDIT_HREF } from '@/lib/nav'
import { serviceDbSlug } from '@/lib/serviceSlugs'
import { Hero, Section, Btn, AuditCta, LinkCard, JsonLd, cardGrid } from '@/components/pages/blocks'
import { pageServiceSchema } from '@/lib/schema'

export const metadata = withSocial({
  title: { absolute: 'AI Services for Manufacturers and D2C Brands | Strategy, Zoho CRM AI, Marketing Automation, E-commerce AI | StratAI™' },
  description: "StratAI's AI services: AI Strategy Consulting and Zoho CRM AI for manufacturers, Marketing Automation and E-commerce AI for D2C and growth brands. Built for measurable P&L impact.",
  keywords: ['ai consulting services', 'ai strategy consulting', 'zoho crm ai', 'marketing automation ai india', 'ecommerce ai india'],
  openGraph: {
    title: 'AI Services for Manufacturers and D2C Brands | StratAI™',
    description: 'AI Strategy Consulting and Zoho CRM AI for manufacturers; Marketing Automation and E-commerce AI for D2C and growth brands.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/services/')

// Card text comes from the published services rows (same pages the menu links to); the menu's one-liner is the fallback.
async function getServiceRows() {
  try {
    const { data } = await supabase.from('services').select('slug,title,short_description').eq('status', 'published')
    return new Map((data || []).map(r => [r.slug, r]))
  } catch {
    return new Map()
  }
}

export default async function ServicesPage() {
  const rows = await getServiceRows()
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <JsonLd data={pageServiceSchema({ name: 'StratAI AI services', description: metadata.description, serviceType: 'AI Consulting', path: '/services/' })} />
      <Hero
        crumbs={[{ name: 'Services', url: '/services/' }]}
        eyebrow="Services"
        title="AI services for manufacturers and growth brands."
        intro="Strategy and CRM intelligence for manufacturers. Marketing automation and e-commerce AI for D2C and growth brands. Every engagement is designed to create measurable advantage in your P&L."
      >
        <Btn href={AUDIT_HREF}>Start with a Free AI Audit</Btn>
      </Hero>

      {SERVICE_GROUPS.map((g, gi) => (
        <Section key={g.label} eyebrow={g.label} title={gi === 0 ? 'Services for manufacturers' : 'Services for D2C and growth brands'} bg={gi === 1 ? 'var(--bg2)' : undefined}>
          <div style={cardGrid}>
            {g.items.map(s => {
              const row = rows.get(serviceDbSlug(s.slug))
              return <LinkCard key={s.slug} href={`/services/${s.slug}/`} title={s.name} text={row?.short_description || s.desc} cta={`Explore ${s.name} →`} />
            })}
          </div>
        </Section>
      ))}

      <AuditCta title="Not sure which service fits?" text="Start with a free half-day audit. We show you which AI use cases will move your P&L first." />
    </div>
  )
}
