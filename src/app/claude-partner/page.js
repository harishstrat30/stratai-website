import { withSocial } from '@/lib/seo'
import { AuditCta, Btn, Hero, InfoCard, JsonLd, Section } from '@/components/pages/blocks'
import { breadcrumbSchema, webPageSchema } from '@/lib/schema'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { AUDIT_HREF } from '@/lib/nav'

export const metadata = withSocial({
  title: { absolute: 'Anthropic Registered Partner — AI Consulting Services for Manufacturing | StratAI™' },
  description: 'StratAI is an Anthropic Registered Partner, delivering Claude-based AI consulting services and implementation for mid-market manufacturing companies in India.',
  keywords: [
    'ai consulting services', 'ai implementation partner', 'manufacturer ai partner',
    'ai integration for manufacturers', 'ai managed services manufacturing',
    'anthropic claude partner india', 'anthropic registered partner india', 'claude AI manufacturing india',
  ],
  openGraph: {
    title: 'Anthropic Registered Partner — AI Consulting Services for Manufacturing | StratAI™',
    description: 'StratAI is an Anthropic Registered Partner, delivering Claude-based AI consulting services and implementation for mid-market manufacturing companies in India.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/claude-partner/')

// What Registered status gives a partner (Anthropic's entry level of the Services Track)
const REGISTERED = [
  { num: '01', label: 'The official entry level', desc: 'Registered is the entry level of the Claude Partner Network Services Track. Every firm in the programme, including the large global consultancies, started here.' },
  { num: '02', label: 'Partner Academy access', desc: 'Training and certification through the Anthropic Partner Academy, with priority access to new certifications as Anthropic releases them.' },
  { num: '03', label: 'Listed by Anthropic', desc: 'StratAI is in the Claude Partner Hub, Anthropic’s public partner directory, and receives partner enablement material from Anthropic.' },
]

// The three things the next tier (Select) asks for, and where StratAI stands on each
const SELECT_PATH = [
  { num: '01', label: '10+ certified practitioners', desc: 'Active Anthropic certifications through the Partner Academy. We are building this certification base across the team.', foot: 'In progress' },
  { num: '02', label: '2+ production deployments', desc: 'Live systems in client operations in the last 12 months, not pilots. Precot Limited and Lakshmi Krishna Naturals both qualify.', foot: 'Met' },
  { num: '03', label: '1+ client endorsement', desc: 'A publicly available endorsement of client-verified outcomes from those engagements. We are on track to meet it at the next review cycle.', foot: 'On track' },
]

const DEPLOYMENTS = [
  {
    client: 'Precot Limited',
    sector: 'Textile / Cotton Spinning · ₹900 Crore Revenue · Listed',
    systems: [
      'AI-powered email intelligence across 1L+ emails',
      'Procurement AI: ₹1 Crore annual saving identified',
      'ARIA/RIYA SAP HANA chatbot across 17 SAP modules',
    ],
  },
  {
    client: 'Lakshmi Krishna Naturals',
    sector: 'D2C Personal Care Manufacturing · $5M Revenue',
    systems: [
      'MIRA: marketplace intelligence agent via Amazon Ads API',
      'Cross-channel analytics (Shopify, Meta Ads, GA4)',
      'AI-driven attribution and campaign intelligence',
    ],
  },
]

export default function ClaudePartnerPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ path: '/claude-partner/', name: 'Anthropic Registered Partner', description: 'StratAI is an Anthropic Registered Partner, delivering Claude-based AI consulting services and implementation for mid-market manufacturing companies in India.', type: 'WebPage', dateModified: '2026-12-21' }), breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Claude partner', url: '/claude-partner/' }])]} />
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      <Hero dark
        title={<>StratAI is an Anthropic <span style={{ color: 'var(--orange-lg)' }}>Registered Partner.</span></>}
        intro="StratAI is an Anthropic Registered Partner, delivering Claude-based AI consulting services and implementation for mid-market manufacturing companies in India. Claude training and implementation are open to any industry."
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Btn href={AUDIT_HREF}>Book your free AI audit</Btn>
        </div>
      </Hero>

      <Section eyebrow="Registered status" title="What Registered partner status means."
        lead="The Claude Partner Network launched in March 2026 with about 100 companies, including Accenture, Cognizant and Deloitte. StratAI joined in June 2026 and is one of the first Registered Partners in India with a focus on manufacturing AI.">
        <div className="cg">
          {REGISTERED.map(r => <InfoCard key={r.num} kicker={r.num} title={r.label} text={r.desc} />)}
        </div>
      </Section>

      <Section bg="var(--bg2)" eyebrow="Production deployments" title="Two deployments, live in client operations.">
        <div className="cg">
          {DEPLOYMENTS.map(d => <InfoCard key={d.client} title={d.client} text={d.sector} points={d.systems} foot="In production" />)}
        </div>
        <div style={{ marginTop: '28px' }}>
          <Btn href="/claude-solutions/" ghost>Browse Claude solutions in the Claude Zone →</Btn>
        </div>
      </Section>

      <Section eyebrow="Next tier" title="The path from Registered to Select."
        lead="Select is the next tier of the Services Track. It asks for three things that have to be earned, and this is where we stand on each.">
        <div className="cg">
          {SELECT_PATH.map(r => <InfoCard key={r.num} kicker={r.num} title={r.label} text={r.desc} foot={r.foot} />)}
        </div>
      </Section>

      <AuditCta
        title="Work with one of India's first Registered Partners for manufacturing."
        text="Start with a free half-day audit. We identify 3–5 high-value AI use cases specific to your manufacturing business. There is no fee and no commitment."
        secondary={{ href: '/solutions/', label: 'Our AI Advantage Systems' }}
      />
    </div>
    </>
  )
}
