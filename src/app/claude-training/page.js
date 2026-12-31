import { withSocial } from '@/lib/seo'
import { AuditCta, Btn, Hero, InfoCard, JsonLd, Section, wrap } from '@/components/pages/blocks'
import { breadcrumbSchema, webPageSchema, faqSchema } from '@/lib/schema'
import { SOLUTIONS_CSS } from '@/components/solutions/styles'
import TrainingSyllabus from '@/components/sections/TrainingSyllabus'

export const metadata = withSocial({
  title: { absolute: 'Claude AI Training for Corporate Teams — India | StratAI™' },
  description: 'Instructor-led Claude AI training for teams across any industry in India. Six modules, principles-first, practice throughout. Minimum 20% productivity gain guaranteed.',
}, '/claude-training/')

const MODULES = [
  {
    tab: 'Foundation',
    duration: '~60 min · all industries',
    title: '15 principles of effective AI use',
    desc: 'Before tools, mindset. These principles form the backbone of the programme: the mental model that makes everything else stick.',
    points: [
      { num: '01', title: 'Don’t prompt AI, let AI prompt you', sub: 'Conversation leads to insight.' },
      { num: '02', title: 'Iterate', sub: 'No output is final. Refinement is the workflow.' },
      { num: '03', title: 'Make quality objective', sub: 'Define good before you start.' },
      { num: '04–15', title: '+ 12 more principles', sub: 'Compute leverage, creativity, execution.' },
    ],
    outcome: 'A mental model for AI use that applies to every task, every day, in any industry or function. This is the layer that makes the rest of the training stick.',
  },
  {
    tab: 'Module 1',
    duration: '~20 min',
    title: 'Claude interface orientation',
    desc: 'Getting your team oriented in Claude, fast. What to use, when and why.',
    points: [
      { title: 'Chat vs Projects vs Cowork vs Claude Code: when to use which' },
      { title: 'Model selection: Sonnet vs Haiku vs Opus' },
      { title: 'Context windows, memory, session boundaries' },
      { title: 'Setting up personal and shared project workspaces' },
    ],
    outcome: 'Confident navigation of Claude across all modes. No more fumbling with settings or picking the wrong model.',
  },
  {
    tab: 'Module 2',
    duration: '~40 min',
    title: 'Projects & knowledge management',
    desc: 'How to make Claude remember what matters and reuse it across your team.',
    points: [
      { title: 'Creating Projects with persistent instructions: set once, reuse forever' },
      { title: 'Uploading documents and data as project knowledge' },
      { title: 'Prompt patterns for consistent output at scale' },
      { title: 'Hallucination risks in knowledge retrieval: detect and mitigate' },
    ],
    outcome: 'Shared Claude Projects your team uses daily, with persistent instructions that eliminate repetitive setup.',
  },
  {
    tab: 'Module 3',
    duration: '~35 min',
    title: 'Hallucination management & accuracy',
    desc: 'Why Claude gets things wrong, and how to stop it happening in your team’s work.',
    points: [
      { title: 'Why LLMs hallucinate: the mechanics, not just the risk' },
      { title: 'Grounding Claude in your data with source-referencing prompts' },
      { title: 'System prompts and boundary instructions for faithful outputs' },
      { title: 'Red flags checklist: what to always verify before sending' },
    ],
    outcome: 'A practical checklist and prompt patterns that reduce hallucination risk across every deliverable.',
  },
  {
    tab: 'Module 4',
    duration: '~50 min',
    title: 'Data analysis & Claude Code',
    desc: 'Turn business questions into data answers without writing code.',
    points: [
      { title: 'Natural language → code: queries from business questions' },
      { title: 'Upload data files and ask analytical questions without coding' },
      { title: 'Connecting Claude to live data via Google Sheets and databases' },
      { title: 'Interpreting outputs: summaries, trends, index values' },
    ],
    outcome: 'The ability to analyse data files and answer business questions in minutes, without needing an analyst.',
  },
  {
    tab: 'Module 5',
    duration: '~55 min',
    title: 'MCP servers, plugins & connectors',
    desc: 'How Claude connects to the tools your team already uses, pulling live data in real time.',
    points: [
      { title: 'What MCP is: how Claude connects to external tools and data sources' },
      { title: 'Key connectors: Google Drive, Sheets, Notion, Slack, web search' },
      { title: 'Live demo: Claude pulling live data and surfacing trends' },
      { title: 'Security and access control: what to share, what not to connect' },
    ],
    outcome: 'A connected Claude that talks to your existing tools, reducing context-switching and becoming part of your workflow.',
  },
  {
    tab: 'Module 6',
    duration: '~50 min',
    title: 'Cowork agents & scheduled tasks',
    desc: 'Claude workflows that run on a schedule and deliver outputs without manual prompting.',
    points: [
      { title: 'Introduction to Cowork: multi-step agentic tasks beyond chat' },
      { title: 'Building synthesis agents: brief → themes → deliverable draft' },
      { title: 'Scheduled tasks: weekly summaries, auto-digests, alerts' },
      { title: 'Guardrails: when to supervise vs when to let it run' },
    ],
    outcome: 'At least one automated Claude workflow running for your team, generating outputs on a schedule without manual prompting.',
  },
  {
    tab: 'Your industry module',
    badge: 'Built for your industry · any sector',
    title: 'The last module is yours.',
    desc: "Built entirely around your industry, your team's actual deliverables, and your real workflows. This is what makes StratAI training different from every other programme.",
    points: [
      { title: 'Organisation-level: standardised templates, shared project workspaces' },
      { title: 'Department-level: use-case mapping to your actual output types' },
      { title: 'Individual-level: role-specific prompt patterns for the next morning' },
    ],
    outcome: 'Ready-to-use Claude workflows for your specific industry. Your team doesn’t need to figure out the application, because we have already mapped it.',
    cta: true,
  },
]

