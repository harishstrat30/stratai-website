import { withSocial } from '@/lib/seo'
import { Hero, Section, Btn, InfoCard, AuditCta } from '@/components/pages/blocks'

export const metadata = withSocial({
  title: { absolute: 'Claude AI Implementation for Organisations — Enterprise & Team Deployments | StratAI™' },
  description: 'Claude AI implementation for organisations that want AI embedded into how work gets done, not just available to use. Custom agents, shared project libraries, automated pipelines.',
}, '/claude-implementation/')

const BENEFITS = [
  {
    num: '01',
    title: 'AI built into workflows',
    desc: 'Claude is embedded into the work itself, not left as a chat tab. We build custom agents, project libraries and automated pipelines that become part of how your team operates every day.',
  },
  {
    num: '02',
    title: 'Measurable productivity gains',
    desc: 'We define the target before we start: time saved per task, output quality improvement, hours recovered per week. Then we track against it, so productivity gains show in your team’s output rather than in a PowerPoint.',
  },
  {
    num: '03',
    title: 'Implementation with change management',
    desc: 'AI that people do not adopt does not work. We embed Claude with the change management needed to make adoption happen instead of assuming it. The goal is behavioural change, not just technical deployment.',
  },
  {
    num: '04',
    title: 'No vendor lock-in',
    desc: 'Your team owns what we build. The prompts, the agents and the project libraries are all documented, transferable and yours. We build for independence, not dependency.',
  },
  {
    num: '05',
    title: 'Practitioner advantage',
    desc: 'We implement Claude across 12+ organisations. What we learn at each one goes into yours: the patterns that work, the failures to avoid and the optimisations we have found.',
  },
  {
    num: '06',
    title: 'Partner network access',
    desc: 'As an Anthropic Registered Partner, we have access to partner-tier resources, guidance, and roadmap visibility that independent implementers do not. Your implementation benefits from this directly.',
  },
]

const LEVELS = [
  {
    level: 'Level 01 · Individual',
    title: 'Personal AI advantage',
    desc: 'For individual contributors and leaders who want Claude deeply embedded in how they work, not just used as a search assistant.',
    points: [
      'Personal prompt libraries built around your actual deliverables',
      'Custom Claude Projects with persistent instructions for recurring workflows',
      'Role-specific agent configurations for research, writing, analysis',
      'MCP connectors wired to your tools: Drive, Notion, Sheets, Slack',
    ],
  },
  {
    level: 'Level 02 · Department',
    title: 'Team-level workflow infrastructure',
    desc: 'For teams that want shared AI infrastructure: standardised outputs, collaborative Claude Projects and embedded review workflows.',
    points: [
      'Shared Claude Projects with team-wide instructions and knowledge bases',
      'Standardised prompt templates for common team outputs',
      'AI-assisted review and quality control for team deliverables',
      'Onboarding and adoption programme for all team members',
    ],
    active: true,
  },
  {
    level: 'Level 03 · Organisation',
    title: 'Organisation-wide AI infrastructure',
    desc: 'For organisations embedding Claude as a permanent operational layer: custom agents, automated pipelines and measurable productivity at scale.',
    points: [
      'Custom Claude agents for specific business functions and workflows',
      'Automated pipelines: brief → draft → review → publish',
      'Claude connected to your ERP, CRM, or operational databases',
      'Governance framework: usage policy, risk guardrails, audit trail',
    ],
  },
]

const WHAT_WE_BUILD = [
  {
    icon: '01',
    title: 'Custom Claude agents',
    desc: 'Role-specific agents with defined personas, knowledge bases and output formats, built for your team’s workflows.',
  },
  {
    icon: '02',
    title: 'Shared project libraries',
    desc: 'Persistent Claude Projects with team-wide instructions, document libraries and standardised prompt templates, usable from Day 1.',
  },
  {
    icon: '03',
    title: 'Automated pipelines',
    desc: 'End-to-end workflows that run without manual prompting: brief to draft, data to summary, trigger to action.',
  },
  {
    icon: '04',
    title: 'Tool & system integrations',
    desc: 'Claude connected to your live data in Google Drive, Notion, Slack, Sheets, your CRM and more, through MCP connectors.',
  },
]

