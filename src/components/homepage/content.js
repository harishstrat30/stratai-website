import { AUDIT_HREF } from '@/lib/nav'

// Copy for the home page, taken from "Home page — stratai.io (1).pdf" (1 Dec 2026).
// Anything the PDF left as a [placeholder] (founding year, opening hours, privacy policy / terms / LinkedIn links,
// the key results of the case studies) is not invented here. See the notes next to each block.

export const PHONE_DISPLAY = '+91 89253 13148'
export const PHONE_TEL = 'tel:+918925313148'
export const EMAIL = 'hello@stratai.io'
export const WHATSAPP = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20half-day%20AI%20audit.'
export const ADDRESS_LINES = ['Suite #P3A-025, Viya Workspace Phase 3,', 'No. 4-5/2, Shri Maharishi Tech Park,', 'Om Namasivaya Nagar, Thudiyalur Road,', 'Saravanampatti, Coimbatore 641035, Tamil Nadu, India']
export const MAP_SRC = 'https://www.google.com/maps?q=Viya+Workspace+Phase-3+Saravanampatti+Coimbatore&ll=11.0786422,76.9995455&z=17&output=embed'
export const MAP_LINK = 'https://share.google/U20h9EMbxrjQC2HPw'   // the office's Google listing (opens in Google Maps)