const FAQS = [
  {
    q: 'What productivity gain can we realistically expect?',
    a: 'A minimum 20% improvement in daily productivity, with rigorous application of the trained principles. StratAI\'s own consulting teams consistently see 40% and above. These gains are not one-time; they compound daily across every trained employee. The training pays back many times over in the first month alone.',
  },
  {
    q: 'Is this training relevant for our industry?',
    a: 'Yes. Claude training is industry-agnostic. The core modules apply across manufacturing, consulting, research, retail, healthcare, and services. The final module is customised entirely to your industry and your team\'s actual workflows.',
  },
  {
    q: 'How is this different from a generic AI training course?',
    a: 'StratAI is an Anthropic Registered Partner, not a generic training provider. We deploy Claude across 12+ organisations today. The training is built from what we implement, troubleshoot and improve in production. The final module is customised to your industry, so your team leaves with workflows they can use the next morning.',
  },
  {
    q: 'Does our team need any technical background?',
    a: 'No. The programme is designed for professionals across all functions: research, strategy, operations, sales and management. It has been delivered successfully to teams with zero prior AI experience.',
  },
  {
    q: 'What do participants need to attend?',
    a: 'Each participant needs a Claude paid account. Full setup guidance is provided before the programme begins. If budget is a constraint, one account can be shared across a small group during the session.',
  },
  {
    q: 'Can this be delivered in person?',
    a: 'Yes. Default format is online, live, instructor-led. In-person delivery is available. Trainer travel and accommodation are charged at actuals, additional to the training fee.',
  },
  {
    q: 'What happens after training?',
    a: 'The training is a standalone programme. Teams that want AI advantage at department or organisation level, with embedded workflows, custom agents and systematic productivity gains, can explore StratAI’s Claude implementation service.',
  },
]

const STATS = [
  { val: '20%+', label: 'Minimum productivity gain', sub: 'Guaranteed with rigorous application' },
  { val: '40%+', label: 'Gains in StratAI teams', sub: 'These gains compound daily' },
  { val: '3–5×', label: 'Faster first drafts', sub: 'Reports, decks and analysis in any function' },
  { val: 'Day 1', label: 'Ready to apply', sub: 'Every module maps to real workflows' },
]

