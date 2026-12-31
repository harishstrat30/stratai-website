// Copy for /industries/garment-manufacturing/, taken from "Industry — stratai.io industries garment-manufacturing.pdf" (9 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data), not page content: see
// app/industries/garment-manufacturing/page.js. Text pieces: a string, [label, href] for a link, { r: n } for a [n] source link, { b: 'text' } for bold.
// Left out because the PDF marks them [CONFIRM]: the "[CONFIRM reviewer]" tag after the reviewer's name and the placeholder client quote
// in the case study block. Written here, not in the PDF: the problem / data / AI / metric panels of the six process stages the PDF does
// not show open (it shows "05 · Finishing & QC" only), the middle readiness messages, the other options of the "You are a" field,
// and the [5] link on the "more than 50 countries" line (source 5 is listed in the PDF but not linked from any line).

export const KEY = 'garment'
export const PATH = '/industries/garment-manufacturing/'
export const NAME = 'Garment manufacturing'
export const SOURCE = 'industries-garment-manufacturing'
export const PAGE_LABEL = 'Garment manufacturing industry page'

export const META = {
  title: 'AI for Garment Manufacturers & Buying Houses | StratAI',
  description: 'AI for garment exporters and buying houses in Tiruppur: voice QC, line efficiency, order tracking across factories and document AI. Free factory audit.',
  updated: '9 December 2026',
  updatedISO: '2026-12-09',
  serviceType: 'AI for garment manufacturing',
  audience: 'Garment exporters and buying houses',
}

export const HERO = {
  h1: ['Less retyping. Fewer late shipments. ', 'More garments out the door.'],
  sub: 'AI for garment manufacturers and buying houses in Tiruppur and across India — QC, line efficiency, order tracking and export documents.',
  lead: [
    { b: 'At a German buying house in Tiruppur, our voice QC system cut the time to measure each garment from 3 minutes 45 seconds to 1 minute 45 seconds — and daily QC data entry from 1.5 hours to zero' },
    { r: 9 },
    ' We build systems like it for exporters, contract factories and buying houses.',
  ],
  stats: [
    ['3:45 → 1:45', 'minutes to measure each garment'],
    ['1.5 h → 0', 'daily QC data entry'],
    ['25+', 'contract factories in one view'],
  ],
  buttons: [['Calculate your line gain', '#calc'], ['See AI from PO to shipment', '#map']],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  form: {
    eyebrow: 'Free · half a day · on your factory floor',
    heading: 'Get a free half-day factory audit',
    sub: 'We walk from cutting to packing and rank 3–5 AI use cases by P&L impact.',
    companyLabel: 'Company',
    companyPlaceholder: 'Factory or buying house',
    button: 'Book my factory audit',
    whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20garment%20factory%20audit.',
  },
}

export const NUMBERS = {
  eyebrow: 'The industry in numbers',
  h2: 'Garment manufacturing in India and Tiruppur: the facts',
  p: ['Tiruppur ships to more than 50 countries', { r: 5 }, ' from a town with no port. Its exporters aim for ₹1 lakh crore by 2030', { r: 2 }, '. Getting there needs more output per line — not just more lines.'],
  items: [
    ['₹46,000 Cr', ['Tiruppur’s record knitwear exports in 2025–26, says the Tiruppur Exporters Association', { r: 1 }]],
    ['~60%', ['of India’s knitwear exports come from Tiruppur — and about 90% of its cotton knitwear', { r: 2 }]],
    ['1 million+', ['jobs in the Tiruppur cluster', { r: 1 }]],
    ['70%+', ['of India’s knitwear production is in Tamil Nadu', { r: 4 }]],
    ['₹1.39 lakh Cr', ['India’s readymade garment exports in 2025–26 — the largest textile export category', { r: 3 }]],
  ],
}

