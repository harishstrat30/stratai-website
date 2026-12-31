// Copy for the Solutions hub (/solutions/), taken from "Solutions hub — stratai.io solutions.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, redirects, structured data), not part of the page: see app/solutions/page.js.

export const PHONE_DISPLAY = '+91 89253 13148'
export const PHONE_TEL = 'tel:+918925313148'
export const WHATSAPP = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20half-day%20AI%20audit.'

export const META = {
  title: 'Manufacturing AI Solutions in India | 5 AI Systems | StratAI',
  description: 'Five AI systems for manufacturers in India: quality, throughput, delivery, revenue and procurement. Each built around one P&L line. Free half-day AI audit.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

export const HERO = {
  intro: 'builds five AI systems for mid-market manufacturers in India — Quality AI, Throughput AI, Delivery AI, Revenue AI and Procurement AI. Each targets one cost or revenue line and is measured in your P&L, typically within 6 months.',
  askH: 'What’s costing you most right now?',
  chips: [
    ['Too many rejections', '#qas'],
    ['Machines down too often', '#tas'],
    ['Orders shipping late', '#das'],
    ['Leads not converting', '#ras'],
    ['Purchase cost too high', '#pas'],
    ['Quotes taking too long', '#drawing-ai'],
  ],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
}

export const WHAT = {
  h2: 'What is an AI Advantage System?',
  lead: 'An AI Advantage System is a complete AI system — designed, built, integrated and measured — that improves one specific P&L line in a manufacturing business.',
  lead2: 'It is not a software licence, a chatbot or a one-off pilot.',
  p: 'Each system connects to the data you already have (ERP, machines, CRM, email) and is run with your team on a retainer until the result is visible in monthly numbers. Read how we',
  link: ['measure AI success in manufacturing', '/blog/how-to-measure-ai-success-manufacturing/'],
  cards: [
    ['One P&L line', 'Scrap, output, delays, revenue or purchase cost'],
    ['Your data', 'Built on ERP, machine and CRM data you have'],
    ['Measured', 'Baseline first, impact tracked monthly'],
    ['Owned with you', 'Retainer until it runs on the shop floor'],
  ],
}

export const COMPARE = {
  eyebrow: 'Compare',
  h2: 'Which manufacturing AI solution fits your problem?',
  p: 'Start with the line that loses you the most money today. The table maps each problem to the system, the data it needs and where the result shows.',
  head: ['Solution', 'Problem it solves', 'Data it uses', 'Typical first use case', 'Where it shows in P&L'],
  rows: [
    ['Quality AI', 'quality-ai', 'Rejections, rework, complaints', 'Inspection images, QC logs', 'AI visual defect detection on one line', 'Scrap & rework cost'],
    ['Throughput AI', 'throughput-ai', 'Downtime, low OEE', 'Machine data, maintenance logs', 'Predictive maintenance on bottlenecks', 'Output per shift'],
    ['Delivery AI', 'delivery-ai', 'Late shipments, unclear status', 'ERP orders, WIP, buyer emails', 'Order-delay early warning', 'Penalties, air freight'],
    ['Revenue AI', 'revenue-ai', 'Slow follow-up, low conversion', 'CRM, enquiries, WhatsApp', 'AI lead scoring & follow-up', 'Revenue, conversion'],
    ['Procurement AI', 'procurement-ai', 'High purchase cost, stock-outs', 'POs, quotes, BOM/MRP', 'Supplier quote comparison', 'Material cost, inventory'],
    ['Engineering Drawing AI', 'engineering-drawing-ai', 'Slow quotes, drawings read by hand', '2D drawings (PDF, scan, DXF)', '2D-to-3D model and BOM draft for one RFQ', 'Quote turnaround, engineer hours'],
  ],
}

// The industry pages the "Strong fit for" links point to.
const IND = {
  spinning: ['Textile spinning', '/industries/textile-spinning/'],
  garment: ['Garment manufacturing', '/industries/garment-manufacturing/'],
  jewellery: ['Jewellery manufacturing', '/industries/jewellery-manufacturing/'],
  d2c: ['D2C & FMCG manufacturing', '/industries/d2c-fmcg-manufacturing/'],
  meddev: ['Medical devices', '/industries/medical-devices/'],
}
const post = slug => `/blog/${slug}/`

export const SYSTEMS = {
  eyebrow: 'The five systems',
  h2: 'The five AI Advantage Systems, explained',
  p: 'What each one does, what data it runs on, and where to read more. Engineering Drawing AI, below the five, is our system for drawings and quotes.',
  items: [
    {
      id: 'qas', slug: 'quality-ai', abbr: 'QAS', system: 'Quality Advantage System', name: 'Quality AI', sample: 'quality',
      h3: 'Quality AI: cut rejections and rework',
      lead: 'Quality AI uses computer vision and process data to catch defects before they leave the line, so you lose less margin to scrap, rework and customer returns.',
      bullets: ['Flags defects on camera images in real time', 'Links each defect to machine, shift and batch', 'Alerts supervisors before a whole lot is rejected'],
      runsOn: 'Inspection images, QC logs, process parameters',
      fit: [IND.spinning, IND.jewellery],
      read: [['AI defect detection for quality control in India', post('ai-defect-detection-quality-control-manufacturing-india')], ['AI and the nine wastes of lean manufacturing', post('ai-lean-manufacturing-nine-wastes')], ['AI problem detection on the shop floor', post('ai-problem-detection-shop-floor')]],
    },
    {
      id: 'tas', slug: 'throughput-ai', abbr: 'TAS', system: 'Throughput Advantage System', name: 'Throughput AI', sample: 'oee',
      h3: 'Throughput AI: more output from the same machines',
      lead: 'Throughput AI predicts breakdowns and plans production around your bottlenecks, raising output per shift without adding machines or overtime.',
      bullets: ['Predictive maintenance on bottleneck machines', 'OEE tracking by machine, line and shift', 'AI-assisted production planning'],
      runsOn: 'Machine and PLC data, maintenance logs, production plans',
      fit: [IND.garment, IND.spinning],
      read: [['AI predictive maintenance explained', post('ai-predictive-maintenance-in-manufacturing-explained')], ['Production planning reimagined with AI', post('ai-in-manufacturing-production-planning-reimagined-with-ai')], ['Can AI flag a late work order in time?', post('can-ai-flag-late-work-order-before-promise-date')], ['AI problem detection on the shop floor', post('ai-problem-detection-shop-floor')]],
    },
    {
      id: 'das', slug: 'delivery-ai', abbr: 'DAS', system: 'Delivery Advantage System', name: 'Delivery AI', sample: 'tracker',
      h3: 'Delivery AI: ship on time, every time',
      lead: 'Delivery AI tracks every order across the shop floor and warns you about delays days before the ship date, so you avoid penalties, air freight and lost buyers.',
      bullets: ['Early warning on orders at risk of delay', 'One view of WIP across units and vendors', 'Auto-drafted buyer updates'],
      runsOn: 'ERP orders, WIP status, dispatch data, buyer emails',
      fit: [IND.garment, IND.d2c],
      read: [['Ending the production black box', post('production-black-box-manufacturing-visibility')], ['AI shop-floor integration', post('ai-shop-floor-integration-manufacturing')], ['Can AI flag a late work order in time?', post('can-ai-flag-late-work-order-before-promise-date')], ['AI problem detection on the shop floor', post('ai-problem-detection-shop-floor')]],
    },
    {
      id: 'ras', slug: 'revenue-ai', abbr: 'RAS', system: 'Revenue Advantage System', name: 'Revenue AI', sample: 'leads',
      h3: 'Revenue AI: more leads, faster follow-up',
      lead: 'Revenue AI scores enquiries, automates follow-up on email and WhatsApp, and shows your sales team which buyers to call first.',
      bullets: ['AI lead scoring inside your CRM', 'Automated follow-up and reorder reminders', 'Pipeline and conversion forecasting'],
      runsOn: 'CRM records, enquiries, email and WhatsApp, marketplace data',
      fit: [IND.d2c, IND.meddev],
      read: [['AI use cases on the revenue side', post('ai-use-cases-for-manufacturing-companies-revenue-side')], ['Zoho CRM with AI in India', post('zoho-crm-ai-india')]],
    },
    {
      id: 'pas', slug: 'procurement-ai', abbr: 'PAS', system: 'Procurement Advantage System', name: 'Procurement AI', sample: 'quotes',
      h3: 'Procurement AI: lower purchase cost, fewer stock-outs',
      lead: 'Procurement AI forecasts demand, connects to your MRP and compares supplier quotes on price, lead time and risk, so you buy better and hold less stock.',
      bullets: ['AI demand forecasting linked to MRP', 'Supplier quote comparison and scoring', 'Alerts on price and supply risk'],
      runsOn: 'Purchase orders, quotes, BOM and MRP, supplier history',
      fit: [IND.jewellery, IND.d2c],
      read: [['ERP and AI integration in manufacturing', post('erp-ai-integration-manufacturing')], ['AI-enabled manufacturing ERP in India', post('ai-enabled-manufacturing-erp-india')]],
    },
    {
      id: 'drawing-ai', slug: 'engineering-drawing-ai', abbr: 'EDA', system: 'Engineering Drawing AI', name: 'Engineering Drawing AI', sample: 'drawing',
      h3: 'Engineering Drawing AI: a drawing at 4 pm, a quote by morning',
      lead: 'Engineering Drawing AI reads your 2D drawings and drafts the 3D model, dimension sheet and BOM, so your engineer checks a draft instead of starting from scratch and the quote goes out the same day.',
      bullets: ['2D to 3D CAD conversion, drafted for your engineer to check', 'BOMs and dimensions extracted into a sheet ready for ERP', 'Quote drafts for OEM requests in hours, not days'],
      runsOn: '2D drawings (PDF, scans, DXF, DWG), your CAD, ERP and quoting process',
      fit: [['Textile machinery & spares', '/industries/textile-spinning/'], IND.meddev],
      read: [['The machine knowledge layer in AI manufacturing', post('machine-knowledge-layer-ai-manufacturing')], ['How OEMs drive AI in tier suppliers', post('ai-in-manufacturing-oems-drive-ai-adoption-tier-suppliers')]],
    },
  ],
}

// 'start' = where we usually begin, 'next' = the usual second step, '' = not a priority.
export const INDUSTRY_MATRIX = {
  eyebrow: 'By industry',
  h2: 'Which AI system should your industry start with?',
  p: 'Where we usually begin in each industry. Your free audit confirms the order for your plant.',
  columns: [['Quality AI', '/solutions/quality-ai/'], ['Throughput AI', '/solutions/throughput-ai/'], ['Delivery AI', '/solutions/delivery-ai/'], ['Revenue AI', '/solutions/revenue-ai/'], ['Procurement AI', '/solutions/procurement-ai/']],
  rows: [
    [IND.spinning, ['start', 'next', '', '', '']],
    [IND.garment, ['', 'next', 'start', '', '']],
    [IND.jewellery, ['', '', '', 'start', 'next']],
    [['D2C & FMCG', IND.d2c[1]], ['', '', 'next', 'start', 'next']],
    [IND.meddev, ['next', '', '', 'start', '']],
  ],
  all: 'See all industries we serve →',
}

export const BUILT = {
  eyebrow: 'How it’s built',
  h2: 'How is an AI Advantage System built and measured?',
  p: 'Our five-stage model in short: audit, deep dive, then build and measure on a retainer. You only commit to the next stage after seeing the last.',
  steps: [
    { tag: 'Stage 1 · Half a day · Free', h: 'Free AI audit', p: '3–5 use cases ranked by P&L impact.', link: 'What the audit covers →', href: '/engagement-model/#free-audit' },
    { tag: 'Stage 2 · 1 month · Paid', h: 'Deep dive & baseline', p: 'Processes, data and people studied; baseline numbers agreed.', link: 'Inside the AI Advantage diagnostic →', href: '/blog/ai-advantage-diagnostic-manufacturing/' },
    { tag: 'Stages 3–5 · Retainer', h: 'Prioritise, build, measure', p: 'Priorities agreed with management, then built on your systems and tracked monthly against the baseline.', link: 'Our engagement model →', href: '/engagement-model/' },
  ],
  built: ['We build with ', ['Claude implementation', '/claude-implementation/'], ' and integrate with your ERP. See ', ['agentic AI on SAP and the shop floor', '/blog/ai-agentic-systems-sap-erp-manufacturing-shop-floor/'], '.'],
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'AI Advantage Systems running in real factories',
  p: 'Named clients, real systems. Each case study shows the problem, the system and the result.',
  link: 'Read the case study →',
  items: [
    { tag: 'Delivery AI · Throughput AI', h: 'Tirupur buying house: shop floor to P&L impact', href: '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/' },
    { tag: 'Revenue AI', h: 'Jewellery manufacturer: AI catalogue & order intelligence', href: '/case-studies/jewellery-manufacturer-ai-catalogue-order-intelligence/' },
    { tag: 'Revenue AI', h: 'D2C brand: customer intelligence automation', href: '/case-studies/ai-ecommerce-customer-intelligence-automation/' },
    { tag: 'Strategy', h: 'The domain-first principle in AI transformation', href: '/case-studies/domain-first-principle-ai-transformation/' },
  ],
  quote: 'We’ve been working with StratAI for two years — they migrated our entire operations to Zoho and built us a searchable AI database for our fabric catalog.',
  by: 'Arun', byRole: 'Director · Symphony Furnishings',
  story: ['Read Symphony’s story', '/case-studies/symphony-furnishings-ai-transformation-case-study/'],
}

export const TEAM = {
  h2: 'Who designs these systems?',
  p: 'Every system is scoped by people who have run strategy, technology and change in manufacturing — not by a software sales team. StratAI is an',
  partner: ['Anthropic Registered Partner', '/claude-partner/'],
  link: ['Meet the StratAI team →', '/about-us/'],
  members: [
    { key: 'harish', name: 'Harish Kumaar Anandaraj', role: 'AI Tech Strategist · MS, University of South Wales', photo: '/team/harish-avatar.webp' },
    { key: 'palani', name: 'Palaniappan SN', role: 'Strategy & Growth · MBA, IIM Bangalore', photo: '/team/palani-avatar.webp' },
  ],
}

// An answer is a list of pieces: text, or [label, href] for a link.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Manufacturing AI solutions: common questions',
  items: [
    { q: 'What are manufacturing AI solutions?', a: ['Manufacturing AI solutions use plant data — machine, quality, order and sales data — to improve a business result such as scrap, output, on-time delivery, revenue or purchase cost. StratAI delivers them as five AI Advantage Systems.'] },
    { q: 'How is an AI Advantage System different from AI software?', a: ['Software is a tool you license and configure yourself. An AI Advantage System is designed, built, integrated and run with your team until it moves one P&L line. See ', ['what AI consulting delivers', '/blog/ai-consulting-services-for-manufacturing-what-they-deliver/'], '.'] },
    { q: 'Which AI solution should a manufacturer start with?', a: ['Start where the loss is largest today — often rejections in spinning, delays in garments and revenue follow-up in D2C. The ', ['free AI audit', '/engagement-model/#free-audit'], ' ranks the options for your plant.'] },
    { q: 'How long before results show in the P&L?', a: ['StratAI targets measurable P&L impact within 6 months of the build starting, tracked against a baseline agreed in the deep dive.'] },
    { q: 'Do we need clean data before starting?', a: ['No. Most plants start with partial data; part of the work is capturing what is missing. Read the ', ['manufacturing AI data readiness framework', '/blog/manufacturing-ai-data-readiness-framework/'], '.'] },
    { q: 'Can these systems work with our ERP and CRM?', a: ['Yes. Systems connect to the ERP, CRM, machines and email you already use. See ', ['ERP and AI integration', '/blog/erp-ai-integration-manufacturing/'], ' and ', ['Zoho CRM AI', '/services/zoho-crm-ai/'], '.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day',
  h2: 'Find out which system moves your P&L first',
  p: 'We visit, map your operation and rank 3–5 AI use cases by impact. No fee, no commitment.',
  systems: ['Not sure yet', 'Quality AI', 'Throughput AI', 'Delivery AI', 'Revenue AI', 'Procurement AI'],
}

// Covers come from the same place as the Knowledge Hub cards (the post's own cover, else /public/blog-covers/{slug}.webp).
export const GUIDES = {
  h2: 'Related guides on manufacturing AI',
  p: 'Go deeper before your audit.',
  items: [
    { tag: 'Pillar guide', t: 'AI for manufacturing companies: the complete guide', slug: 'ai-for-manufacturing-companies-complete-guide' },
    { tag: 'Use cases', t: 'AI use cases on the shop floor', slug: 'ai-use-cases-for-manufacturing-companies-shop-floor' },
    { tag: 'Why AI fails', t: 'Why most CXOs never see AI in the P&L', slug: 'ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl' },
    { tag: 'Cost', t: 'What AI consulting costs in India', slug: 'ai-consulting-cost-for-manufacturing-india' },
    { tag: 'Readiness', t: 'AI readiness: 5 questions for manufacturers', slug: 'ai-readiness-for-manufacturing-companies-5-questions' },
    { tag: 'Roadmap', t: 'AI implementation roadmap for IT teams', slug: 'ai-implementation-roadmap-manufacturing-it-teams' },
  ],
  links: [['Knowledge Hub →', '/knowledge-hub/'], ['All AI services →', '/services/'], ['All case studies →', '/case-studies/']],
}