const GENERIC = ['Generic concepts, not your workflows', 'Measured in hours delivered', "Trainers who teach tools they don't implement", 'Productivity gains left to chance after the session', 'No change management, so adoption is assumed']
const STRATAI = ['Final module customised to your industry and use cases', 'Measured in productivity gains (minimum 20%)', 'Implementers who train, not trainers who talk', '15 principles that make adoption stick from Day 1', 'Practice-based self-learning approach built in']

const WHY = [
  { num: '01', title: 'Business-first approach', desc: 'Our founders come from business strategy and consulting. We design training the way a business thinks: outcomes, adoption and ROI first.' },
  { num: '02', title: 'Principles over tools', desc: "Tools change. Principles don't. We teach the mental models that make you effective with any AI, today and three years from now." },
  { num: '03', title: 'Real-life AI practitioners', desc: 'We are active Claude implementers across 12+ organisations. Everything we teach comes from live production, not from slides or theory.' },
  { num: '04', title: 'Practice-based self-learning', desc: 'You leave with a structured approach to keep getting better on your own. You do not depend on us, and you are not waiting for the next training.' },
  { num: '05', title: 'Industry-agnostic', desc: 'The programme works across manufacturing, consulting, research, retail, healthcare and any other sector, and the final module is always customised to yours.' },
]

const TRAINERS = [
  {
    name: 'Palaniappan SN',
    role: 'Founder, StratAI · Strategy & training lead',
    tags: ['MBA, IIM Bangalore', 'BE, PSG Tech', 'JCI Certified Trainer', 'Toastmasters International', 'Strategy Consultant'],
    desc: 'Brings strategic frameworks and business application thinking to AI adoption. Designs training with P&L impact in mind, not just tool familiarity. Has helped SMEs and mid-market firms apply AI to real business problems.',
    avatar: '/palani.jpeg',
  },
  {
    name: 'Harish Kumaar Anandaraj',
    role: 'AI technical architect & Claude expert, StratAI',
    tags: ['MS, University of South Wales, UK', 'BE, PSG Tech', 'Claude Expert', 'AI Technical Architect'],
    desc: 'Leads all live demonstrations and real-world architecture sessions. Builds and deploys Claude systems for clients daily, so every example in the training comes from live production implementations, not slides.',
    avatar: null,
  },
]

const STEPS = [
  { num: '01', title: 'Reach out', sub: 'Share team size, industry, and goals.' },
  { num: '02', title: 'Brief intake call', sub: '15–20 min. We understand your workflows and goals.' },
  { num: '03', title: 'Customised proposal', sub: 'Syllabus with your industry module + commercial terms.' },
  { num: '04', title: 'Confirm & prepare', sub: 'Confirm dates and count. We handle all logistics.' },
  { num: '05', title: 'Live training', sub: 'Two sessions. 3.5 hours. Working Claude habits.' },
]

