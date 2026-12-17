import { AUDIT_HREF } from '@/lib/nav'

// Copy for /services/ai-strategy-consulting/, taken from "Service — stratai.io services ai-strategy-consulting.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, URL decision, fixes, structured data), not page content:
// see app/services/ai-strategy-consulting/page.js.

export const PHONE_DISPLAY = '+91 89253 13148'
export const PHONE_TEL = 'tel:+918925313148'
export const WHATSAPP = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20half-day%20AI%20audit.'

export const META = {
  title: 'AI Strategy Consulting & AI Transformation Roadmap | StratAI',
  description: 'AI strategy services for manufacturers in India: AI readiness audit, use cases ranked by P&L impact and a transformation roadmap you can build. Free audit.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

const post = slug => `/blog/${slug}/`

export const HERO = {
  eyebrow: 'Service · AI strategy consulting',
  sub: 'AI strategy consulting & transformation roadmaps for manufacturers in India.',
  intro: 'AI strategy services tell you which AI use cases to build first, in what order and with what data — ranked by P&L impact —',
  intro2: 'then our team builds the top one with you.',
  tags: ['Starts with a free half-day audit', 'Use cases ranked by P&L', 'Strategy + build, one team', 'Anthropic Registered Partner'],
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Strategy & Growth (MBA, IIM Bangalore)',
  formEyebrow: 'Free · half a day · no commitment',
  formH: 'Start your AI strategy with a free audit',
}

export const WHAT = {
  left: {
    h2: 'What is AI strategy consulting?',
    lead: 'AI strategy consulting is the work of deciding where AI will create measurable value in a business, which use cases to build first, and what data, systems and people each one needs.',
    p: 'The output is a ranked, costed roadmap — not a list of possibilities. Read ',
    link: ['AI implementation strategy for manufacturing', post('ai-implementation-strategy-manufacturing')],
  },
  right: {
    h2: 'AI strategy vs AI transformation strategy',
    lead: 'An AI strategy picks the first use cases. An AI transformation strategy plans how the whole company moves to AI-native operations — people, processes and technology — over several quarters.',
    p: 'StratAI starts with the first and grows it into the second, one proven system at a time. See the ',
    link: ['AI implementation roadmap for IT teams', post('ai-implementation-roadmap-manufacturing-it-teams')],
  },
}

export const DELIVERABLES = {
  eyebrow: 'Deliverables',
  h2: 'What do AI strategy services deliver?',
  p: 'Four outputs your management team can act on the week you receive them.',
  items: [
    { sample: 'readiness', h: 'AI readiness scorecard', p: 'Where you stand on data, systems, people and leadership.' },
    { sample: 'usecases', h: 'Use cases ranked by P&L', p: '3–5 opportunities with value, effort and data needed.' },
    { sample: 'datamap', h: 'Data & systems map', p: 'What data exists, where it lives, what’s missing.' },
    { sample: 'roadmap', h: '6-month AI roadmap', p: 'Sequenced builds with baseline KPIs agreed up front.' },
  ],
}

export const PROCESS = {
  eyebrow: 'Process',
  h2: 'How does an AI strategy engagement work?',
  p: 'The first four of our five stages. You decide after each one whether to continue.',
  steps: [
    { tag: 'Stage 1 · Half a day · Free', h: 'Free AI audit', p: 'We walk the plant, meet the team and score readiness.', link: 'What the audit covers →', href: '/engagement-model/#free-audit' },
    { tag: 'Stage 2 · 1 month · Paid', h: 'Deep dive', p: 'Processes, data, systems and people studied in detail; baseline agreed.', link: 'Inside the AI Advantage diagnostic →', href: post('ai-advantage-diagnostic-manufacturing') },
    { tag: 'Stage 3 · End of month 1', h: 'Roadmap readout', p: 'Ranked use cases, data plan and 6-month roadmap presented to management.', link: 'How we measure AI success →', href: post('how-to-measure-ai-success-manufacturing') },
    { tag: 'Stage 4 · Retainer', h: 'Build the first system', p: 'We build the top use case and track it against the baseline.', link: 'Our engagement model →', href: '/engagement-model/' },
  ],
}

export const READINESS = {
  eyebrow: 'Readiness',
  h2: 'Is your company ready for an AI strategy?',
  p: 'If you can answer “yes” to three of these five, you are ready to start. If not, the audit shows what to fix first.',
  links: [['AI readiness: 5 questions for manufacturers', post('ai-readiness-for-manufacturing-companies-5-questions')], ['The manufacturing AI data readiness framework', post('manufacturing-ai-data-readiness-framework')]],
  questions: [
    'Do you know which process loses you the most money today?',
    'Is the data for that process captured — even partly?',
    'Is there one owner in management who will champion AI?',
    'Can your ERP or systems share data with another tool?',
    'Will frontline teams have time to adopt a new way of working?',
  ],
}

export const LEADS = {
  eyebrow: 'Where the strategy leads',
  h2: 'Which AI systems does the strategy usually recommend?',
  p: 'Most roadmaps start with one of these five systems, chosen by where your P&L loses most.',
  systems: [
    ['Quality AI', 'Rejections and rework', '/solutions/quality-ai/'],
    ['Throughput AI', 'Downtime and OEE', '/solutions/throughput-ai/'],
    ['Delivery AI', 'Late shipments', '/solutions/delivery-ai/'],
    ['Revenue AI', 'Leads and conversion', '/solutions/revenue-ai/'],
    ['Procurement AI', 'Purchase cost', '/solutions/procurement-ai/'],
  ],
  industryH: 'AI strategy for your industry:',
  industries: [
    ['Textile spinning', '/industries/textile-spinning/'],
    ['Garment manufacturing', '/industries/garment-manufacturing/'],
    ['Jewellery manufacturing', '/industries/jewellery-manufacturing/'],
    ['D2C & FMCG', '/industries/d2c-fmcg-manufacturing/'],
    ['Medical devices', '/industries/medical-devices/'],
  ],
}

export const VENDOR = {
  eyebrow: 'Why StratAI',
  h2: 'How is StratAI different from a strategy-only consultancy?',
  p: ['We don’t charge for decks that sit in a folder. The roadmap is written by the team that will build it. Read ', ['why most CXOs never see AI in the P&L', post('ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl')], '.'],
  head: ['', 'Strategy-only consultancy', 'StratAI'],
  rows: [
    ['Ends with', 'A report', 'A ranked roadmap and the first system built'],
    ['Recommendations', 'Generic AI trends', 'Use cases tied to your P&L lines'],
    ['Data', 'Assumed', 'Mapped and scored'],
    ['After the report', 'Engagement ends', 'Retainer until results show'],
    ['Industry focus', 'Any', 'Mid-market manufacturing'],
  ],
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'AI strategies that became working systems',
  link: 'Read the case study →',
  items: [
    { tag: 'Consumer medical devices', h: 'The domain-first principle in AI transformation', href: '/case-studies/domain-first-principle-ai-transformation/' },
    { tag: 'Garment buying house · Tirupur', h: 'From shop-floor strategy to P&L impact', href: '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/' },
  ],
  quote: 'Their deep understanding of business processes is unmatched. Stratai.io brings clarity and execution that SMEs can truly rely on.',
  by: 'Bharath', byRole: 'Head of Projects · Kovai Pazhamudhir Nilayam',
}

export const TEAM = {
  h: 'Who leads your AI strategy',
  // fills the right side of the row: the two leads, then a prompt to meet them in the free audit
  cta: { h: 'Meet them in a free half-day audit', p: 'They join the plant visit and present the ranked use cases. No fee, no commitment.', label: 'Book your free AI audit →', href: AUDIT_HREF },
  members: [
    { key: 'palani', name: 'Palaniappan SN', role: 'Strategy & Growth · MBA, IIM Bangalore', photo: '/team/palani-avatar.webp' },
    { key: 'harish', name: 'Harish Kumaar Anandaraj', role: 'AI Tech Strategist · MS, University of South Wales', photo: '/team/harish-avatar.webp' },
  ],
}

// An answer is a list of pieces: text, or [label, href] for a link.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI strategy consulting: common questions',
  items: [
    { q: 'What is AI strategy consulting?', a: ['It is deciding where AI will create measurable value in your business, which use cases to build first, and what data, systems and people each needs — delivered as a ranked roadmap.'] },
    { q: 'What do AI strategy services include?', a: ['An AI readiness scorecard, 3–5 use cases ranked by P&L impact, a data and systems map, and a 6-month roadmap with baseline KPIs.'] },
    { q: 'How much does AI strategy consulting cost in India?', a: ['The first half-day audit is free. The deep dive and roadmap are quoted after the audit. See ', ['AI consulting cost for manufacturers in India', post('ai-consulting-cost-for-manufacturing-india')], '.'] },
    { q: 'How long does an AI strategy take?', a: ['About one month after the free audit: the deep dive ends with a roadmap readout to management.'] },
    { q: 'What is an AI transformation strategy?', a: ['A plan to move the whole company to AI-native operations across people, processes and technology. StratAI builds it one proven system at a time, starting from the AI strategy.'] },
    { q: 'Are you an AI transformation agency or a consultancy?', a: ['Both: we set the strategy and build the systems, then stay on retainer until results show in your P&L.'] },
    { q: 'Do we need clean data before starting?', a: ['No. The strategy maps what you have and what to capture. Read ', ['data capture for AI transformation', post('manufacturing-data-capture-ai-transformation')], '.'] },
    { q: 'Is StratAI the same as Strats360 or Stratevia?', a: ['No. StratAI (stratai.io) is run by Stratworks Consulting LLP, Coimbatore, and is not affiliated with Strats360 Technolabs, Stratevia or other similarly named companies.'] },
  ],
}