export const MARGIN = {
  eyebrow: 'Where margin goes',
  h2: 'Why do garment exporters lose margin on orders they have already won?',
  lead: 'Because the order is won at FOB price and lost on the floor — minutes on every measurement, a line waiting for cut panels, a shipment that misses the vessel.',
  bullets: [
    [{ b: 'Line efficiency: ' }, 'Technopak’s analysis put the average Indian factory at 47% against a benchmark of about 56%', { r: 6 }, '.'],
    [{ b: 'Waiting for cutting: ' }, 'a typical line loses 3–8% of its efficiency when cut panels don’t arrive on time', { r: 7 }, '.'],
    [{ b: 'Retyping: ' }, 'QC readings, POs and packing lists are copied by hand between paper, Excel and the ERP — every day, in every factory.'],
  ],
  after: ['New trade deals raise the stakes: India’s FTA with the UK was signed in July 2025 and with the EU concluded in January 2026', { r: 8 }, '. Buyers in those markets will expect faster, cleaner, better-documented shipments.'],
  chart: {
    title: ['Sewing efficiency, Indian factories', { r: 6 }],
    rows: [['Average Indian factory', 47, '47%', false], ['Benchmark factory', 56, '56%', true]],
    notes: [
      ['Nine points of efficiency on the same machines and the same people is roughly ', { b: '19% more garments a day' }, '.'],
      'Older industry benchmark; your factory’s number comes from the audit.',
    ],
  },
}

export const CALC = {
  kind: 'garment',
  eyebrow: 'Calculator',
  h2: 'How many more garments could your lines make?',
  p: 'Set your lines, operators, the style’s SAM and today’s efficiency. See what a 5-point efficiency gain is worth — and how many QC hours voice measurement frees up.',
  p2: ['Output = operators × 480 minutes × efficiency ÷ SAM. QC saving uses the 2 minutes per piece measured at our Tiruppur client', { r: 9 }, '.'],
  button: 'Get my real numbers in the audit',
}

export const DAY = {
  eyebrow: 'A day in the factory',
  h2: 'What changes for QC, merchandisers and supervisors with AI?',
  p: 'Your people already know every buyer and every style. AI takes the retyping and phone-chasing off them. A composite day from the factories we visit — illustrative, not one client.',
  before: {
    h3: 'Before: paper, phones and surprises',
    rows: [
      ['8:00', 'QC inspector measures each garment with a tape, writes the readings on paper, then types them into Excel.'],
      ['10:30', 'Merchandiser phones five factories to ask where PO 2384 stands. Two don’t pick up.'],
      ['14:00', 'Line 4 is stuck on collar attach. Supervisor notices when the WIP pile is already high.'],
      ['19:00', 'Buyer emails: ship date in nine days, cutting still not done at Unit 7. First anyone hears of it.'],
    ],
  },
  after: {
    h3: 'After: one view, earlier warnings',
    rows: [
      ['8:00', 'Inspector reads measurements aloud; voice QC records them against the spec and flags anything out of tolerance.'],
      ['10:30', 'Merchandiser opens one screen: every PO across every factory, with the three at risk on top.'],
      ['11:00', 'Line 4’s bottleneck flagged mid-morning, with a rebalancing suggestion for the supervisor.'],
      ['19:00', 'Unit 7’s cutting delay was flagged four days ago — the buyer already has a revised plan.'],
    ],
  },
  close: [{ b: 'The QC team, merchandisers and supervisors stay in charge. AI doesn’t sew a single seam — it gives your people back the hours they spend typing and chasing.' }],
}