export default function ClaudeTrainingPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ path: '/claude-training/', name: 'Claude AI training for corporate teams in India', description: 'Instructor-led Claude AI training for teams across any industry in India. Six modules, principles-first, practice throughout.', type: 'WebPage', dateModified: '2026-12-21' }), breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Claude training', url: '/claude-training/' }]), faqSchema(FAQS.map(f => ({ question: f.q, answer: f.a })))]} />
    <div className="sp" style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <style dangerouslySetInnerHTML={{ __html: SOLUTIONS_CSS }} />

      <Hero dark
        title={<>The highest-ROI learning initiative your organisation can run <span style={{ color: 'var(--orange-lg)' }}>right now.</span></>}
        intro="Instructor-led Claude AI training for teams in any industry in India. The content comes from what we implement for 12+ organisations, so your team learns workflows it can use from the first day."
      >
        <p style={{ fontSize: 'var(--fs-card)', color: '#fff', fontWeight: 600, margin: '0 0 28px' }}>
          Minimum guaranteed productivity improvement: 20%.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Btn href="/contact/">Get training for your team</Btn>
          <Btn href="#syllabus" ghost dark>View the syllabus →</Btn>
        </div>
      </Hero>

      <section style={{ background: 'var(--bg2)', padding: 'var(--sec-y-sm) 0', borderBottom: '1px solid var(--border)' }}>
        <div style={wrap}>
          <div className="cg">
            {STATS.map(st => (
              <div key={st.label} style={{ padding: '24px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-stat)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, color: 'var(--orange-ink)', marginBottom: '8px' }}>{st.val}</div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginBottom: '4px' }}>{st.label}</div>
                <div style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: 1.5 }}>{st.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section eyebrow="The difference" title={<>Most AI training ends at the slide deck.<br />We begin there.</>}>
        <div className="cg">
          <InfoCard kicker="Generic AI training" title="What you usually get" points={GENERIC} bullet="✕" bulletColor="var(--text3)" />
          <InfoCard kicker="StratAI Claude training" title="What you get with us" points={STRATAI} bullet="✓" bulletColor="var(--ok)" active />
        </div>
      </Section>

      <Section id="syllabus" bg="var(--bg2)" eyebrow="Programme syllabus" title="Six modules. Principles first. Practice throughout."
        lead="Two live instructor-led sessions · 3.5 hours total · Industry-agnostic · Customised final module for your team.">
        <TrainingSyllabus modules={MODULES} />
      </Section>

      <Section eyebrow="Why StratAI" title={<>Implementers who train.<br />Not trainers who talk.</>}>
        <div className="cg cg-text">
          {WHY.map(w => <InfoCard key={w.num} kicker={w.num} title={w.title} text={w.desc} />)}
        </div>
      </Section>

      <Section bg="var(--bg2)" eyebrow="Your trainers" title="Two practitioners. Not two presenters."
        lead="Every session delivered by the same people who implement Claude for clients today.">
        <div className="cg">
          {TRAINERS.map(t => (
            <div key={t.name} style={{ display: 'flex', flexDirection: 'column', padding: '26px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', marginBottom: '18px', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {t.avatar
                  ? <img src={t.avatar} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--text)' }}>{t.name[0]}</span>}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text)', margin: '0 0 4px' }}>{t.name}</h3>
              <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--orange-ink)', marginBottom: '16px' }}>{t.role}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                {t.tags.map(tag => (
                  <span key={tag} style={{ fontSize: '13px', color: 'var(--text2)', border: '1px solid var(--border)', borderRadius: 'var(--r-pill)', padding: '4px 12px' }}>{tag}</span>
                ))}
              </div>
              <p style={{ fontSize: '15px', color: 'var(--text2)', lineHeight: 1.6, margin: 0 }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="How it works" title="From first message to first day of productivity gains."
        lead="A simple process. We handle the preparation, and your team shows up ready to learn.">
        <div className="cg">
          {STEPS.map((st, i) => <InfoCard key={st.num} kicker={'Step ' + st.num} title={st.title} text={st.sub} active={i === 0} />)}
        </div>
      </Section>

      <section style={{ background: 'var(--bg2)', padding: 'var(--sec-y) 0', borderBottom: '1px solid var(--border)' }}>
        <div style={wrap}>
          <div className="sp-faq">
            <span className="sp-eyebrow">Frequently asked questions</span>
            <h2 className="sp-h2">What teams ask before booking.</h2>
            <div style={{ marginTop: '32px' }}>
              {FAQS.map(f => (
                <div className="sp-faq-i" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AuditCta
        title="Your team could be 20% more productive by next week."
        text="Reach out with your team size, industry, and goals. We'll send a customised proposal within one working day."
        primary={{ href: '/contact/', label: 'Get training for your team' }}
        secondary={{ href: '/claude-implementation/', label: 'See Claude implementation' }}
      />
    </div>
    </>
  )
}