// The PDF shows a "Main goal" field with no options listed; these are plain starting points for the strategy conversation.
export const AUDIT = {
  eyebrow: 'Free · half a day',
  h2: 'Get your AI strategy started this month',
  p: 'Book the free audit. You leave with a readiness score and the first use cases worth building.',
  label: 'Main goal',
  options: ['Not sure yet', 'Decide where AI pays back first', 'Get a roadmap for management', 'Pick the first use case to build', 'Plan company-wide AI transformation'],
  notesLabel: 'What should the strategy answer?',
}

export const GUIDES = {
  h2: 'Guides on AI strategy and transformation',
  p: 'Read these before you plan an AI budget.',
  items: [
    { tag: 'Strategy', t: 'AI implementation strategy for manufacturing', slug: 'ai-implementation-strategy-manufacturing' },
    { tag: 'CXO guide', t: 'AI implementation: a CXO’s guide', slug: 'ai-implementation-manufacturing-cxo-guide' },
    { tag: 'Don’ts', t: '7 don’ts of AI for manufacturing companies', slug: 'ai-for-manufacturing-companies-7-donts' },
    { tag: 'Champions', t: 'Choosing your AI transformation champion', slug: 'ai-transformation-manufacturing-champion-selection' },
    { tag: 'Value', t: 'The energy-to-value equation of AI transformation', slug: 'ai-transformation-energy-to-value-equation' },
    { tag: 'Mindset', t: 'The AI-everywhere mindset', slug: 'ai-everywhere-mindset-manufacturing-problems' },
  ],
}

export const OTHERS = {
  h2: 'Other AI services that follow the strategy',
  links: [
    ['Zoho CRM AI', '/services/zoho-crm-ai/'],
    ['AI marketing automation', '/services/marketing-automation/'],
    ['E-commerce AI', '/services/ecommerce-ai/'],
    ['Claude training', '/claude-training/'],
  ],
  back: ['← All AI services', '/services/'],
}