export const MAP = {
  eyebrow: 'Process map',
  h2: 'Where does AI fit in garment production, from PO to shipment?',
  p: 'Tap a stage to see the problem, the data you already have and what AI does with it.',
  labels: ['The problem', 'Data you already have', 'What AI does', 'Metric that moves'],
  active: 4,
  stages: [
    { tab: '01 · Orders & tech packs', cols: ['Buyer POs and tech packs arrive by email and are retyped into Excel or the ERP.', 'Buyer POs, tech packs, spec sheets', 'Document AI reads POs and tech packs and extracts quantities, sizes, points of measure and dates.', 'Time to enter a PO'] },
    { tab: '02 · Fabric & trims', cols: ['Fabric and trims arrive late or short, and the line finds out when it runs out.', 'Fabric and trims POs, supplier dates, stock registers', 'Procurement AI tracks fabric and trims against the TNA calendar and flags delays early.', 'Fabric on-time receipt'] },
    { tab: '03 · Cutting', cols: ['A typical line loses 3–8% of its efficiency when cut panels don’t arrive on time.', 'Cutting and bundle records, TNA calendar', 'Delivery AI flags cutting delays against the TNA days before the ship date.', 'Cutting on time'] },
    { tab: '04 · Sewing', cols: ['The bottleneck operation shows up when the WIP pile is already high.', 'Hourly production boards, operation bulletins with SAM', 'Throughput AI tracks hourly output against SAM by line and operation, spots the bottleneck early and suggests how to rebalance.', 'Line efficiency'] },
    { tab: '05 · Finishing & QC', cols: ['Measurements are written on paper and retyped; defects surface late.', 'Measurement sheets, inline and end-line QC, AQL results', 'Voice QC records measurements, checks tolerances and tracks DHU by line in real time.', 'DHU, time per measurement'] },
    { tab: '06 · Packing & shipment', cols: ['Packing lists don’t match the PO, and nobody finds out until the shipment is leaving.', 'Packing lists, commercial invoices, buyer POs', 'Document AI matches packing lists and invoices to the PO and flags mismatches before the shipment leaves.', 'Document mismatches at dispatch'] },
    { tab: '07 · Buyer & factory updates', cols: ['Merchandisers phone and message factories for status, and buyers hear about delays last.', 'WhatsApp updates, Excel sheets, photos from factories', 'Delivery AI reads the updates factories already send into one live view and drafts buyer updates for you.', 'OTIF'] },
  ],
  note: ['Every stage maps to one of our ', ['AI Advantage Systems', '/solutions/'], ' — the four below matter most for garments.'],
}

export const SOLUTIONS = {
  eyebrow: 'Solutions',
  h2: 'AI solutions for garment manufacturers: quality, delivery, efficiency and documents',
  p: 'Four places where garment margin is won or lost. Buying houses usually start with Delivery or Quality; factories with Throughput.',
  items: [
    { sample: 'ipGQuality', kicker: 'Quality AI', h3: 'Voice QC, garment measurement and AI quality control', p: 'Inspectors speak measurements instead of writing them; the system checks each point of measure against the tech pack, tracks DHU by line and prepares AQL reports for the buyer.', chips: ['Voice QC', 'DHU', 'AQL inspection'], link: ['Explore Quality AI for garments →', '/solutions/quality-ai/'] },
    { sample: 'ipGDelivery', kicker: 'Delivery AI', h3: 'On-time delivery and order tracking across contract factories', p: 'One live view of every PO across every unit, checked against the TNA calendar, with orders at risk flagged days before the ship date — and buyer updates drafted for you.', chips: ['TNA tracking', 'WIP visibility', 'OTIF'], link: ['Explore Delivery AI for garments →', '/solutions/delivery-ai/'] },
    { sample: 'ipGThroughput', kicker: 'Throughput AI', h3: 'Sewing line efficiency, line balancing and bottlenecks', p: 'Tracks hourly output against SAM by line and operation, spots the bottleneck operation early and suggests how to rebalance the line.', chips: ['Line efficiency', 'Line balancing', 'SAM / SMV'], link: ['Explore Throughput AI for garments →', '/solutions/throughput-ai/'] },
    { sample: 'ipGDocument', kicker: 'Document AI', h3: 'Tech packs, purchase orders and export documents, read automatically', p: 'Reads buyer POs, tech packs, packing lists and invoices, extracts the data into your systems and flags mismatches before the shipment leaves.', chips: ['PO automation', 'Tech pack extraction', 'Packing list checks'], link: ['Explore Document AI for garments →', '/services/'] },
  ],
  note: ['Fabric and trims buying? ', ['Procurement AI', '/solutions/procurement-ai/'], '. Buyer enquiries and merchandising emails? ', ['Revenue AI', '/solutions/revenue-ai/'], ' and ', ['Zoho CRM AI', '/services/zoho-crm-ai/'], '. Seasonal hiring and contractor teams? ', ['HR AI', '/services/hr-ai-for-manufacturing/'], '.'],
}