const chip = { display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: 'var(--r-pill)', border: '1px solid rgba(255,255,255,.28)', background: 'rgba(255,255,255,.06)', fontSize: '14px', color: '#fff' }

export default function ClaudeImplementationPage() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      <Hero dark
        eyebrow="Claude AI implementation for enterprise and team deployments"
        title={<>Claude isn’t just a chat tool. In the right hands, it becomes <span style={{ color: 'var(--orange-lg)' }}>infrastructure.</span></>}
        intro="Claude AI implementation for organisations that want AI embedded into how work actually gets done, not just available to use."
      >
        <p style={{ fontSize: 'var(--fs-body)', color: 'rgba(255,255,255,.75)', maxWidth: '720px', lineHeight: 1.65, margin: '0 0 28px' }}>
          We build custom Claude agents, shared project libraries, automated pipelines, knowledge systems and AI review workflows, and embed them in your team. The people who build them run Claude across 12+ organisations today.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '26px' }}>
          <Btn href="/contact/">Talk to us about implementation</Btn>
          <Btn href="/claude-training/" ghost dark>Explore Claude training first →</Btn>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <span style={chip}><span aria-hidden="true" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--orange)' }} />Anthropic Registered Partner</span>
          <span style={chip}>Industry-agnostic · all organisations · all sizes</span>
        </div>
      </Hero>

      <Section dark eyebrow="Claude implementation: key benefits" title={<>What Claude implementation means <span style={{ color: 'var(--orange)' }}>for your organisation.</span></>}>
        <div className="cg">
          {BENEFITS.map(b => <InfoCard key={b.num} dark kicker={b.num} title={b.title} text={b.desc} />)}
        </div>
      </Section>

      <Section eyebrow="Implementation levels" title="We meet you where you are."
        lead="Implementation scaled to your current readiness, from individual power users to full organisational AI infrastructure.">
        <div className="cg">
          {LEVELS.map(lv => <InfoCard key={lv.level} kicker={lv.level} title={lv.title} text={lv.desc} points={lv.points} active={lv.active} />)}
        </div>
      </Section>

      <Section bg="var(--bg2)" eyebrow="What we build" title="The Claude infrastructure your teams will use every day.">
        <div className="cg cg-text">
          {WHAT_WE_BUILD.map(w => <InfoCard key={w.icon} kicker={w.icon} title={w.title} text={w.desc} />)}
        </div>
        <div style={{ marginTop: '28px' }}>
          <Btn href="/claude-solutions/" ghost>See Claude solutions we have built →</Btn>
        </div>
      </Section>

      <Section eyebrow="Anthropic Registered Partner" title="StratAI is one of the first Registered Partners in India."
        lead="Anthropic launched the Claude Partner Network in March 2026, selecting about 100 global firms, including Accenture, Cognizant and Deloitte. StratAI joined in June 2026 and is one of the first partners in India with a focus on manufacturing AI and mid-market implementation.">
        <div className="cg" style={{ marginBottom: '28px' }}>
          {[
            { val: '2', label: 'Qualifying deployments in production' },
            { val: '12+', label: 'AI use cases in production' },
            { val: '90%+', label: 'Client retention rate' },
          ].map(st => (
            <div key={st.label} style={{ padding: '26px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-stat)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, color: 'var(--orange-ink)', marginBottom: '8px' }}>{st.val}</div>
              <div style={{ fontSize: '15px', color: 'var(--text2)' }}>{st.label}</div>
            </div>
          ))}
        </div>
        <Btn href="/claude-partner/" ghost>View the full partner profile →</Btn>
      </Section>

      <AuditCta
        title={<>Stop using Claude like a search box. <span style={{ color: 'var(--orange)' }}>Start using it like infrastructure.</span></>}
        text="Whether you want to start with training or move directly to implementation, we begin with a conversation, not a pitch deck."
        primary={{ href: '/contact/', label: 'Talk to us' }}
        secondary={{ href: '/claude-training/', label: 'Explore Claude training' }}
      />
    </div>
  )
}