// Hero, rebuilt 2026-12-15 from the owner's design image: headline + lead, four outcome chips, "Work that shipped", proof line and
// partner badge on the left; the rejection calculator joined to the audit form in one card on the right.
export const HERO = {
  // The visible description under the headline is the owner's meta description text (22 Dec 2026), word for word: lead = first sentence (bold), body = the rest.
  lead: 'StratAI is an AI company for manufacturers, based in Coimbatore.',
  body: 'We build AI that cuts rejections, speeds up quotes and improves delivery for factories across India. Book a free AI audit.',
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

// The four outcomes in the hero, each linking to the AI Advantage System that delivers it.
export const HERO_CHIPS = [
  { t: 'Fewer rejections', href: '/solutions/quality-ai/', icon: 'search' },
  { t: 'Less downtime', href: '/solutions/throughput-ai/', icon: 'gauge' },
  { t: 'Lower buying cost', href: '/solutions/procurement-ai/', icon: 'cart' },
  { t: 'More sales', href: '/solutions/revenue-ai/', icon: 'trend' },
]

// "Work that shipped": the three results from the owner's design image (second version, 2026-12-15), each tag linking to its case study.
// Every figure is on the case study page: Tirupur 3 min 45 sec -> 1 min 45 sec per piece (measured at month 4); Symphony quotes
// 30 min to 1.5 h -> 15 to 45 min (a 50% cut) over the 2-year build; med devices procurement AI in 4 months with zero scope changes.
export const HERO_SHIPPED = {
  label: 'Work that shipped',
  items: [
    { n: '3:45 → 1:45', t: 'QC time per garment', tag: 'Tirupur garments', href: '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/' },
    { n: '50%', t: 'faster quotes, 2-year build', tag: 'Furnishings', href: '/case-studies/symphony-furnishings-ai-transformation-case-study/' },
    { n: '4 months', t: 'procurement AI live, zero scope changes', tag: 'Med devices', href: '/case-studies/domain-first-principle-ai-transformation/' },
  ],
}

// The proof line under it (same figures as STATS below).
export const HERO_PROOF = [['90%+', 'client retention'], ['12+', 'AI use cases in production'], ['1 lakh+', 'emails analysed by AI for Precot']]

// "StratAI at a glance". The PDF also lists "Founded: [FOUNDING YEAR]", left out until the year is known.
export const GLANCE = [
  ['Legal entity', 'Stratworks Consulting LLP'],
  ['Headquarters', 'Saravanampatti, Coimbatore 641035'],
  ['Partner status', 'Anthropic Registered Partner', '/claude-partner/'],
  ['Focus', 'AI strategy & implementation for mid-market manufacturers'],
  ['Industries', 'Textiles, garments, jewellery, D2C/FMCG, medical devices'],
  ['Engagement', 'Free audit → 1-month deep dive → retainer'],
  ['Serves', 'Coimbatore, Tirupur, Erode, Chennai, Bengaluru, Kochi, pan-India'],
]

export const STATS = [
  ['90%+', 'Client retention rate'],
  ['12+', 'Retainer clients on long-term AI builds'],
  ['12+', 'AI use cases running in production'],
  ['1 lakh+', 'Emails analysed in the Precot AI programme'],
]

// Logo files are in /public/client-logos/trim: the logos from /public/client-logos with their white margins cut off,
// so each one can be sized by what it really shows. `w` and `h` are the file sizes.
export const CLIENTS = [
  { name: 'Precot', note: 'Textile spinning · listed', logo: '/client-logos/trim/precot.webp', w: 342, h: 132 },
  { name: 'Compass Tex', note: 'Garment buying house', logo: '/client-logos/trim/compass-tex.webp', w: 359, h: 43 },
  { name: 'Symphony', note: 'Furnishings', logo: '/client-logos/trim/symphony.webp', w: 204, h: 179 },
  { name: 'Padma Raj Jewellers', note: 'Gold manufacturing', logo: '/client-logos/trim/padmaraj-jewellers.webp', w: 638, h: 150 },
  { name: 'B-Arm', note: 'Medical devices', logo: '/client-logos/trim/b-arm.webp', w: 325, h: 108 },
  { name: 'Lakshmi Krishna Naturals', note: 'D2C personal care', logo: '/client-logos/trim/lakshmi-krishna.webp', w: 297, h: 142 },
  { name: 'Aishwaryam Oils', note: 'D2C cold-pressed oils', logo: '/client-logos/trim/aishwaryam-oils.webp', w: 176, h: 175 },
  { name: 'Step8Up', note: 'Skills bootcamp training · UK', logo: '/client-logos/trim/step8up.webp', w: 322, h: 143 },
  { name: 'Kovai Pazhamudhir Nilayam', note: 'Retail', logo: '/client-logos/trim/kovai-pazhamudhir-nilayam.webp', w: 184, h: 177 },
  { name: 'Techno Tackle', note: 'IT services', logo: '/client-logos/trim/techno-tackle.webp', w: 395, h: 109 },
]

export const DIFFERENT = {
  h2: 'How is StratAI different from a typical AI consulting firm?',
  p: 'Most AI consulting ends when the pilot is delivered. StratAI is measured on P&L impact and stays on retainer, through design, build and implementation, until the system is used on the shop floor.',
  typical: { h: 'Typical AI consulting', items: ['Experiments and pilots', 'Measured in activities delivered', 'Project ends at hand-over', 'Advice without accountability'] },
  stratai: { h: 'StratAI AI Advantage Systems', items: ['Systems with a defined business outcome', 'Measured in P&L impact', 'Long-term retainer until it works', 'Design + build + implement, board to shop floor'] },
}

export const SOLUTIONS = {
  eyebrow: 'Solutions',
  h2: 'AI solutions for manufacturing',
  p: 'Five AI Advantage Systems, each targeting one P&L line, plus Engineering Drawing AI for plants that run on drawings. Most clients start with the one where the loss is largest today.',
  items: [
    { code: 'QAS', name: 'Quality AI', p: 'AI defect detection and quality control that cuts rejection rates.', link: 'AI for quality control →', href: '/solutions/quality-ai/', sample: 'quality' },
    { code: 'TAS', name: 'Throughput AI', p: 'Predictive maintenance and planning to raise output without adding cost.', link: 'AI for throughput →', href: '/solutions/throughput-ai/', sample: 'oee' },
    { code: 'DAS', name: 'Delivery AI', p: 'Order tracking and delay prediction for better on-time delivery.', link: 'AI for on-time delivery →', href: '/solutions/delivery-ai/', sample: 'tracker' },
    { code: 'RAS', name: 'Revenue AI', p: 'CRM intelligence and lead scoring to grow conversions.', link: 'AI for sales growth →', href: '/solutions/revenue-ai/', sample: 'leads' },
    { code: 'PAS', name: 'Procurement AI', p: 'Sourcing and purchase-cost intelligence across suppliers.', link: 'AI for procurement →', href: '/solutions/procurement-ai/', sample: 'quotes' },
    { code: 'EDA', name: 'Engineering Drawing AI', p: 'Turn 2D drawings into 3D models, BOMs and quote drafts.', link: 'AI for engineering drawings →', href: '/solutions/engineering-drawing-ai/', sample: 'drawing' },
  ],
  banner: { b: 'Not sure which system fits your plant?', t: 'The free audit ranks them for you.', compare: 'Compare all solutions', cta: 'Get my systems ranked' },
}

export const INDUSTRIES = {
  eyebrow: 'Industries',
  h2: 'AI solutions by manufacturing industry',
  all: 'See every industry we serve →',
  items: [
    { name: 'Textile spinning', p: 'AI for yarn quality, mill throughput and customer communication.', href: '/industries/textile-spinning/', sample: 'spinning' },
    { name: 'Garment manufacturing', p: 'Shop-floor visibility and delivery tracking for Tirupur exporters.', href: '/industries/garment-manufacturing/', sample: 'garment' },
    { name: 'Jewellery manufacturing', p: 'AI catalogue and order intelligence for gold manufacturers.', href: '/industries/jewellery-manufacturing/', sample: 'jewellery' },
    { name: 'D2C & FMCG manufacturing', p: 'Marketplace, Shopify and lifecycle-marketing automation.', href: '/industries/d2c-fmcg-manufacturing/', sample: 'd2c' },
    { name: 'Medical devices', p: 'Domain-first AI for consumer medical device companies.', href: '/industries/medical-devices/', sample: 'meddev' },
  ],
}

export const SERVICES = {
  eyebrow: 'Services',
  h2: 'AI strategy, development and implementation services',
  p: 'From an AI strategy roadmap to CRM, marketing and marketplace systems that run in production.',
  all: 'View all AI services →',
  items: [
    { name: 'AI strategy consulting', p: 'Roadmap, audit and ROI case for where AI pays back first.', href: '/services/ai-strategy-consulting/', sample: 'usecases' },
    { name: 'Zoho CRM AI', p: 'Zoho implementations with AI scoring and pipeline forecasting.', href: '/services/zoho-crm-ai/', sample: 'kanban' },
    { name: 'AI marketing automation', p: 'Lifecycle journeys on MoEngage, WATI, Interakt and Shopify.', href: '/services/marketing-automation/', sample: 'whatsapp' },
    { name: 'E-commerce AI', p: 'Amazon, Flipkart and Shopify ad, inventory and pricing AI.', href: '/services/ecommerce-ai/', sample: 'repricing' },
    { name: 'HR AI for manufacturing', p: 'Attendance, attrition and hiring AI for factory workforces.', href: '/services/hr-ai-for-manufacturing/', sample: 'hrforecast' },
    { name: 'AI production planning consulting', p: 'Find the real bottleneck and keep your plan current with AI.', href: '/services/ai-production-planning-consulting/', sample: 'planning' },
  ],
}

export const HOW = {
  eyebrow: 'How we work',
  h2: 'How does an AI engagement with StratAI work?',
  items: [
    { step: 'Step 1 · Half a day · Free', name: 'Free AI audit', p: 'We map your operation and rank 3–5 AI use cases by P&L impact. No fee, no commitment.', link: 'What the free AI audit covers →', href: '/engagement-model/#free-audit', sample: 'audit' },
    { step: 'Step 2 · 1 month · Paid', name: 'Deep dive', p: 'We study processes, data, systems and people, and present findings to management.', link: 'Inside the AI Advantage diagnostic →', href: '/blog/ai-advantage-diagnostic-manufacturing/', sample: 'gantt' },
    { step: 'Step 3 · Ongoing · Retainer', name: 'Build & retainer', p: 'We design, build, integrate and measure until the result shows in your P&L.', link: 'Our engagement model in detail →', href: '/engagement-model/', sample: 'tracker2' },
  ],
}

// The PDF shows "[KEY RESULT]" on each case study card. The lines used here are the ones already written for the
// earlier home page design (the Lakshmi Krishna one is Mohan's own testimonial figure). Replace them if the PDF's final wording differs.
export const CASES = {
  eyebrow: 'Case studies',
  h2: 'AI in manufacturing: work that shipped',
  all: 'All AI case studies →',
  items: [
    { slug: 'tirupur-buying-house-ai-shop-floor-pl-impact', meta: 'Garment manufacturing · Tirupur', h: 'Shop floor to P&L impact for a German buying house', result: '25+ factories, one view of quality and delivery', sample: 'buying' },
    { slug: 'jewellery-manufacturer-ai-catalogue-order-intelligence', meta: 'Jewellery manufacturing', h: 'AI catalogue & order intelligence system', result: '64,000 designs, off PDFs and WhatsApp', sample: 'orders' },
    { slug: 'domain-first-principle-ai-transformation', meta: 'Consumer medical devices', h: 'The domain-first principle in AI transformation', result: 'Procurement AI in 4 months, zero scope changes', sample: 'domain' },
    { slug: 'ai-ecommerce-customer-intelligence-automation', meta: 'D2C e-commerce', h: 'E-commerce customer intelligence automation', result: '$1.5M → $5M revenue in three years', sample: 'segments' },
  ],
  banner: { h: 'Want a case study like these for your factory?', p: 'Start with a free half-day audit. You get 3–5 AI use cases ranked by P&L impact.', primary: 'Book your free AI audit', secondary: 'Read all case studies' },
}

export const REVIEWS = {
  h2: 'What manufacturers say about StratAI',
  all: 'More client testimonials →',
  items: [
    { q: 'We’ve been working with StratAI for two years — they migrated our entire operations to Zoho and built us a searchable AI database for our fabric catalog.', who: 'Arun', role: 'Director · Symphony Furnishings' },
    { q: 'Stratai.io has been our long-term partner, helping us scale from $1.5M to $5M in revenue over three years. They deliver results, not just promises.', who: 'Mohan', role: 'Founder · Lakshmi Krishna Naturals' },
    { q: 'Their deep understanding of business processes is unmatched. Stratai.io brings clarity and execution that SMEs can truly rely on.', who: 'Bharath', role: 'Head of Projects · Kovai Pazhamudhir Nilayam' },
  ],
}

// Names and credentials are from the PDF. Photos and LinkedIn links come from the team table (matched on first name),
// with the local photo files as a fallback.
export const TEAM = {
  eyebrow: 'Who builds your AI',
  h2: 'The team behind StratAI',
  p: 'Strategy, technology and people-change expertise in one team, because AI in a factory fails when any of the three is missing.',
  link: 'About StratAI and how we work →',
  members: [
    { key: 'palani', name: 'Palaniappan SN', role: 'Strategy & Growth · MBA, IIM Bangalore', photo: '/team/palani-avatar.webp' },
    { key: 'harish', name: 'Harish Kumaar Anandaraj', role: 'AI Tech Strategist · MS, University of South Wales', photo: '/team/harish-avatar.webp' },
    { key: 'arvin', name: 'Arvin M', role: 'People operations · MBA, IIM Trichy', photo: '/team/arvin-avatar.webp' },
  ],
}

export const LOCATION = {
  eyebrow: 'Coimbatore & beyond',
  h2: 'An AI development company in Coimbatore, working on factory floors across South India',
  p1: 'Our team is based in Saravanampatti, Coimbatore, close to the textile, garment, pump, foundry and jewellery clusters of Tamil Nadu. We work on site in Coimbatore, Tirupur and Erode, and with clients in Chennai, Bengaluru, Kochi and across India, plus buying houses in Europe and the UK.',
  p2: 'Looking for AI consulting in Kochi or Kerala? We serve Kerala manufacturers from Coimbatore, about three hours away.',
  talk: 'Talk to us',
  org: 'StratAI — Stratworks Consulting LLP',
}

// Covers come from the same place as the Knowledge Hub cards (the post's own cover, else /public/blog-covers/{slug}.webp).
export const HUB = {
  eyebrow: 'Knowledge Hub',
  h2: 'Guides on AI for manufacturing companies',
  hub: 'Browse the Knowledge Hub →',
  blog: 'Latest articles on the blog →',
  items: [
    { slug: 'ai-for-manufacturing-companies-complete-guide', tag: 'Pillar guide', t: 'AI for manufacturing companies: the complete guide' },
    { slug: 'ai-consulting-cost-for-manufacturing-india', tag: 'Pricing', t: 'What AI consulting costs for manufacturers in India' },
    { slug: 'ai-implementation-strategy-manufacturing', tag: 'Strategy', t: 'AI implementation strategy for manufacturing' },
    { slug: 'ai-readiness-for-manufacturing-companies-5-questions', tag: 'Readiness', t: 'AI readiness: 5 questions for manufacturers' },
    { slug: 'ai-defect-detection-quality-control-manufacturing-india', tag: 'Quality', t: 'AI defect detection for quality control in India' },
    { slug: 'ai-predictive-maintenance-in-manufacturing-explained', tag: 'Maintenance', t: 'AI predictive maintenance explained' },
  ],
}

// `more` is a link added after the answer text: [label, href]. The text and the label are both in the FAQ structured data.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Frequently asked questions about StratAI',
  items: [
    { q: 'What does StratAI do?', a: 'StratAI designs, builds and implements AI systems for mid-market manufacturing companies in India, covering quality, throughput, delivery, revenue and procurement. Engagements run on retainer until results appear in the P&L.' },
    { q: 'Is StratAI an AI company based in Coimbatore?', a: 'Yes. StratAI is headquartered in Saravanampatti, Coimbatore, Tamil Nadu, and serves manufacturers across India.', more: ['Contact our Coimbatore office', '/contact/'] },
    { q: 'How much does AI consulting cost for a manufacturer in India?', a: 'It depends on scope. The first half-day audit is free; the 1-month deep dive and retainer are quoted after the audit. See our', more: ['guide to AI consulting costs in India', '/blog/ai-consulting-cost-for-manufacturing-india/'] },
    { q: 'How long before AI shows results in our P&L?', a: 'StratAI targets measurable P&L impact within 6 months of the build starting.', more: ['How we measure AI success', '/blog/how-to-measure-ai-success-manufacturing/'] },
    { q: 'What happens in the free AI audit?', a: 'In half a day we review your operations and give you 3–5 AI use cases ranked by P&L impact, with no fee and no commitment.', more: ['Book your free AI audit', AUDIT_HREF] },
    { q: 'Is StratAI an Anthropic Registered Partner?', a: 'StratAI is an Anthropic Registered Partner and builds Claude-based systems for manufacturers.', more: ['About our partnership', '/claude-partner/'] },
    { q: 'Which industries does StratAI work with?', a: 'Textile spinning, garment manufacturing, jewellery manufacturing, D2C and FMCG manufacturing, and medical devices.', more: ['See all industries', '/industries/'] },
    { q: 'Is StratAI the same as Strats360, StratApps or Strategi?', a: 'No. StratAI (stratai.io) is operated by Stratworks Consulting LLP, Coimbatore, and is not affiliated with Strats360 Technolabs, StratApps Solutions or Strategi Automation Solutions.' },
  ],
}

export const AUDIT = {
  eyebrow: 'Free AI audit · half a day',
  h2: 'Find the 3–5 AI use cases worth building first',
  p: 'No fee, no commitment. If we are not the right fit, we’ll tell you who is.',
  getH: 'What you get',
  get: ['A walk-through of your plant, data and systems with our team', '3–5 AI use cases ranked by P&L impact', 'A short written summary for your management team'],
  talkH: 'Rather talk first?',
  industries: ['Textile spinning', 'Garment manufacturing', 'Jewellery manufacturing', 'D2C & FMCG manufacturing', 'Medical devices', 'Other manufacturing'],
  revenues: ['Under ₹50 Cr', '₹50–100 Cr', '₹100–250 Cr', '₹250–500 Cr', '₹500–1,000 Cr', 'Above ₹1,000 Cr'],
  hurts: ['Quality / rejections', 'Throughput / downtime', 'Delivery delays', 'Sales & revenue', 'Procurement cost'],
}

// The savings calculator sits in its own band between Industries and Services
// Card under the "talk now" links in the hero: the example numbers are the calculator's own starting values (100 Cr, 4%, 25%).