export const CASE = {
  eyebrow: 'Case study · Tiruppur buying house',
  h2: 'How a German buying house in Tiruppur took QC off paper',
  p: [{ b: 'A German buying house serving 50+ European fashion brands runs its India operations from Tiruppur, with 25+ contracted factories.' }, { r: 9 }, ' QC readings were written by hand and retyped every evening.'],
  bullets: [
    [{ b: 'Voice AI for QC: ' }, 'inspectors speak measurements; the system records and checks them.'],
    [{ b: 'Measurement time per piece: ' }, '3:45 down to 1:45, measured at month 4.'],
    [{ b: 'Daily QC data entry: ' }, '1.5 hours down to zero.'],
  ],
  primary: ['Read the full case study', '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/'],
  stats: [['−53%', 'time to measure each garment'], ['0 h', 'daily QC typing, from 1.5 h'], ['50+', 'European brands served'], ['25+', 'contract factories']],
}

export const FIT = {
  eyebrow: 'No new machines',
  h2: 'Works with the paper, Excel and WhatsApp your factories already use',
  p: ['No new sewing machines, no new ERP. AI reads what your QC teams, merchandisers and factories already produce — read access is enough to start. See how AI connects to ', ['your ERP', '/blog/erp-ai-integration-manufacturing/'], '.'],
  items: [
    ['Quality data', 'Measurement sheets · inline and end-line QC reports · AQL inspection results · buyer audit reports'],
    ['Production', 'Hourly production boards · cutting and bundle records · operation bulletins with SAM'],
    ['Orders & documents', 'Buyer POs · tech packs · TNA calendars · packing lists · invoices'],
    ['Business systems', 'Garment ERP or Excel MIS · Tally · Zoho CRM · email'],
    ['People', 'WhatsApp groups between merchandisers, factories and QC — where most updates already happen'],
  ],
}

export const MYTHS = {
  eyebrow: 'Myths vs reality',
  h2: 'AI in garment manufacturing: four myths that keep factories on paper',
  p: ['What exporters tell us on the first visit — and what we see once the data is on the table. Read ', ['7 don’ts of AI for manufacturers', '/blog/ai-for-manufacturing-companies-7-donts/'], '.'],
  items: [
    ['“AI is for big factories with modern ERPs.”', 'Our Tiruppur client started with paper measurement sheets and WhatsApp. The first win came from removing retyping, not from new software.'],
    ['“Operators and inspectors won’t use it.”', 'Voice QC was adopted because it made the inspector’s day easier — speaking is faster than writing and typing.'],
    ['“Buyers won’t accept AI-generated reports.”', 'The data comes from your own inspectors; AI only records, checks and formats it. Reports are cleaner and on time.'],
    ['“We’ll need to change our factories.”', 'Contract factories keep working as they do. AI sits on top, reading the updates they already send.'],
  ],
}

export const QUIZ = {
  eyebrow: '60-second check',
  h2: 'Is your garment factory or buying house ready for AI?',
  p: 'Answer five questions. Your score updates as you go.',
  button: 'Book the free factory audit',
  questions: [
    'We know our sewing line efficiency for each line, every day.',
    'QC measurements are recorded digitally, not only on paper.',
    'We can see the status of every open PO without phoning a factory.',
    'Buyer POs and tech packs are stored in one place, not only in email.',
    'One person in management will own an AI project.',
  ],
  deeper: ['Go deeper: ', ['AI readiness: 5 questions', '/blog/ai-readiness-for-manufacturing-companies-5-questions/'], ' · ', ['ending the production black box', '/blog/production-black-box-manufacturing-visibility/']],
}

