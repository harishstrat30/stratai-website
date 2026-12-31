// Copy for the Services hub (/services/), taken from "Services hub — stratai.io services.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, fixes, structured data), not page content: see app/services/page.js.

export const PHONE_DISPLAY = '+91 89253 13148'
export const PHONE_TEL = 'tel:+918925313148'
export const WHATSAPP = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20half-day%20AI%20audit.'

export const META = {
  title: 'AI Consulting & Implementation Services in India | StratAI',
  description: 'AI strategy, Zoho CRM AI, marketing and e-commerce AI for manufacturers in India. Built in Coimbatore. Free half-day AI audit.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

export const HERO = {
  sub: 'AI strategy, development and implementation services for manufacturers in India.',
  intro: 'offers five AI services (strategy, Zoho CRM AI, HR AI, marketing automation and e-commerce AI), delivered by one Coimbatore team from roadmap to a system your people use every day.',
  askH: 'What do you need help with?',
  chips: [
    ['I need an AI roadmap', '#ai-strategy-consulting'],
    ['Build AI agents on our ERP', '#autonomous-agent-systems'],
    ['Make our SOPs searchable', '#knowledge-architecture'],
    ['Get more from Zoho CRM', '#zoho-crm-ai'],
    ['Predict absences and attrition', '#hr-ai'],
    ['Rescue a stuck AI pilot', '#ai-pilot-to-production'],
    ['Automate WhatsApp & email', '#marketing-automation'],
    ['Grow Amazon / Shopify sales', '#ecommerce-ai'],
  ],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  formEyebrow: 'Free · half a day · no commitment',
  formH: 'Get 3–5 AI use cases ranked for your business',
}

export const WHAT = {
  h2: 'What do AI consulting services include?',
  lead: 'AI consulting services help a company decide where AI creates value, then design, build and run the system that delivers it.',
  p: 'At StratAI every service follows the same four phases of work, so strategy never gets separated from delivery.',
  see: ['See ', ['what AI consulting services deliver in manufacturing', '/blog/ai-consulting-services-for-manufacturing-what-they-deliver/'], '.'],
  stages: [
    ['01', 'Strategy', 'Use cases ranked by P&L impact'],
    ['02', 'Architecture', 'Data, integration and adoption blueprint'],
    ['03', 'Configuration', 'Models, tools and ERP/MES/PLC integration tested on live data'],
    ['04', 'Implementation', 'Rollout, adoption and optimisation until it shows in the P&L'],
  ],
}

const post = slug => `/blog/${slug}/`
const SOL = {
  all: ['All five AI Advantage Systems', '/solutions/'],
  quality: ['Quality AI', '/solutions/quality-ai/'],
  delivery: ['Delivery AI', '/solutions/delivery-ai/'],
  revenue: ['Revenue AI', '/solutions/revenue-ai/'],
  procurement: ['Procurement AI', '/solutions/procurement-ai/'],
  throughput: ['Throughput AI', '/solutions/throughput-ai/'],
}

export const COMPARE = {
  eyebrow: 'Compare',
  h2: 'Which AI service do you need?',
  p: 'Match your problem to a service. Not sure? The free audit decides with you.',
  head: ['Service', 'Choose it when', 'You get', 'Powers solution'],
  rows: [
    ['AI strategy consulting', 'ai-strategy-consulting', 'You don’t know where to start', 'Ranked AI roadmap', 'All five systems'],
    ['Autonomous agent systems', 'autonomous-agent-systems', 'Work is stuck in email, Excel and ERP screens', 'AI agents running on your ERP', 'Delivery · Procurement AI'],
    ['Manufacturing knowledge architecture', 'knowledge-architecture', 'Answers live in people’s heads and old files', 'Searchable AI knowledge base', 'Quality · Revenue AI'],
    ['Zoho CRM AI', 'zoho-crm-ai', 'Leads slip, follow-up is manual', 'AI-scored Zoho pipeline', 'Revenue AI'],
    ['HR AI', 'hr-ai-for-manufacturing', 'Absences and attrition surprise you', 'Forecasts, hiring and a WhatsApp HR helpdesk', 'Throughput AI'],
    ['AI pilot to production', 'ai-pilot-to-production', 'An AI trial is stuck, unused or unproven', 'A straight answer (fix, restart or stop) and a system your team uses', 'All five systems'],
    ['AI marketing automation', 'marketing-automation', 'Customers don’t reorder', 'Automated WhatsApp & email journeys', 'Revenue AI'],
    ['E-commerce AI', 'ecommerce-ai', 'Marketplace growth eats margin', 'AI ads, pricing & stock control', 'Revenue · Delivery AI'],
  ],
}

export const SERVICES = {
  eyebrow: 'The services',
  h2: 'Our AI services, explained',
  p: 'What each service does, what you get, and where to read more.',
  items: [
    {
      id: 'ai-strategy-consulting', slug: 'ai-strategy-consulting', stage: '01 · Strategy', name: 'AI strategy consulting', sample: 'usecases',
      h3: 'AI strategy consulting: know where AI pays back first',
      lead: 'AI strategy consulting gives you a ranked AI roadmap tied to P&L outcomes: which use cases to build, in what order and with what data, before you spend on technology.',
      bullets: ['Diagnostic of operations, systems and data maturity', 'Use cases ranked by P&L impact', 'Roadmap aligned to management’s goals'],
      get: 'A ranked AI investment roadmap, not a slide deck of possibilities.',
      powers: [SOL.all],
      read: [['AI implementation strategy for manufacturing', post('ai-implementation-strategy-manufacturing')], ['What AI consulting costs in India', post('ai-consulting-cost-for-manufacturing-india')]],
    },
    {
      id: 'autonomous-agent-systems', slug: 'autonomous-agent-systems', stage: '02 · Build', name: 'Autonomous agent systems', sample: 'agent',
      h3: 'Autonomous agent systems: AI that works inside your ERP',
      lead: 'We build custom AI agents on Claude that read your ERP, email and shop-floor data and act on it: chasing orders, drafting buyer updates, comparing quotes.',
      bullets: ['Multi-agent systems connected to ERP, MES and email', 'Human approval on every important action', 'Monitoring and improvement after go-live'],
      get: 'Agents in production on your systems, not a demo.',
      powers: [SOL.delivery, SOL.procurement],
      read: [['Agentic AI on SAP ERP and the shop floor', post('ai-agentic-systems-sap-erp-manufacturing-shop-floor')], ['ERP and AI integration in manufacturing', post('erp-ai-integration-manufacturing')]],
    },
    {
      id: 'knowledge-architecture', slug: 'knowledge-architecture', stage: '03 · Build', name: 'Manufacturing knowledge architecture', sample: 'kb',
      h3: 'Manufacturing knowledge architecture: answers in seconds',
      lead: 'We turn SOPs, catalogues, machine manuals and years of email into an AI knowledge base your team can ask in plain language, with the source shown for every answer.',
      // The PDF's middle bullet, "Search in English, Tamil and other languages", is marked [CONFIRM], so it is left out until confirmed.
      bullets: ['SOP, catalogue and manual ingestion', 'Answers cite the source document'],
      get: 'One trusted place for plant knowledge that survives staff turnover.',
      powers: [SOL.quality, SOL.revenue],
      read: [['Building a manufacturing knowledge base with AI', post('manufacturing-knowledge-base-ai-india')], ['The machine knowledge layer', post('machine-knowledge-layer-ai-manufacturing')]],
    },
    {
      id: 'zoho-crm-ai', slug: 'zoho-crm-ai', stage: '04 · Grow', name: 'Zoho CRM AI', sample: 'kanban',
      h3: 'Zoho CRM AI: a pipeline that tells you who to call',
      lead: 'We implement or fix Zoho CRM and add AI lead scoring, follow-up automation and pipeline forecasting, so sales teams spend time on buyers who will order.',
      bullets: ['Zoho CRM setup or migration', 'AI lead scoring and next-best action', 'Pipeline and revenue forecasting'],
      get: 'A CRM your sales team actually uses, with AI on top.',
      powers: [SOL.revenue],
      read: [['Zoho CRM with AI in India', post('zoho-crm-ai-india')], ['AI use cases on the revenue side', post('ai-use-cases-for-manufacturing-companies-revenue-side')]],
    },
    {
      id: 'marketing-automation', slug: 'marketing-automation', stage: '05 · Grow', name: 'AI marketing automation', sample: 'whatsapp',
      h3: 'AI marketing automation: the right message, every time',
      lead: 'We build automated customer journeys on WhatsApp, email and SMS (reorder reminders, win-backs and launches) using platforms like MoEngage, WATI and Interakt.',
      bullets: ['Customer segments from your order data', 'Automated WhatsApp and email journeys', 'Campaign reporting tied to revenue'],
      get: 'Repeat orders that happen without manual follow-up.',
      powers: [SOL.revenue],
      read: [['AI content engine for manufacturers', post('content-engine-manufacturing-chatgpt-framework')], ['Shopify AI automation in India', post('shopify-ai-automation-india')]],
    },
    {
      id: 'ecommerce-ai', slug: 'ecommerce-ai', stage: '06 · Grow', name: 'E-commerce AI', sample: 'repricing',
      h3: 'E-commerce AI: more profit from Amazon, Flipkart and Shopify',
      lead: 'We use AI for ads, pricing, inventory and customer intelligence across marketplaces and your own store, so you grow sales without burning margin.',
      bullets: ['Ad and keyword optimisation', 'Repricing and stock alerts', 'Customer intelligence and lifecycle offers'],
      get: 'Marketplace growth you can see in contribution margin.',
      powers: [SOL.revenue, SOL.delivery],
      read: [['Shopify AI automation in India', post('shopify-ai-automation-india')], ['E-commerce customer intelligence case study', '/case-studies/ai-ecommerce-customer-intelligence-automation/']],
    },
    {
      id: 'hr-ai', slug: 'hr-ai-for-manufacturing', stage: '07 · Build', name: 'HR AI', sample: 'hrforecast',
      h3: 'HR AI: know who will show up, who might leave and who to hire next',
      lead: 'We build HR AI for factories with large, shift-based workforces: absenteeism and attrition forecasts, faster blue-collar hiring and a WhatsApp helpdesk that answers workers in their own language. People make every decision.',
      bullets: ['Absenteeism and attrition forecasts by line and shift', 'Blue-collar hiring and onboarding on WhatsApp', 'WhatsApp HR helpdesk in local languages'],
      get: 'Fewer surprise gaps on the line, and an HR team that talks to workers instead of chasing registers.',
      powers: [SOL.throughput],
      read: [['Choosing the right AI champion in your factory', post('ai-transformation-manufacturing-champion-selection')], ['How culture shapes AI adoption in manufacturing', post('ai-consulting-services-culture-manufacturing')]],
    },
    {
      id: 'ai-pilot-to-production', slug: 'ai-pilot-to-production', stage: '08 · Rescue', name: 'AI pilot to production', sample: 'pilot',
      h3: 'AI pilot to production: from a stuck demo to daily use',
      lead: 'You paid for AI and got a good demo, a few logins and a team back on Excel. We come to your plant, find the real reason it is stuck and tell you straight: fix it, restart it or stop it. If it is worth saving, we make it part of the daily job.',
      bullets: ['A straight answer in a free half-day audit: fix, restart or stop', 'Pilot connected to your ERP and tested on real production data', 'Named owners and one money number tracked every month'],
      get: 'An AI system your operators use every day, or a clear decision to stop.',
      powers: [SOL.all],
      read: [['The real problems with AI implementation in manufacturing', post('problems-ai-implementation-manufacturing')], ['Why most CXOs never see AI in the P&L', post('ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl')]],
    },
  ],
}

export const VENDOR = {
  eyebrow: 'Why StratAI',
  h2: 'How is StratAI different from an AI software vendor?',
  p: ['A vendor sells a tool. We are accountable for the business result. Read ', ['how to choose an AI partner for manufacturing', '/blog/ai-vendor-selection-manufacturing-domain-expertise/'], '.'],
  head: ['', 'Typical AI vendor', 'StratAI'],
  rows: [
    ['Starts with', 'A product to sell', 'Your P&L and operations'],
    ['Scope', 'One tool', 'Strategy → build → adoption'],
    ['Industry depth', 'Generic', 'Manufacturing-first'],
    ['After go-live', 'Support ticket', 'Retainer until results show'],
    ['Measured by', 'Licences sold', 'Agreed P&L metrics'],
  ],
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'Results from our AI services',
  p: 'Named clients and the services behind their results.',
  link: 'Read the case study →',
  items: [
    { tag: 'AI strategy', h: 'Tirupur buying house: shop floor to P&L impact', href: '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/' },
    { tag: 'AI catalogue', h: 'Jewellery manufacturer: AI catalogue & order intelligence', href: '/case-studies/jewellery-manufacturer-ai-catalogue-order-intelligence/' },
    { tag: 'E-commerce AI · Marketing', h: 'D2C brand: customer intelligence automation', href: '/case-studies/ai-ecommerce-customer-intelligence-automation/' },
  ],
  quotes: [
    { tag: 'Zoho CRM AI', q: 'We’ve been working with StratAI for two years — they migrated our entire operations to Zoho and built us a searchable AI database for our fabric catalog.', by: 'Arun', role: 'Director · Symphony Furnishings' },
    { tag: 'E-commerce AI · Marketing', q: 'Stratai.io has been our long-term partner, helping us scale from $1.5M to $5M in revenue over three years.', by: 'Mohan', role: 'Founder · Lakshmi Krishna Naturals' },
  ],
  all: ['All client testimonials →', '/testimonials/'],
}

export const TEAM = {
  h2: 'An AI development company in Coimbatore, serving all of India',
  p: 'Our team works from Saravanampatti, Coimbatore. We work on site in Coimbatore, Tirupur and Erode, and with clients in Chennai, Bengaluru, Kochi and across India.',
  visit: ['Visit or contact our Coimbatore office →', '/contact/'],
  leadsH: 'Who leads your engagement',
  about: ['About StratAI →', '/about-us/'],
  members: [
    { key: 'harish', name: 'Harish Kumaar Anandaraj', role: 'AI Tech Strategist · MS, University of South Wales', photo: '/team/harish-avatar.webp' },
    { key: 'palani', name: 'Palaniappan SN', role: 'Strategy & Growth · MBA, IIM Bangalore', photo: '/team/palani-avatar.webp' },
    { key: 'arvin', name: 'Arvin M', role: 'People operations · MBA, IIM Trichy', photo: '/team/arvin-avatar.webp' },
  ],
}

// An answer is a list of pieces: text, or [label, href] for a link.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI consulting services: common questions',
  items: [
    { q: 'What are AI consulting services?', a: ['AI consulting services help a business find where AI creates value, then design, build and run the systems that deliver it. StratAI covers strategy, CRM, marketing and e-commerce AI.'] },
    { q: 'How much do AI consulting services cost in India?', a: ['It depends on scope. The first half-day audit is free; deeper work is quoted after it. See ', ['AI consulting cost for manufacturers in India', '/blog/ai-consulting-cost-for-manufacturing-india/'], '.'] },
    { q: 'Do you only advise, or do you also build?', a: ['Both. Every engagement moves from strategy to architecture, configuration and implementation, and continues on retainer until results show in the P&L.'] },
    { q: 'Do you offer AI strategy services on their own?', a: ['Yes. ', ['AI strategy consulting', '/services/ai-strategy-consulting/'], ' can stand alone, but most clients continue into building the top-ranked use case.'] },
    { q: 'Can you work with our existing ERP and CRM?', a: ['Yes. We integrate with the ERP, MES, CRM and messaging tools you already run. See ', ['ERP and AI integration', '/blog/erp-ai-integration-manufacturing/'], '.'] },
    { q: 'Do you work with companies outside Coimbatore?', a: ['Yes. We are based in Coimbatore and work across Tamil Nadu, Kerala, Karnataka and the rest of India, plus buying houses abroad.'] },
    { q: 'Do you train our team on AI tools?', a: ['Yes. We run ', ['Claude training', '/claude-training/'], ' for teams, and adoption support is part of every implementation.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day',
  h2: 'Tell us the problem. We’ll tell you the service.',
  p: 'A free half-day audit ranks 3–5 AI use cases for your business. No fee, no commitment.',
  label: 'Service you’re interested in',
  options: ['Not sure yet', 'AI strategy consulting', 'Autonomous agent systems', 'Manufacturing knowledge architecture', 'Zoho CRM AI', 'AI marketing automation', 'E-commerce AI'],
}

export const GUIDES = {
  h2: 'Guides on choosing AI consulting services',
  p: 'Read before you hire any AI partner, including us.',
  items: [
    { tag: 'Buyer’s guide', t: 'AI consulting services for manufacturing firms in India', slug: 'ai-consulting-services-for-manufacturing-firms-in-india' },
    { tag: 'Mid-market', t: 'AI consulting for mid-market manufacturers', slug: 'ai-consulting-for-mid-market-manufacturers-india' },
    { tag: 'Decisions', t: 'How AI consulting improves decision-making', slug: 'ai-consulting-services-decision-making-manufacturing' },
    { tag: 'Culture', t: 'Why culture decides AI consulting success', slug: 'ai-consulting-services-culture-manufacturing' },
    { tag: 'Pitfalls', t: 'Problems in AI implementation — and fixes', slug: 'problems-ai-implementation-manufacturing' },
    { tag: 'CXO guide', t: 'AI implementation: a CXO’s guide', slug: 'ai-implementation-manufacturing-cxo-guide' },
  ],
  links: [['AI solutions by P&L line →', '/solutions/'], ['AI by industry →', '/industries/'], ['Knowledge Hub →', '/knowledge-hub/']],
}

// The two services taken out on 2 Dec 2026 (src/lib/nav.js HIDDEN_SERVICES): their sections, comparison rows, chips and form options are
// filtered out here, not deleted, so they can be brought back by emptying that list. The stage numbers are counted again after the filter.
import { HIDDEN_SERVICES as HIDDEN } from '@/lib/nav'
SERVICES.items = SERVICES.items
  .filter(s => !HIDDEN.includes(s.slug))
  .map((s, i) => ({ ...s, stage: `${String(i + 1).padStart(2, '0')} · ${s.stage.split(' · ')[1]}` }))
COMPARE.rows = COMPARE.rows.filter(r => !HIDDEN.includes(r[1]))
HERO.chips = HERO.chips.filter(c => !HIDDEN.includes(c[1].slice(1)))
AUDIT.options = AUDIT.options.filter(o => !['Autonomous agent systems', 'Manufacturing knowledge architecture'].includes(o))
