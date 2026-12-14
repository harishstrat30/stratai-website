// Copy for /industries/ (the Industries hub), taken from "Industries hub (version B) — stratai.io industries-2.pdf" (updated 10 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data, build note), not page content: see
// app/industries/page.js and ./schema.js. Text pieces: a string, [label, href] for a link, { b: 'text' } for bold.
//
// Every figure on the cards is the one on its industry page, with the source that page uses (same addresses, checked on 14 Dec 2026), except:
//  - textile spinning: "2×" is the textile page's SITRA figure (all mills' average Rs 5,140, top 20% Rs 9,850 contribution per spindle per year,
//    38th CPQ study, Apr–Jun 2024: 9,850 / 5,140 = 1.92, "about twice"), checked on 14 Dec 2026 in SITRA's e-Techletter, the source that page
//    lists as [5]. The link goes to that e-Techletter.
//  - garment: the Tiruppur Exporters Association figure is linked through the Construction World article the garment page cites.
// Written here, not in the PDF: the 14 leak answers after the first (textile "yarn quality"), built from the solution cards of the industry pages,
// the "Another manufacturing sector" option of the audit form, and the source links (the PDF names each source but gives no address).
// Em dashes: the paragraph in the "go to the floor" card had two, so it is reworded; the audit heading is reworded (style sheet: none in headings).