export const GLOSSARY = {
  eyebrow: 'Glossary',
  h2: 'Garment manufacturing terms, explained in one line each',
  p: 'The numbers AI watches in a garment factory — written for owners and buying-house heads, not only industrial engineers.',
  terms: [
    ['SAM / SMV', 'Standard allowed minutes (or standard minute value): the time a trained operator needs for an operation or a whole garment.'],
    ['Line efficiency', 'Standard minutes produced ÷ minutes worked by the line, as a percentage.'],
    ['DHU', 'Defects per hundred units: defects found ÷ pieces checked × 100.'],
    ['AQL', 'Acceptable quality limit: the sampling standard buyers use to accept or reject a lot, based on ISO 2859-1.'],
    ['Inline / end-line inspection', 'Checks made during sewing (inline) and on finished garments at the end of the line.'],
    ['POM', 'Point of measure: each dimension on the spec sheet, such as chest, length or sleeve.'],
    ['Tech pack', 'The buyer’s technical file: sketches, measurements, materials and construction details.'],
    ['TNA calendar', 'Time and action calendar: the dated plan from order to shipment.'],
    ['PP sample', 'Pre-production sample, approved by the buyer before bulk production starts.'],
    ['OTIF', 'On time, in full: the share of orders shipped complete by the agreed date.'],
  ],
}

