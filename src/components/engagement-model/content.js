// Copy for /engagement-model/ (How we work), taken from "How we work — stratai.io engagement-model.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data, CTA plan), not page content:
// see app/engagement-model/page.js.
// Shortened because the PDF marks it [CONFIRM policy]:
//  - the FAQ "Can we stop after the audit or the deep dive?": the part saying the deep-dive roadmap is the client's to act on whether
//    or not they continue is left out; what remains is already said on the page (the audit carries no commitment; you see the result
//    of each stage before committing to the next).
// The anchors on the stage sections (free-audit, deep-dive, prioritisation, build-retainer, measure-expand) are used by the
// "How we work" menu in src/lib/nav.js, so they stay.

export const PHONE_DISPLAY = '+91 89253 13148'
export const PHONE_TEL = 'tel:+918925313148'
export const WHATSAPP = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20half-day%20AI%20audit.'

export const META = {
  title: 'AI Implementation Roadmap Consultant: How We Work | StratAI',
  description: 'How StratAI turns an AI implementation roadmap into P&L results: free half-day audit, 1-month deep dive, then build and retainer. First results from month 4, P&L impact within 6 months.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

const post = slug => `/blog/${slug}/`

export const HERO = {
  sub: 'How StratAI works as your AI implementation roadmap consultant, from free audit to results you can measure.',
  flow: 'Free half-day audit → 1-month deep dive → management prioritisation → build and retainer → measure and expand.',
  flow2: ' No experiments. Only outcomes: first results from month 4, typically visible in your P&L within 6 months.',
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Strategy & Growth (MBA, IIM Bangalore)',
}

// The 6-Month P&L Horizon card in the hero. h = bar height in %, tone: grey (diagnose and build), peach (adoption), orange (results).
export const HORIZON = {
  title: 'The 6-Month P&L Horizon',
  tag: 'ILLUSTRATIVE',
  alt: 'The 6-month P&L horizon, illustrative: months 1 to 3 diagnose, design and build; months 4 and 5 adoption and early signals; month 6 onward P&L results.',
  bars: [
    { m: 'M1', l: 'Diagnose', h: 30, tone: 'g' },
    { m: 'M2', l: 'Design', h: 30, tone: 'g' },
    { m: 'M3', l: 'Build', h: 30, tone: 'g' },
    { m: 'M4', l: 'Adopt', h: 46, tone: 'p' },
    { m: 'M5', l: 'Early signals', h: 68, tone: 'p2' },
    { m: 'M6+', l: 'P&L results', h: 100, tone: 'o' },
  ],
  legend: [['g', 'Months 1–3 · diagnose & build'], ['p', '4–5 · adoption'], ['o', '6+ · results']],
}

export const GLANCE = {
  eyebrow: 'At a glance',
  h2: 'How does an AI engagement with StratAI work?',
  p: 'Five stages. Two are free. You see the result of each before committing to the next.',
  head: ['Stage', 'Duration', 'Fee', 'You get'],
  rows: [
    ['01', 'Free AI audit', 'Half a day', 'Free', '3–5 use cases ranked by P&L impact'],
    ['02', 'Deep dive', '1 month', 'Paid', 'Full AI implementation roadmap'],
    ['03', 'Management prioritisation', 'Leadership session', 'Free', 'First system and retainer scope agreed'],
    ['04', 'Build & roll out', 'Months 2–5', 'Retainer', 'A working, adopted AI system'],
    ['05', 'Measure & expand', 'Month 4 onward', 'Retainer', 'P&L impact tracked; System 2 planned'],
  ],
}

// A piece of text is a plain string, or [label, href] for a link.
export const ROADMAP = {
  h2: 'What is an AI implementation roadmap?',
  lead: 'An AI implementation roadmap is a sequenced plan of which AI systems to build, in what order, with what data, people and P&L targets, agreed by management before any build starts.',
  p: ['It is the output of our deep dive. Read the ', ['AI implementation roadmap for manufacturing IT teams', post('ai-implementation-roadmap-manufacturing-it-teams')], ' and ', ['AI implementation strategy', post('ai-implementation-strategy-manufacturing')], '. Already have an AI pilot that went quiet? See ', ['AI pilot to production', '/services/ai-pilot-to-production/'], '.'],
  card: {
    h3: 'What a StratAI roadmap contains',
    items: [
      ['AI use cases ranked by P&L impact and effort'],
      ['Build sequence across the five ', ['AI Advantage Systems', '/solutions/']],
      ['Data plan: what exists, what to capture, what to clean'],
      ['P&L targets and baseline for each system'],
      ['Change plan: champions, training and adoption metrics'],
    ],
  },
}

export const JOURNEY = {
  eyebrow: 'The engagement journey',
  h2: 'The 5 stages of our AI engagement model',
  p: 'What happens, what you get and what you decide at each stage.',
}

export const STAGES = [
  {
    id: 'free-audit', kicker: 'Stage 1 of 5 · Free · half a day', h3: 'Free AI audit', sample: 'audit',
    lead: 'We spend half a day with your leadership and operations teams. No fee, no commitment. You get 3–5 AI use cases specific to your business, ranked by P&L impact.',
    bullets: [
      'Leadership briefing: business model, operations, strategic priorities',
      'Operations walkthrough: where the friction lives, not where management assumes it does',
      'Data maturity assessment: what data exists, where it lives, what is ready',
      'Shortlist of 3–5 AI use cases ranked by P&L impact',
    ],
    outcome: 'A clear picture of where AI can create advantage, before spending a rupee.',
    cta: ['Book your free AI audit →', '#audit', 'solid'], decision: 'Continue to the deep dive?',
    more: ['Read what happens in the free audit', '/free-ai-audit/'],  },
  {
    id: 'deep-dive', kicker: 'Stage 2 of 5 · Paid · 1 month', h3: 'Deep dive: AI implementation consulting', sample: 'gantt',
    lead: 'We go deep into processes, data, systems and people, then present findings and a full AI implementation roadmap to management at month-end.',
    bullets: [
      'Floor-level process observation: how work happens',
      'Data audit across ERP, MES and spreadsheets: quality, completeness, access',
      'Stakeholder interviews across management and frontline teams',
      'Full AI implementation roadmap with P&L impact projections',
    ],
    outcome: 'A complete AI Advantage System recommendation: which systems, in which order, with which P&L outcomes.',
    cta: ['Ask for a deep-dive proposal →', '#audit', 'solid'], decision: 'Agree what to build first?',
  },
  {
    id: 'prioritisation', kicker: 'Stage 3 of 5 · Free · leadership session', h3: 'Management prioritisation', sample: 'prioritise',
    lead: 'Based on management’s priorities, we agree which AI Advantage System to build first. That decision sets the retainer scope.',
    bullets: [
      'Findings and recommendations presented to leadership',
      'Discussion: which P&L lever matters most right now',
      'Agreement on the first AI Advantage System',
      'Retainer scope with clear deliverables and P&L targets',
    ],
    outcome: 'A shared commitment on what to build, in what sequence, and what success looks like in numbers.',
    cta: ['See the five AI Advantage Systems →', '/solutions/', 'line'], decision: 'Start the build?',
  },
  {
    id: 'build-retainer', kicker: 'Stage 4 of 5 · Retainer · months 2–5', h3: 'Build, integrate & roll out', sample: 'rollout',
    lead: 'We design the architecture, configure the technology, integrate with your systems and roll out with your teams through structured change management.',
    bullets: [
      'Use-case refinement and P&L target confirmation',
      'AI systems architecture: data flows, integrations, change plan',
      'Pilot built and tested against your real production data',
      'Phased rollout with your teams: adoption, not just deployment',
    ],
    outcome: 'A working, tested and adopted AI system, used by your people on your data, with impact tracked from day one.',
    cta: ['Explore our AI services →', '/services/', 'line'], decision: 'Expand to the next system?',
  },
  {
    id: 'measure-expand', kicker: 'Stage 5 of 5 · Retainer · month 4 onward', h3: 'Measure, improve & expand', sample: 'plimpact',
    lead: 'We track P&L impact against the metrics agreed in month 2, improve the system every month, and start designing System 2 once System 1 delivers.',
    bullets: [
      'KPI dashboards tracking agreed P&L metrics',
      'Monthly management reviews on performance and next iterations',
      'Continuous improvement from what the production data shows',
      'Expansion planning: System 2 designed as System 1 delivers',
    ],
    outcome: 'Compounding AI advantage: each system builds on the last.',
    cta: ['How we measure AI success →', post('how-to-measure-ai-success-manufacturing'), 'line'], decision: null,
  },
]

export const RETAINER = {
  eyebrow: 'Why long-term retainer?',
  h2: 'Why a retainer instead of a fixed-price AI project?',
  lead: 'AI does not create advantage in a 3-month project.',
  lead2: ' A retainer is not a pricing choice; it is what the model requires.',
  p: ['A vendor on a fixed-cost project is paid to deliver the scope. A partner on a retainer is paid to deliver the outcome. Those are not the same thing. See ', ['why most CXOs never see AI in the P&L', post('ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl')], '.'],
  head: ['', 'Fixed-price project', 'StratAI retainer'],
  rows: [
    ['Incentive', 'Deliver the agreed scope', 'Deliver the P&L outcome'],
    ['Ends when', 'The project is handed over', 'The system is used and measured'],
    ['Adoption', 'Your team’s problem', 'Managed with your team'],
    ['When data changes', 'Change request', 'Improved every month'],
    ['Next system', 'New tender', 'Designed as System 1 delivers'],
  ],
}

export const TIMELINE = {
  eyebrow: 'Timeline',
  h2: 'How long does AI implementation take to show results?',
  lead: 'Meaningful P&L impact needs about six months:',
  p: ' months 1–3 to diagnose and build, months 4–5 for adoption and early signals, and month 6 onward for visible financial results.',
  p2: ['This dip-then-rise pattern is the productivity J-curve. Read ', ['the AI factory and the J-curve in India', post('future-ai-factory-productivity-jcurve-india')], '.'],
}

export const CHANGE = {
  eyebrow: 'Change management',
  h2: 'How do we manage AI change on the shop floor?',
  items: [
    ['Champions:', ' one owner in management and one on the floor for each system'],
    ['Frontline first:', ' operators help shape the tool before rollout'],
    ['Phased rollout:', ' one line or team at a time'],
    ['Adoption metrics:', ' usage tracked alongside P&L metrics'],
  ],
  p: ['Read ', ['how to choose your AI champion', post('ai-transformation-manufacturing-champion-selection')], ' and ', ['why culture decides AI success', post('ai-consulting-services-culture-manufacturing')], '.'],
}

export const NEED = {
  eyebrow: 'Your side',
  h2: 'What do we need from your company?',
  p: ['Less than most expect. Not sure you’re ready? Read ', ['5 AI readiness questions', post('ai-readiness-for-manufacturing-companies-5-questions')], ' or the ', ['data readiness framework', post('manufacturing-ai-data-readiness-framework')], '.'],
  items: [
    ['Leadership time', 'Half a day for the audit, then a monthly review.'],
    ['An internal champion', 'One person who owns the first system.'],
    ['Access to data', 'ERP, spreadsheets, machine or CRM data. Read access is enough to start.'],
    ['Your teams on the floor', 'For walkthroughs, interviews and the rollout.'],
  ],
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'Engagements that reached the P&L',
  cases: [
    { sample: 'buying', tag: 'Garment buying house · Tirupur', h: 'From shop floor to P&L impact', href: '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/' },
    { sample: 'domain', tag: 'Consumer medical devices', h: 'The domain-first principle in AI transformation', href: '/case-studies/domain-first-principle-ai-transformation/' },
  ],
  quote: 'Their deep understanding of business processes is unmatched. Stratai.io brings clarity and execution that SMEs can truly rely on.',
  by: 'Bharath', byRole: 'Head of Projects · Kovai Pazhamudhir Nilayam',
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI implementation roadmap and engagement: common questions',
  items: [
    { q: 'What does an AI implementation roadmap consultant do?', a: ['An AI implementation roadmap consultant studies your operations and data, ranks AI use cases by business impact, and builds a sequenced plan to implement them. StratAI also builds and runs the systems on the roadmap.'] },
    { q: 'How does StratAI’s AI engagement model work?', a: ['Five stages: a free half-day audit, a paid 1-month deep dive, a free management prioritisation session, a build and retainer phase, and ongoing measurement and expansion.'] },
    { q: 'Is the AI audit really free?', a: ['Yes. The half-day audit has no fee and no commitment. You leave with 3–5 AI use cases ranked by P&L impact.'] },
    { q: 'How much does the deep dive cost?', a: ['The deep dive is a paid, 1-month engagement quoted after the free audit. See ', ['AI consulting costs in India', post('ai-consulting-cost-for-manufacturing-india')], '.'] },
    { q: 'How long does AI implementation take?', a: ['Plan for about six months to visible P&L results: months 1–3 to diagnose and build, months 4–5 for adoption, month 6 onward for financial results.'] },
    { q: 'Why do you work on a retainer and not a fixed project?', a: ['Because AI creates advantage over months, not in a 3-month project. A retainer ties our incentive to your outcome rather than to finishing a scope.'] },
    { q: 'Do you run AI pilots?', a: ['Yes, as part of the build stage: each system is piloted against your real production data before a phased rollout. Every pilot is planned with a path to production from the start.'] },
    { q: 'Can we stop after the audit or the deep dive?', a: ['Yes. The audit carries no commitment, and you see the result of each stage before committing to the next.'] },
    { q: 'Who from StratAI works on the engagement?', a: ['The engagement is led by our founding team across strategy, technology and people. ', ['Meet the team', '/about-us/'], '.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Stage 1 · Free · half a day',
  h2: 'Start with the free half-day audit',
  p: 'Tell us where you are today. We’ll come prepared with the right questions for your plant.',
  bullets: ['No fee, no commitment', '3–5 use cases ranked by P&L impact', 'We reply within 1 working day'],
  label: 'Where are you with AI today?',
  options: ['Exploring AI, no plan yet', 'Have ideas, need a roadmap', 'Tried a pilot, stuck before production', 'Ready to build a specific system'],
}

export const NEXT = {
  h2: 'Where to go next',
  items: [
    ['What we build', 'Five AI Advantage Systems →', '/solutions/'],
    ['How we build it', 'AI services →', '/services/'],
    ['Start with strategy', 'AI strategy consulting →', '/services/ai-strategy-consulting/'],
    ['By industry', 'AI for your industry →', '/industries/'],
  ],
}

export const GUIDES = {
  h2: 'Guides on AI implementation in manufacturing',
  items: [
    { tag: 'Roadmap', t: 'AI implementation roadmap for IT teams', slug: 'ai-implementation-roadmap-manufacturing-it-teams' },
    { tag: 'CXO guide', t: 'AI implementation: a CXO’s guide', slug: 'ai-implementation-manufacturing-cxo-guide' },
    { tag: 'Diagnostic', t: 'Inside the AI Advantage diagnostic', slug: 'ai-advantage-diagnostic-manufacturing' },
    { tag: 'Pitfalls', t: 'Problems in AI implementation — and fixes', slug: 'problems-ai-implementation-manufacturing' },
    { tag: 'Measure', t: 'How to measure AI success', slug: 'how-to-measure-ai-success-manufacturing' },
    { tag: 'Don’ts', t: '7 don’ts of AI for manufacturing companies', slug: 'ai-for-manufacturing-companies-7-donts' },
  ],
}