const BT = 'https://www.businesstoday.in/magazine/deep-dive/story/why-indias-medical-devices-manufacturing-has-seen-limited-success-549744-2026-08-18'
const SRC = {
  sitra: ['SITRA, 2024', 'https://sitra.org.in/wp-content/uploads/2025/07/Etechletter-Jan2024b.pdf'],
  tea: ['Tiruppur Exporters Association, via Construction World', 'https://www.constructionworld.in/policy-updates-and-economic-news/tiruppur-posts-record-rs-460-bn-exports-in-fy26/93856'],
  indianJeweller: ['Indian Jeweller, Aug 2026', 'https://www.indianjeweller.in/Indian-Jewellery-News/16441/index.html'],
  clickpost: ['ClickPost D2C network, FY2026', 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india'],
  parliamentary: ['Parliamentary committee, via Business Today', BT],
}

export const PATH = '/industries/'
export const SOURCE = 'industries-hub'
export const PAGE_LABEL = 'Industries hub'

export const META = {
  title: 'AI for Manufacturing Industries in India | StratAI',
  description: 'AI for textile spinning, garment, jewellery, D2C & FMCG and medical device makers in India, built around how each sector works. Free half-day audit.',
  updated: '10 December 2026',
  updatedISO: '2026-12-10',
}

const WHATSAPP = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20AI%20audit%20for%20my%20sector.'

export const HERO = {
  eyebrow: 'Industries',
  h1: ['AI that speaks ', 'your industry’s language.'],
  sub: 'AI for manufacturing industries in India — textile spinning, garments, gold jewellery, D2C & FMCG and medical devices. Built in Coimbatore, measured in your P&L.',
  lead: ['A spinning mill talks in UKG and IPI. A jewellery unit counts grams lost at every karigar. A D2C brand counts parcels that come back. ', { b: 'We learn your numbers on your floor before we build anything' }, ' — then we build AI that moves them.'],
  jump: 'Jump to your industry',
  buttons: [['Find the AI system for your problem', '#leak'], ['See results by industry', '#proof']],
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Co-Founder',
  reviewerAfter: ', StratAI (MBA, IIM Bangalore; BE Mechanical, PSG Tech)',
  form: {
    eyebrow: 'Free · half a day · no commitment',
    heading: 'Get a free half-day AI audit for your sector',
    sub: 'We walk your process with your team and rank 3–5 AI use cases by P&L impact.',
    selectLabel: 'Industry',
    button: 'Book my free AI audit',
    whatsapp: WHATSAPP,
  },
}

// Short names: the hero chips, the leak picker and the audit form share them. `id` is the anchor of the sector's card.
export const SECTOR_OPTIONS = ['Textile spinning', 'Garment manufacturing', 'Jewellery manufacturing', 'D2C & FMCG manufacturing', 'Medical devices']

export const SECTORS = {
  eyebrow: 'Choose your sector',
  h2: 'Which manufacturing industries does StratAI build AI for?',
  p: 'Three of our industries are one chain: Coimbatore spins the yarn, Tiruppur turns it into garments, and brands sell to homes across India. Two run chains of their own. We build AI at every link — and a fix at one link often helps the next.',
  chain: 'The Tamil Nadu textile chain · fibre → yarn → garment → brand',
  own: 'Two chains of their own',
  links: ['yarn', 'garments'], // the words on the arrows between the first three cards
  jump: [['Textile spinning', 'textile-spinning'], ['Garments', 'garment-manufacturing'], ['Jewellery', 'jewellery-manufacturing'], ['D2C & FMCG', 'd2c-fmcg-manufacturing'], ['Medical devices', 'medical-devices']],
  // Cards in the PDF's order: the chain (01, 02, 04), then the two others (03, 05).
  chainCards: [
    { n: '01', slug: 'textile-spinning', where: 'Coimbatore · Tamil Nadu', h3: 'Textile spinning', fact: ['2×', 'contribution per spindle at top spinning mills, against the average mill', SRC.sitra], flow: ['Cotton bale', 'Mixing', 'Spinning', 'Yarn cone'], build: 'Yarn quality prediction, ring frame OEE, cotton buying and power per kg.', systems: ['Quality AI', 'Throughput AI', 'Procurement AI'], link: 'AI for textile spinning mills →' },
    { n: '02', slug: 'garment-manufacturing', where: 'Tiruppur · knitwear hub', h3: 'Garment manufacturing', fact: ['₹46,000 Cr', 'Tiruppur’s record knitwear exports in 2025–26', SRC.tea], flow: ['Fabric', 'Cutting', 'Stitching', 'QC', 'Shipment'], build: 'Voice QC, line efficiency, order tracking across factories and document AI.', systems: ['Quality AI', 'Throughput AI', 'Delivery AI'], link: 'AI for garment manufacturers →' },
    { n: '04', slug: 'd2c-fmcg-manufacturing', where: 'Brands selling across India', h3: 'D2C & FMCG manufacturing', fact: ['37.5% vs 5.3%', 'RTO on cash-on-delivery vs prepaid orders, one FY2026 D2C network', SRC.clickpost], flow: ['Product', 'Listing', 'Order', 'Delivery', 'Reorder'], build: 'One customer view, COD and RTO control, WhatsApp reorders and demand forecasting by channel.', systems: ['Revenue AI', 'Delivery AI', 'Procurement AI'], link: 'AI for D2C and FMCG brands →' },
  ],
  ownCards: [
    { n: '03', slug: 'jewellery-manufacturing', where: 'Coimbatore · gold jewellery', h3: 'Jewellery manufacturing', fact: ['~40,000', 'micro gold jewellery units in Coimbatore', SRC.indianJeweller], flow: ['Gold', 'Karigar', 'Hallmarking', 'Retailer'], build: 'Instant design search, retailer order tracking, gold loss control and hallmarking readiness.', systems: ['Revenue AI', 'Delivery AI', 'Procurement AI'], link: 'AI for gold jewellery manufacturers →' },
    { n: '05', slug: 'medical-devices', where: 'Makers and importers across India', h3: 'Medical devices', fact: ['$8.8 bn vs $4 bn', 'India’s medical device imports vs exports, FY25', SRC.parliamentary], flow: ['Make or import', 'Licence', 'Marketplace', 'Home'], build: 'Import and stock planning across marketplaces, complaint and returns AI, and CDSCO-ready records.', systems: ['Procurement AI', 'Quality AI', 'Revenue AI'], link: 'AI for medical device manufacturers →' },
  ],
  other: {
    kicker: 'Not on the map?',
    h3: 'Other manufacturing sectors',
    p: ['The five AI Advantage Systems work wherever things are made, checked, shipped and sold. We have written about ', ['aluminium die casting', '/blog/ai-aluminium-die-casting-india/'], ' and published a ', ['two-year case study from a Coimbatore furnishings company', '/case-studies/symphony-furnishings-ai-transformation-case-study/'], '.'],
    button: ['Ask about your sector →', '#audit'],
  },
}

export const PROOF = {
  eyebrow: 'Proof from the floor',
  h2: 'What has AI changed for manufacturers in each industry?',
  p: 'Three results we can show and two projects still running. We label which is which — a target is not a result, and month four is not month twelve.',
  items: [
    { label: 'Textile spinning', badge: 'Live in production', tone: 'live', big: '₹1 Cr', text: 'annual saving identified by Procurement AI; email intelligence across 1 lakh+ emails; one chatbot across 17 SAP modules.', who: 'Precot, a listed cotton spinner', src: ['StratAI, Precot deployment', '/claude-partner/'], link: ['See the textile spinning page →', '/industries/textile-spinning/'] },
    { label: 'Garment manufacturing', badge: 'Live', tone: 'live', big: '3:45 → 1:45', text: 'time to measure each garment with voice QC, at month 4; daily QC typing down from 1.5 hours to zero.', who: 'A German buying house in Tiruppur', src: ['StratAI case study', '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/'], link: ['See the garment manufacturing page →', '/industries/garment-manufacturing/'] },
    { label: 'D2C & FMCG', badge: 'Client testimonial', tone: 'live', big: '$1.5M → $5M', text: 'revenue over three years with StratAI as a long-term partner, in the founder’s words.', who: 'Lakshmi Krishna Naturals', src: ['StratAI testimonials', '/case-studies/'], link: ['See the D2C & FMCG page →', '/industries/d2c-fmcg-manufacturing/'] },
    { label: 'Jewellery manufacturing', badge: 'In progress — target, not a result', tone: 'wip', big: '64,000', text: 'active designs being moved into one AI catalogue, with a target of finding any design in 2 seconds.', who: 'A Coimbatore gold jewellery manufacturer', src: ['StratAI case study', '/case-studies/jewellery-manufacturer-ai-catalogue-order-intelligence/'], link: ['See the jewellery manufacturing page →', '/industries/jewellery-manufacturing/'] },
    { label: 'Medical devices', badge: 'In progress — no outcome metric yet', tone: 'wip', big: '7–8', text: 'marketplace data sources joined into one procurement planning engine.', who: 'A post-funding consumer medical device maker', src: ['StratAI case study', '/case-studies/domain-first-principle-ai-transformation/'], link: ['See the medical devices page →', '/industries/medical-devices/'] },
  ],
  after: ['All write-ups are on our ', ['case studies page', '/case-studies/'], '.'],
}

// The five systems in the order of the matrix columns. Each leak points at one of them; the three leaks of an industry are its three core systems.
const SYS = {
  Q: { name: 'Quality AI', slug: 'quality-ai' },
  T: { name: 'Throughput AI', slug: 'throughput-ai' },
  D: { name: 'Delivery AI', slug: 'delivery-ai' },
  R: { name: 'Revenue AI', slug: 'revenue-ai' },
  P: { name: 'Procurement AI', slug: 'procurement-ai' },
}
const leak = (q, s, first, metric) => ({ q, sys: SYS[s].name, slug: SYS[s].slug, first, metric })

export const LEAK = {
  eyebrow: 'Two clicks',
  h2: 'Spot your leak: which AI system should you start with?',
  p: 'Pick your industry, then the problem that costs you most. You’ll see which of our five AI Advantage Systems to start with, what it does first and the number it moves.',
  step1: 'Step 1 · your industry',
  step2: 'Step 2 · what hurts most?',
  yourLeak: 'Your leak',
  startWith: 'Start with',
  first: 'What it does first',
  metric: 'Number that moves',
  cta: 'Fix this leak — free audit',
  event: 'leak_pick', // GA4 event name, sent on every leak click with the industry, the leak and the system
  industries: [
    { key: 'textile-spinning', name: 'Textile spinning', leaks: [
      leak('Yarn quality complaints from buyers', 'Q', 'Predicts yarn quality from mixing and machine data, and flags drift before cones are packed.', 'IPI, U%, buyer complaints'),
      leak('Ring frames run below speed', 'T', 'Tracks ring frame OEE shift by shift and shows which frames lose speed and why.', 'Ring frame OEE, speed, stoppages'),
      leak('Cotton cost eats our margin', 'P', 'Compares cotton buying options against your mixing needs and tracks power per kg of yarn.', 'Cotton cost per kg, power per kg of yarn'),
    ] },
    { key: 'garment-manufacturing', name: 'Garments', leaks: [
      leak('QC data entry eats the inspectors’ day', 'Q', 'Inspectors speak each measurement; the system checks it against the tech pack and builds the QC report.', 'Time per garment measured, DHU, QC typing hours'),
      leak('Sewing lines run below target', 'T', 'Tracks hourly output against SAM by line and operation, and spots the bottleneck operation early.', 'Line efficiency, line balance, output vs SAM'),
      leak('Orders ship late and buyers chase us', 'D', 'Puts every PO across every unit in one live view, checked against the TNA calendar, and flags orders at risk days before the ship date.', 'OTIF, orders at risk, TNA milestones missed'),
    ] },
    { key: 'jewellery-manufacturing', name: 'Jewellery', leaks: [
      leak('Retailers wait while we search for a design', 'R', 'Turns your designs into a searchable catalogue: type, speak or send a photo and the closest designs come back with weight and purity.', 'Design search time, retailer orders captured'),
      leak('Orders stall between karigar and hallmarking', 'D', 'Follows every order through casting, karigar job work, polishing and hallmarking, and flags orders at risk before the retailer calls.', 'On-time dispatch, orders at risk, hallmarking turnaround'),
      leak('Gold goes missing between stages', 'P', 'Matches gold issued and returned at every stage and karigar, and shows where loss is highest.', 'Gold loss %, gold inventory against orders'),
    ] },
    { key: 'd2c-fmcg-manufacturing', name: 'D2C & FMCG', leaks: [
      leak('Customers buy once and never come back', 'R', 'Joins customers from your website, marketplaces, WhatsApp and distributors into one profile, and shows who is due to reorder.', 'Repeat purchase rate, reorder timing, customer lifetime value'),
      leak('Too many COD parcels come back', 'D', 'Scores every COD order for risk before it ships, and sends WhatsApp confirmations and prepaid offers.', 'RTO rate, COD share, failed deliveries'),
      leak('We run out of some products and overstock others', 'P', 'Forecasts demand by SKU and channel, and plans production and raw material around it, with expiry in mind.', 'Stock-outs, overstock, expiry write-offs'),
    ] },
    { key: 'medical-devices', name: 'Medical devices', leaks: [
      leak('Stock-outs on one marketplace, overstock on another', 'P', 'Joins sales, ads, returns and stock from every marketplace into one planning engine, and sets stock targets by SKU and channel.', 'Stock-outs, days of stock, import order size'),
      leak('Complaints and returns pile up before we see the pattern', 'Q', 'Reads reviews, return reasons and complaint logs, groups them by defect, model and batch, and drafts CAPA records for your team to approve.', 'Complaint rate by batch, return rate, CAPA closure time'),
      leak('Ad spend grows faster than margin', 'R', 'Watches ACOS, competitor prices, Buy Box share and ratings by SKU, and flags wasted ad spend and listings that need a fix.', 'ACOS, Buy Box share, ratings'),
    ] },
  ],
}

// 1 = core system on that industry's page, 0 = available on request. Columns follow SYS: Quality, Throughput, Delivery, Revenue, Procurement.
export const MATRIX = {
  h3: 'AI systems by industry at a glance',
  core: 'core system on that industry’s page',
  avail: 'available on request',
  industry: 'Industry',
  systems: Object.values(SYS),
  rows: [
    ['Textile spinning', 'textile-spinning', [1, 1, 0, 0, 1]],
    ['Garment manufacturing', 'garment-manufacturing', [1, 1, 1, 0, 0]],
    ['Jewellery manufacturing', 'jewellery-manufacturing', [0, 0, 1, 1, 1]],
    ['D2C & FMCG manufacturing', 'd2c-fmcg-manufacturing', [0, 0, 1, 1, 1]],
    ['Medical devices', 'medical-devices', [1, 0, 0, 1, 1]],
  ],
}

export const LEARN = {
  eyebrow: 'Why sector knowledge matters',
  h2: 'How does StratAI learn your industry before building AI?',
  p: 'Most AI projects fail because the vendor knows the technology but not the business. We’re based in Coimbatore, close to the mills, factories and jewellery units we work with — and we start where the work happens.',
  items: [
    ['We go to the floor first', 'Before any software, we walk your process: the spinning department, the cutting table, the karigar’s bench, the packing line. Then we learn the numbers your people already use.'],
    ['We start with your logic, not ours', 'Our medical devices client asked for a planning system. We mapped every variable in their procurement logic first — and found the bigger lever was how the team was managed. That’s the domain-first principle.'],
    ['We tell you when it isn’t working yet', 'If a project is at month four with no outcome metric, we say so. If something won’t pay back, the audit says that too.'],
  ],
  quote: { text: 'We are only in month four. There is no outcome metric yet.', by: 'Palaniappan SN', role: 'Co-Founder, StratAI', in: ['medical devices case study', '/case-studies/domain-first-principle-ai-transformation/'] },
  more: ['Read more: ', ['Your AI Vendor Knows Technology. The Question Is Whether They Know Your Business.', '/blog/ai-vendor-selection-manufacturing-domain-expertise/'], ' · ', ['How we work', '/engagement-model/']],
}

export const SYSTEMS = {
  eyebrow: 'The five systems',
  h2: 'What are StratAI’s AI Advantage Systems?',
  p: ['Five systems, each aimed at one line of your P&L. Every industry page shows which ones matter most there. ', ['All solutions →', '/solutions/']],
  items: [
    ['Quality AI', 'quality-ai', 'Finds defects, drift and rework causes early — from QC readings, machine data, returns and complaints.'],
    ['Throughput AI', 'throughput-ai', 'Raises output from the machines and lines you already have — downtime, speed and line efficiency.'],
    ['Delivery AI', 'delivery-ai', 'Predicts late orders and failed deliveries early, so promises to buyers and customers are kept.'],
    ['Revenue AI', 'revenue-ai', 'Grows sales from existing customers and catalogues — reorders, pricing, ads and customer views.'],
    ['Procurement AI', 'procurement-ai', 'Cuts the cost of raw material and stock — forecasting, buying, imports and supplier analysis.'],
  ],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI for manufacturing industries: common questions',
  items: [
    { q: 'Which industries does StratAI build AI for?', a: ['Five manufacturing sectors: ', ['textile spinning', '/industries/textile-spinning/'], ', ', ['garment manufacturing', '/industries/garment-manufacturing/'], ', ', ['jewellery manufacturing', '/industries/jewellery-manufacturing/'], ', ', ['D2C & FMCG', '/industries/d2c-fmcg-manufacturing/'], ' and ', ['medical devices', '/industries/medical-devices/'], '. We also take on other manufacturing sectors after a free audit.'] },
    { q: 'Why does industry-specific AI matter?', a: ['Because the numbers that matter differ by sector — power per kg of yarn in spinning, gold loss in jewellery, returned parcels in D2C. AI built around your sector’s numbers gets used; generic AI gets ignored.'] },
    { q: 'Which AI system should we start with?', a: ['Start with the problem that costs you most. Quality problems point to Quality AI, machine and line losses to Throughput AI, late orders to Delivery AI, slow sales to Revenue AI and raw material cost to Procurement AI. The audit ranks them for you.'] },
    { q: 'My industry isn’t listed. Can you still help?', a: ['Often, yes. The five systems apply wherever things are made, checked, shipped and sold. Book the free audit and we’ll tell you honestly whether AI is worth it for your sector.'] },
    { q: 'Do we need new machines or software first?', a: ['No. We start with the data your team already keeps — ERP or Tally exports, spreadsheets, QC sheets, marketplace reports and WhatsApp messages.'] },
    { q: 'Do you only work with companies in Coimbatore?', a: ['No. We’re based in Coimbatore and work remotely or on site with manufacturers anywhere in India.'] },
    { q: 'How long before we see results?', a: ['The audit takes half a day. Results typically show in the P&L within six months of the build starting.'] },
    { q: 'What does the audit cost?', a: ['The half-day audit is free, with no commitment. You get 3–5 AI use cases ranked by P&L impact.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day · no commitment',
  h2: 'Find where AI pays back in your business, for free',
  p: 'Tell us your industry and what hurts. We’ll walk your process with your team and leave you with 3–5 AI use cases ranked by rupees.',
  checks: ['Remote or on site, anywhere in India', 'We reply within 1 working day'],
  whatsapp: WHATSAPP,
  form: {
    label: 'Industry',
    options: [...SECTOR_OPTIONS, 'Another manufacturing sector'],
    checksLabel: 'What hurts most right now?',
    checks: ['Quality and rework', 'Machine and line output', 'Late orders', 'Sales and repeat customers', 'Raw material and stock'],
    button: 'Book my free AI audit',
  },
}

// Titles are the posts' own titles.
export const GUIDES = {
  h2: 'Guides on AI across manufacturing',
  items: [
    { tag: 'Guide', slug: 'ai-for-manufacturing-companies-complete-guide', t: 'AI for Manufacturing Companies: The Complete Guide — What Works, What Doesn’t, and What Actually Shows Up in Your P&L' },
    { tag: 'Shop floor', slug: 'ai-use-cases-for-manufacturing-companies-shop-floor', t: 'AI Use Cases for Manufacturing Companies — Part 1: The Shop Floor Use Cases That Actually Change Your Cost Structure' },
    { tag: 'Revenue', slug: 'ai-use-cases-for-manufacturing-companies-revenue-side', t: 'AI Use Cases for Manufacturing Companies — Part 2: The Revenue-Side Use Cases Most Manufacturers Have Never Considered' },
    { tag: 'Case study', slug: 'symphony-furnishings-ai-transformation-case-study', t: 'How AI Transformation Actually Looks in Reality — A 2-Year Case Study from a Coimbatore Furnishings Company' },
    { tag: 'Die casting', slug: 'ai-aluminium-die-casting-india', t: 'Why Your Aluminium Die Casting Plant Is Losing Money Every Month — and Why Your ERP Will Never Tell You' },
    { tag: 'Readiness', slug: 'ai-readiness-for-manufacturing-companies-5-questions', t: 'Before Your Manufacturing Company Invests in AI — Answer These 5 Questions. Most Can’t Answer Question 2.' },
  ],
}

export const SERVICES = {
  h2: 'Services that work across every industry',
  p: 'Need a plan before a system, or help with sales and marketing tools? These services sit alongside every industry.',
  links: [['AI Strategy Consulting', '/services/ai-strategy-consulting/'], ['Zoho CRM AI', '/services/zoho-crm-ai/'], ['AI Marketing Automation', '/services/marketing-automation/'], ['E-commerce AI', '/services/ecommerce-ai/']],
}