export const START = {
  eyebrow: 'How we start',
  h2: 'How does an AI project start at a garment factory or buying house?',
  p: ['Three steps, and you see the result of each before deciding on the next. Our Tiruppur client’s measurement gains were recorded at month 4. ', ['Our full engagement model →', '/engagement-model/']],
  steps: [
    ['Step 1 · Half a day', 'Free factory audit', 'We walk cutting, sewing, finishing and QC with your team and rank 3–5 AI use cases by P&L impact.'],
    ['Step 2 · 1 month', 'Deep dive', 'Production, QC, order and document flows studied across your units; baseline agreed.'],
    ['Step 3 · Retainer', 'Build & measure', 'The first system goes live on your lines and is tracked monthly against the baseline.'],
  ],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI for garment manufacturers: common questions',
  items: [
    { q: 'How is AI used in garment manufacturing?', a: ['AI in garment manufacturing records and checks QC measurements, tracks sewing line efficiency against SAM, flags orders at risk of missing the ship date, and reads POs, tech packs and packing lists so they don’t have to be retyped.'] },
    { q: 'What is voice QC?', a: ['Voice QC lets inspectors speak garment measurements instead of writing them down. The system records each point of measure, checks it against the tech pack tolerance and builds the QC report automatically.'] },
    { q: 'Can AI improve sewing line efficiency?', a: ['Yes. By tracking hourly output against SAM for each operation, AI finds the bottleneck early and suggests how to rebalance the line, so more garments come off the same machines.'] },
    { q: 'How does AI help buying houses with many factories?', a: ['It gives merchandisers one view of every PO across every contract factory, checked against the TNA calendar, with orders at risk flagged days ahead and buyer updates drafted automatically.'] },
    { q: 'Do our contract factories need new software?', a: ['No. AI reads the updates factories already send — Excel sheets, photos, WhatsApp messages — so they keep working the way they do.'] },
    { q: 'Can AI read tech packs and purchase orders?', a: ['Yes. Document AI extracts quantities, sizes, points of measure and dates from POs, tech packs and packing lists into your systems and flags mismatches before shipment.'] },
    { q: 'Do you work in Tiruppur (Tirupur)?', a: ['Yes. StratAI is based in Coimbatore, about an hour from Tiruppur, and works on site with exporters, factories and buying houses there. ', ['About StratAI', '/about-us/'], '.'] },
    { q: 'How long before we see results?', a: ['The audit takes half a day and the deep dive one month. At our Tiruppur client, the measurement time savings were measured at month 4.'] },
    { q: 'What does it cost?', a: ['The half-day factory audit is free. The deep dive and build are quoted after the audit, sized to the P&L line you choose to fix first.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day · on site',
  h2: 'Find where your orders lose time: free, in half a day',
  p: 'We walk your factory or your buying-house workflow and leave you with 3–5 AI use cases ranked by rupees. No fee, no commitment.',
  checks: ['On site in Tiruppur, Coimbatore, Erode, Karur and across India', 'We reply within 1 working day'],
  whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20garment%20factory%20audit.',
  form: {
    label: 'You are a',
    options: ['Garment exporter / factory', 'Buying house', 'Contract factory', 'Other'],
    companyLabel: 'Company',
    select2Label: 'What hurts most right now?',
    select2Options: ['QC and measurement', 'Line efficiency', 'Late shipments', 'Retyping documents', 'Factory visibility'],
    button: 'Book my free factory audit',
  },
}

export const GUIDES = {
  h2: 'Guides on AI for garment and apparel manufacturing',
  items: [
    { tag: 'Visibility', slug: 'production-black-box-manufacturing-visibility', t: 'Ending the production black box' },
    { tag: 'Shop floor', slug: 'ai-shop-floor-integration-manufacturing', t: 'AI shop-floor integration' },
    { tag: 'Quality', slug: 'ai-defect-detection-quality-control-manufacturing-india', t: 'AI defect detection for quality control in India' },
    { tag: 'Planning', slug: 'ai-in-manufacturing-production-planning-reimagined-with-ai', t: 'Production planning reimagined with AI' },
    { tag: 'Late orders', slug: 'can-ai-flag-late-work-order-before-promise-date', t: 'Can AI flag a late work order in time?' },
    { tag: 'Pillar', slug: 'ai-for-manufacturing-companies-complete-guide', t: 'AI for manufacturing companies: the complete guide' },
  ],
}

export const OTHERS = {
  h2: 'From yarn to brand: other industries we serve',
  p: 'Your yarn comes from Coimbatore’s spinning mills, and your garments end up with D2C brands. We work across the chain.',
  links: [['Textile spinning', '/industries/textile-spinning/'], ['D2C & FMCG', '/industries/d2c-fmcg-manufacturing/'], ['Jewellery manufacturing', '/industries/jewellery-manufacturing/'], ['Medical devices', '/industries/medical-devices/']],
  all: ['All industries', '/industries/'],
}

export const SOURCES = [
  ['Construction World — Tiruppur posts record ₹460 bn exports in FY26', 'https://www.constructionworld.in/policy-updates-and-economic-news/tiruppur-posts-record-rs-460-bn-exports-in-fy26/93856'],
  ['Asianet Newsable — Tiruppur knitwear exports and 2030 target (Rubix Data Sciences)', 'https://newsable.asianetnews.com/business/tiruppur-hits-record-knitwear-exports-targets-1-lakh-crore-by-2030-articleshow-v1xpzeg'],
  ['Ministry of Textiles via TBS News — India’s textile exports FY 2025–26', 'https://www.tbsnews.net/node/1418281'],
  ['Investing in Tamil Nadu (Guidance Tamil Nadu) — Textile, Apparel & Technical Textiles', 'https://investingintamilnadu.com/sectors/textile-apparel-technical-textiles'],
  ['DT Next — Tirupur exports by market, 2025–26', 'https://www.dtnext.in/news/tamilnadu/global-unrest-tirupurs-garment-woes-spill-over'],
  ['Online Clothing Study — Technopak analysis of apparel factory efficiency in India', 'https://onlineclothingstudy.com/?p=10924'],
  ['Apparel Resources — Continuous production line approach', 'https://apparelresources.com/business-news/manufacturing/integrated-continuous-production-line-approach-improve-factory-operations/'],
  ['PIB — India’s FTA progress, FY 2025–26', 'https://pib.gov.in/PressReleasePage.aspx?PRID=2254367'],
  ['StratAI — Tirupur buying house case study', '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/'],
]
