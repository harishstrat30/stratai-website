import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { Hero, Section, Btn, InfoCard, AuditCta } from '@/components/pages/blocks'

export const metadata = withSocial({
  title: { absolute: 'Anthropic Claude Partner — AI Consulting Services for Manufacturing | StratAI™' },
  description: 'StratAI is an Anthropic Claude Partner Network member, delivering Claude-based AI consulting services and implementation for mid-market manufacturing companies in India.',
  keywords: [
    'ai consulting services', 'ai implementation partner', 'manufacturer ai partner',
    'ai integration for manufacturers', 'ai managed services manufacturing',
    'anthropic claude partner india', 'claude AI manufacturing india',
  ],
  openGraph: {
    title: 'Anthropic Claude Partner — AI Consulting Services for Manufacturing | StratAI™',
    description: 'StratAI is an Anthropic Claude Partner Network member, delivering Claude-based AI consulting services and implementation for mid-market manufacturing companies in India.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/claude-partner/')

const REQUIREMENTS = [
  { num: '01', label: '10+ certified practitioners', desc: 'All active Anthropic Claude certifications through the Partner Academy' },
  { num: '02', label: '2+ production deployments active', desc: 'Live AI systems running in client operations — not pilots or prototypes' },
  { num: '03', label: 'Client-endorsed outcomes', desc: 'Publicly verifiable client outcomes — measurable results in the P&L' },
]

const DEPLOYMENTS = [
  {
    client: 'Precot Limited',
    sector: 'Textile / Cotton Spinning · ₹900 Crore Revenue · Listed',
    systems: [
      'AI-powered email intelligence across 1L+ emails',
      'Procurement AI — ₹1 Crore annual saving identified',
      'ARIA/RIYA SAP HANA chatbot across 17 SAP modules',
    ],
  },
  {
    client: 'Lakshmi Krishna Naturals',
    sector: 'D2C Personal Care Manufacturing · $5M Revenue',
    systems: [
      'MIRA — marketplace intelligence agent via Amazon Ads API',
      'Cross-channel analytics (Shopify, Meta Ads, GA4)',
      'AI-driven attribution and campaign intelligence',
    ],
  },
]

const CREDENTIAL = [
  {
    title: 'Certified expertise — not just familiarity',
    desc: 'Select status requires a minimum of 10 Anthropic-certified practitioners. When we build Claude-based AI systems for manufacturing, we build them the way Anthropic trains its partners — reliably, safely, and measurably.',
  },
  {
    title: 'Production-proven — not prototype-tested',
    desc: 'Both qualifying deployments are live, in use by real teams, and connected to real operational outcomes. We do not count pilots.',
  },
  {
    title: 'Client-endorsed — not self-certified',
    desc: 'Our engagements are verified by the clients who commissioned them. This separates firms who have built Claude systems from firms who have only sold them.',
  },
  {
    title: 'Anthropic partnership — not just API access',
    desc: 'The Claude Partner Network launched March 2026. Anthropic selected approximately 100 companies worldwide — including Accenture, Cognizant, and Deloitte. StratAI joined in June 2026 and is one of the first partners in India with a focus on manufacturing AI.',
  },
]

export default function ClaudePartnerPage() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      <Hero
        eyebrow="Anthropic Claude Partner Network — Select tier"
        title={<>StratAI — Anthropic <span style={{ color: 'var(--orange)' }}>Claude Partner Network member.</span></>}
        intro="StratAI is a member of the Anthropic Claude Partner Network, delivering Claude-based AI consulting services and implementation for mid-market manufacturing companies in India. Claude training and implementation are open to any industry."
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Btn href="/free-ai-audit/">Book your free AI audit</Btn>
          <Btn href="https://www.anthropic.com/news/services-track-partner-hub" ghost external>About the Claude Partner Network →</Btn>
        </div>
      </Hero>

      <Section eyebrow="Partner criteria met" title="What Select tier means.">
        <div className="cg">
          {REQUIREMENTS.map(r => <InfoCard key={r.num} kicker={r.num} title={r.label} text={r.desc} foot="Met" />)}
        </div>
      </Section>

      <Section bg="var(--bg2)" eyebrow="Qualifying deployments" title="Live in production. Not in a deck.">
        <div className="cg">
          {DEPLOYMENTS.map(d => <InfoCard key={d.client} title={d.client} text={d.sector} points={d.systems} foot="In production" />)}
        </div>
      </Section>

      <Section eyebrow="Why it matters" title="Four things the credential proves.">
        <div className="cg cg-text">
          {CREDENTIAL.map(c => <InfoCard key={c.title} title={c.title} text={c.desc} />)}
        </div>
      </Section>

      <AuditCta
        title="Work with one of India's first Claude partners for manufacturing."
        text="Start with a free half-day audit. We identify 3–5 high-value AI use cases specific to your manufacturing business — no fee, no commitment."
        secondary={{ href: '/solutions/', label: 'Our AI Advantage Systems' }}
      />
    </div>
  )
}
