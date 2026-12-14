// Copy for /industries/jewellery-manufacturing/, taken from "Industry — stratai.io industries jewellery-manufacturing.pdf" (9 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data), not page content: see
// app/industries/jewellery-manufacturing/page.js. Text pieces: a string, [label, href] for a link, { r: n } for a [n] source link, { b: 'text' } for bold.
// Left out because the PDF marks them [CONFIRM]: the "[CONFIRM reviewer]" tag after the reviewer's name, and the placeholder client quote in
// the case study block (so whether Padma Raj Jewellers can be named is not stated anywhere on the page). Written here, not in the PDF: the
// problem / data / AI / metric panels of the six process stages the PDF does not show open (it shows "02 · Catalogue & enquiries" only), the
// middle readiness messages, and the options of the "Catalogue size" field.

export const KEY = 'jewellery'
export const PATH = '/industries/jewellery-manufacturing/'
export const NAME = 'Jewellery manufacturing'
export const SOURCE = 'industries-jewellery-manufacturing'
export const PAGE_LABEL = 'Jewellery manufacturing industry page'

export const META = {
  title: 'AI for Gold Jewellery Manufacturers | Coimbatore | StratAI',
  description: 'AI for gold jewellery manufacturers: instant design search, retailer order tracking, gold loss control and HUID hallmarking readiness. Free half-day audit.',
  updated: '9 December 2026',
  updatedISO: '2026-12-09',
  serviceType: 'AI for jewellery manufacturing',
  audience: 'Gold jewellery manufacturers',
}

export const HERO = {
  eyebrow: 'Industry · Gold jewellery manufacturing',
  h1: ['64,000 designs. One retailer waiting. ', 'Find it in seconds.'],
  sub: 'AI for gold jewellery manufacturers in Coimbatore and across India — design search, retailer orders, gold loss and hallmarking.',
  lead: [
    'Most jewellery manufacturers still sell from PDF printouts and WhatsApp photos, and track gold by hand across karigars. StratAI builds AI that finds any design in seconds, turns retailer chats into orders and shows where every gram goes — at a time when gold prices are about 46% higher than a year ago',
    { r: 2 },
    '.',
  ],
  stats: [
    ['64,000', 'active designs in one AI catalogue'],
    ['2 seconds', 'target time to find any design'],
    ['In progress', 'live build at a Coimbatore manufacturer'],
  ],
  buttons: [['Calculate your gold loss', '#calc'], ['See AI from design to dispatch', '#map']],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  form: {
    eyebrow: 'Free · half a day · at your unit',
    heading: 'Get a free half-day jewellery AI audit',
    sub: 'We walk your catalogue, order desk and metal flow and rank 3–5 AI use cases by P&L impact.',
    companyLabel: 'Company',
    companyPlaceholder: 'Jewellery manufacturer',
    button: 'Book my jewellery audit',
    whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20jewellery%20AI%20audit.',
  },
}

export const NUMBERS = {
  eyebrow: 'The industry in numbers',
  h2: 'Gold jewellery manufacturing in India and Coimbatore: the facts',
  p: ['Coimbatore’s handmade jewellery travels to showrooms across India, and the state is building a ₹126 crore gold jewellery industrial park at Kurichi SIDCO', { r: 5 }, '. Yet only 15–20% of India’s jewellery units are organised, large-scale operations', { r: 6 }, '.'],
  items: [
    ['~40,000', ['micro gold jewellery units in Coimbatore, each with at least four workers', { r: 3 }]],
    ['~100 t', ['of gold jewellery made in Coimbatore every year and sent across India', { r: 4 }]],
    ['₹1 lakh Cr', ['India’s gold jewellery exports in 2025–26 (US$11.36 billion)', { r: 1 }]],
    ['65 crore+', ['gold jewellery pieces hallmarked with a HUID by October 2026', { r: 8 }]],
    ['55%', ['of India’s manufactured jewellery is handmade by karigars', { r: 7 }]],
  ],
}

export const MARGIN = {
  eyebrow: 'Where margin goes',
  h2: 'Why do jewellery manufacturers lose margin they never see?',
  lead: 'Because in jewellery the raw material is the money — a fraction of a gram lost per piece, a design nobody could find, an order that sat in a WhatsApp chat.',
  bullets: [
    [{ b: 'Gold is dearer than ever: ' }, 'the average gold price in April–May 2026 was about US$4,724 an ounce, up roughly 46% in a year', { r: 2 }, '. Every gram of process loss costs more.'],
    [{ b: 'Catalogues outgrew memory: ' }, 'with tens of thousands of designs, finding the one a retailer means can take longer than making it.'],
    [{ b: 'Metal moves through many hands: ' }, 'casting, karigar job work, filing, polishing and setting — loss hides between the stages.'],
    [{ b: 'Hallmarking is mandatory: ' }, 'gold jewellery must carry a HUID in 392 districts', { r: 8 }, ', so every order also needs a clean hallmarking trail.'],
  ],
  after: null,
  chart: {
    title: ['Average gold price, April–May', { r: 2 }],
    rows: [['2025', 3242, 'US$3,242 / oz', false], ['2026', 4724, 'US$4,724 / oz', true]],
    notes: ['The same 0.1 g lost per piece now costs about 46% more than it did a year ago.'],
  },
}

export const CALC = {
  kind: 'jewellery',
  eyebrow: 'Calculator',
  h2: 'What is your gold loss costing you every month?',
  p: 'Set the gold you process each month, your process loss and today’s gold rate. See what loss costs now — and what cutting it by just 0.1 percentage point is worth.',
  p2: ['The second slider shows staff hours saved when design search drops from minutes to the 2-second target of our catalogue build', { r: 9 }, '.'],
  button: 'Get my real numbers in the audit',
}

export const DAY = {
  eyebrow: 'A day at the unit',
  h2: 'What changes for the order desk and production team with AI?',
  p: 'Your karigars’ craft doesn’t change. What changes is how fast your team finds designs, books orders and spots missing gold. A composite day — illustrative, not one client.',
  before: {
    h3: 'Before: PDFs, notebooks and phone calls',
    rows: [
      ['9:00', 'A retailer sends a blurry WhatsApp photo: “same as last Diwali, but lighter.” The sales team starts scrolling through PDF catalogues.'],
      ['11:30', 'Forty minutes later, two designs that might match. Nobody is sure which the retailer meant.'],
      ['15:00', 'The production manager reconciles yesterday’s gold issued to karigars in a notebook. The numbers are 6 g apart.'],
      ['18:00', 'A retailer calls: where is order 815? It is still with a karigar. First anyone at the desk hears of it.'],
    ],
  },
  after: {
    h3: 'After: one catalogue, every gram tracked',
    rows: [
      ['9:00', 'The photo goes into the AI catalogue. Four close matches from 64,000 designs come back with weights, in seconds.'],
      ['9:05', 'The retailer picks one on WhatsApp; the order is created with design code, purity and weight.'],
      ['15:00', 'Gold issued and returned is matched by karigar and stage automatically; the 6 g gap is flagged to one job card.'],
      ['18:00', 'Order 815 was flagged at risk two days ago; the retailer already has a revised date.'],
    ],
  },
  close: [{ b: 'AI doesn’t make jewellery — your karigars do. It makes sure their work is found, ordered, tracked and paid for.' }],
}

export const MAP = {
  eyebrow: 'Process map',
  h2: 'Where does AI fit in jewellery manufacturing, from design to dispatch?',
  p: 'Tap a stage to see the problem, the data you already have and what AI does with it.',
  labels: ['The problem', 'Data you already have', 'What AI does', 'Metric that moves'],
  active: 1,
  stages: [
    { tab: '01 · Design & CAD', cols: ['Thousands of designs sit in CAD files and folders with a code but little searchable detail.', 'Design photos, CAD files, design codes with weight and purity', 'AI tags each design by type, weight, purity and style so it can be searched.', 'Designs tagged and searchable'] },
    { tab: '02 · Catalogue & enquiries', cols: ['Retailers send photos and vague requests; staff scroll through PDFs to find a match.', 'PDF catalogues, WhatsApp photos, design codes', 'Finds the closest designs from words or a photo in seconds, with weight and purity.', 'Time to find a design'] },
    { tab: '03 · Order booking', cols: ['Retailer orders arrive as WhatsApp chats and photos and are retyped into an order book.', 'Retailer WhatsApp chats and photos, emails, order books', 'Reads the messages and photos, matches them to design codes and creates the order with purity and weight.', 'Time to book an order'] },
    { tab: '04 · Metal issue & job work', cols: ['Gold issued to karigars is reconciled in notebooks, and gaps surface late.', 'Gold issue and receipt registers, karigar job cards', 'Matches gold issued and returned by karigar and stage, and flags the gap to one job card.', 'Gold unaccounted for'] },
    { tab: '05 · Casting & finishing', cols: ['Loss hides between casting, filing and polishing and shows only in the month-end total.', 'Melting and refining records, job cards by stage', 'Shows process loss stage by stage and flags unusual gaps.', 'Process loss by stage'] },
    { tab: '06 · Hallmarking & QC', cols: ['Hallmarking status sits in separate records, so an order can wait on a HUID nobody is tracking.', 'Hallmarking submissions, HUID records, AHC reports', 'Keeps each order’s hallmarking status and HUID linked to the order, so nothing is dispatched without its hallmark.', 'Orders waiting on hallmarking'] },
    { tab: '07 · Dispatch & retailer updates', cols: ['Retailers call to ask where an order is, and the desk finds out the same way.', 'Order books, job cards, hallmarking status', 'Flags orders at risk before the retailer has to call, so a revised date goes out first.', 'On-time dispatch'] },
  ],
  note: ['Every stage maps to one of our ', ['AI Advantage Systems', '/solutions/'], ' — the four below matter most for jewellery.'],
}

export const SOLUTIONS = {
  eyebrow: 'Solutions',
  h2: 'AI solutions for jewellery manufacturers: catalogue, orders, delivery and gold',
  p: 'Four places where jewellery margin is won or lost. Most manufacturers start with the catalogue — it touches every order.',
  items: [
    { sample: 'ipJCatalogue', kicker: 'Revenue AI', h3: 'AI jewellery catalogue and design search', p: 'Turns tens of thousands of designs into a searchable catalogue: type, speak or send a photo, and the closest designs come back with weight and purity in seconds.', chips: ['Design search', 'Photo search', 'Digital catalogue'], link: ['Explore Revenue AI for jewellery →', '/solutions/revenue-ai/'] },
    { sample: 'ipJOrders', kicker: 'Revenue AI', h3: 'Retailer order intelligence from WhatsApp and email', p: 'Reads retailer messages and photos, matches them to design codes, creates orders and reminds you when a regular retailer is due to reorder.', chips: ['Order capture', 'Retailer reorders', 'WhatsApp orders'], link: ['Explore Revenue AI for jewellery →', '/solutions/revenue-ai/'] },
    { sample: 'ipJDelivery', kicker: 'Delivery AI', h3: 'Order tracking across karigars, casting and hallmarking', p: 'Follows every order through casting, karigar job work, polishing and hallmarking, and flags orders at risk before the retailer has to call.', chips: ['Karigar job work', 'Hallmarking status', 'On-time dispatch'], link: ['Explore Delivery AI for jewellery →', '/solutions/delivery-ai/'] },
    { sample: 'ipJMetal', kicker: 'Procurement AI', h3: 'Gold loss control and metal accounting', p: 'Matches gold issued and returned at every stage and karigar, shows where loss is highest and tracks gold inventory against orders.', chips: ['Gold loss', 'Metal accounting', 'Gold inventory'], link: ['Explore Procurement AI for jewellery →', '/solutions/procurement-ai/'] },
  ],
  note: ['The catalogue is built as a ', ['manufacturing knowledge base', '/blog/manufacturing-knowledge-base-ai-india/'], '; retailer follow-ups can run through ', ['Zoho CRM AI', '/services/zoho-crm-ai/'], ' and ', ['WhatsApp marketing automation', '/services/marketing-automation/'], '.'],
}

export const CASE = {
  eyebrow: 'Case study · In progress',
  h2: 'Redesigning information flow at a gold jewellery manufacturer',
  p: [{ b: 'A gold jewellery manufacturer with 64,000 active designs sold from PDF printouts and WhatsApp photos.' }, { r: 9 }, ' We are building an AI catalogue and order intelligence system with them.'],
  bullets: [
    [{ b: 'AI catalogue: ' }, 'all 64,000 designs searchable by words, weight or photo.'],
    [{ b: 'Target: ' }, 'any design found in 2 seconds.'],
    [{ b: 'Order intelligence: ' }, 'retailer messages turned into orders with design codes.'],
  ],
  honest: 'This engagement is still running. We will publish measured results when they are in — not before.',
  primary: ['Follow the case study', '/case-studies/jewellery-manufacturer-ai-catalogue-order-intelligence/'],
  stats: [['64,000', 'active designs'], ['2 s', 'target search time'], ['PDF + WhatsApp → one searchable catalogue', 'the shift we are making with the team']],
}

export const FIT = {
  eyebrow: 'No new machines',
  h2: 'Works with the catalogues, registers and WhatsApp you already use',
  p: 'No new casting machines, no new ERP. AI reads what your design team, order desk and metal register already hold — read access is enough to start.',
  items: [
    ['Catalogue', 'Design photos · CAD files · PDF catalogues · design codes with weight and purity'],
    ['Orders', 'Retailer WhatsApp chats and photos · emails · order books'],
    ['Metal', 'Gold issue and receipt registers · karigar job cards · melting and refining records'],
    ['Compliance', 'Hallmarking submissions and HUID records · AHC reports'],
    ['Business systems', 'Jewellery ERP or Tally · Excel · Zoho CRM'],
  ],
}

export const MYTHS = {
  eyebrow: 'Myths vs reality',
  h2: 'AI in jewellery manufacturing: four myths that keep catalogues on paper',
  p: 'What owners tell us on the first visit — and what we see once the catalogue and registers are on the table.',
  items: [
    ['“AI will copy our designs.”', 'Your catalogue stays private to your business. The AI searches your designs for your team and your retailers — nothing is shared or published.'],
    ['“Karigars won’t accept tracking.”', 'Job cards and gold issue registers already exist. AI matches what is already written, so karigars are paid and credited faster, not watched more.'],
    ['“Our catalogue is too messy.”', 'Every catalogue is. Tagging tens of thousands of designs by type, weight and style is exactly the work AI speeds up.'],
    ['“Only big chains can afford this.”', 'The first step is a free half-day audit. The build is sized to one P&L line, with a payback you agree up front.'],
  ],
}

export const QUIZ = {
  eyebrow: '60-second check',
  h2: 'Is your jewellery business ready for AI?',
  p: 'Answer five questions. Your score updates as you go.',
  button: 'Book the free jewellery audit',
  questions: [
    'Our designs have codes, photos and weights in one place.',
    'We can find any design in under a minute.',
    'Gold issued and returned is reconciled by karigar every day.',
    'We know our process loss for each stage, not only in total.',
    'One person in management will own an AI project.',
  ],
  deeper: ['Go deeper: ', ['AI readiness: 5 questions', '/blog/ai-readiness-for-manufacturing-companies-5-questions/'], ' · ', ['building a manufacturing knowledge base', '/blog/manufacturing-knowledge-base-ai-india/']],
}

export const GLOSSARY = {
  eyebrow: 'Glossary',
  h2: 'Jewellery manufacturing terms, explained in one line each',
  p: 'The words AI works with in a jewellery business — for owners and finance heads, not only designers.',
  terms: [
    ['Karat and fineness', 'Gold purity. 22K916 means 22 karat, 91.6% pure gold; 18K750 means 75% pure.'],
    ['Hallmark', 'The BIS mark certifying a piece’s purity, applied at a BIS-recognised assaying and hallmarking centre.'],
    ['HUID', 'Hallmark Unique Identification: a 6-digit code on each hallmarked piece, checkable on the BIS CARE app.'],
    ['AHC', 'Assaying and Hallmarking Centre — the BIS-recognised lab that tests and marks jewellery.'],
    ['Karigar', 'A skilled jewellery artisan, often working on job work for a manufacturer.'],
    ['Job work', 'Gold issued to a karigar to make pieces, returned as finished jewellery plus scrap.'],
    ['Process loss (wastage)', 'Gold lost during casting, filing and polishing, as a share of gold issued.'],
    ['Gross and net weight', 'Gross is the full piece; net is gold only, after removing stones and other materials.'],
    ['Making charges', 'The labour and overhead charged on top of the gold value of a piece.'],
    ['Casting', 'Making pieces by pouring molten gold into moulds, usually from wax models made from CAD designs.'],
  ],
}

export const START = {
  eyebrow: 'How we start',
  h2: 'How does an AI project start at a jewellery manufacturer?',
  p: ['Three steps, and you see the result of each before deciding on the next. Results typically show in the P&L within six months. ', ['Our full engagement model →', '/engagement-model/']],
  steps: [
    ['Step 1 · Half a day', 'Free jewellery audit', 'We look at your catalogue, order desk and metal flow with your team and rank 3–5 AI use cases by P&L impact.'],
    ['Step 2 · 1 month', 'Deep dive', 'Designs, orders, karigar and hallmarking data studied; baseline agreed.'],
    ['Step 3 · Retainer', 'Build & measure', 'The first system goes live — usually the catalogue — and is tracked monthly against the baseline.'],
  ],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI for jewellery manufacturers: common questions',
  items: [
    { q: 'How is AI used in jewellery manufacturing?', a: ['AI in jewellery manufacturing makes large design catalogues searchable in seconds, turns retailer WhatsApp messages into orders, tracks orders through karigars and hallmarking, and matches gold issued and returned to show where loss happens.'] },
    { q: 'Can AI search our jewellery catalogue by photo?', a: ['Yes. A retailer’s photo or a few words such as “22k temple necklace under 40 g” returns the closest designs from your catalogue with weight and purity.'] },
    { q: 'How does AI help reduce gold loss?', a: ['By matching gold issued and returned at every stage and karigar, AI shows where process loss is highest and flags unusual gaps, so you can act on one job card instead of a month-end total.'] },
    { q: 'Does AI help with BIS hallmarking and HUID?', a: ['AI keeps each order’s hallmarking status and HUID records linked to the order, so nothing is dispatched without its hallmark and retailers can be told exactly where a piece stands.'] },
    { q: 'Will our designs stay private?', a: ['Yes. Your catalogue is used only for your business and the retailers you choose. It is not shared or published.'] },
    { q: 'Do we need new software or machines?', a: ['No. AI reads your existing design photos, CAD files, registers, WhatsApp chats and ERP or Tally data. Read access is enough to start.'] },
    { q: 'Do you work with jewellery manufacturers in Coimbatore?', a: ['Yes. StratAI is based in Saravanampatti, Coimbatore, and works on site with jewellery manufacturers there and across India. ', ['About StratAI', '/about-us/'], '.'] },
    { q: 'How long before we see results?', a: ['The audit takes half a day and the deep dive one month. Results typically show in the P&L within six months of the build starting.'] },
    { q: 'What does it cost?', a: ['The half-day audit is free. The deep dive and build are quoted after the audit, sized to the P&L line you choose to fix first.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day · at your unit',
  h2: 'Find where your gold and orders slip — free, in half a day',
  p: 'We look at your catalogue, order desk and metal flow and leave you with 3–5 AI use cases ranked by rupees. No fee, no commitment.',
  checks: ['On site in Coimbatore and across India', 'Your designs stay confidential', 'We reply within 1 working day'],
  whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20jewellery%20AI%20audit.',
  form: {
    label: 'Catalogue size',
    options: ['Under 1,000 designs', '1,000–10,000 designs', '10,000–50,000 designs', '50,000+ designs'],
    companyLabel: 'Company',
    select2Label: 'What hurts most right now?',
    select2Options: ['Finding designs', 'Retailer orders', 'Gold loss', 'Late dispatch', 'Hallmarking'],
    button: 'Book my free jewellery audit',
  },
}

export const GUIDES = {
  h2: 'Guides on AI for jewellery and catalogue-led manufacturing',
  items: [
    { tag: 'Knowledge', slug: 'manufacturing-knowledge-base-ai-india', t: 'Building a manufacturing knowledge base with AI' },
    { tag: 'Revenue', slug: 'ai-use-cases-for-manufacturing-companies-revenue-side', t: 'AI use cases on the revenue side' },
    { tag: 'Zoho', slug: 'zoho-crm-ai-india', t: 'Zoho CRM with AI in India' },
    { tag: 'Visibility', slug: 'production-black-box-manufacturing-visibility', t: 'Ending the production black box' },
    { tag: 'Measure', slug: 'how-to-measure-ai-success-manufacturing', t: 'How to measure AI success' },
    { tag: 'Pillar', slug: 'ai-for-manufacturing-companies-complete-guide', t: 'AI for manufacturing companies: the complete guide' },
  ],
}

export const OTHERS = {
  h2: 'Other industries we serve',
  p: 'Selling direct to customers online too? See how we work with D2C brands.',
  links: [['D2C & FMCG', '/industries/d2c-fmcg-manufacturing/'], ['Garment manufacturing', '/industries/garment-manufacturing/'], ['Textile spinning', '/industries/textile-spinning/'], ['Medical devices', '/industries/medical-devices/']],
  all: ['All industries', '/industries/'],
}

export const SOURCES = [
  ['GJEPC — India’s gem & jewellery exports FY 2025–26', 'https://gjepc.org/solitaire/?p=35913'],
  ['GJEPC — Exports April–May 2026 and gold price', 'https://gjepc.org/solitaire/?p=36869'],
  ['Indian Jeweller — Coimbatore jewellery units (Aug 2026)', 'https://www.indianjeweller.in/Indian-Jewellery-News/16441/index.html'],
  ['DT Next — Coimbatore gold jewellery output', 'https://www.dtnext.in/news/tamilnadu/coimbatore-gold-smithies-hit-hard-by-sharp-hike-in-prices'],
  ['Business Standard — Gold jewellery industrial park for Coimbatore', 'https://business-standard.com/india-news/tn-cm-stalin-announces-gold-jewellery-industrial-park-for-coimbatore-124110601884_1.html'],
  ['World Gold Council — Jewellery market structure, India', 'https://www.gold.org/goldhub/research/jewellery-market-structure-india-gold-market-series'],
  ['World Gold Council — India’s gold jewellery market structure', 'https://www.gold.org/goldhub/research/indias-gold-jewellery-market-structure'],
  ['Drishti IAS — BIS hallmarking update (Oct 2026)', 'https://www.drishtiias.com/daily-updates/daily-news-analysis/bis-hallmarking-strengthening-consumer-trust-and-transparency'],
  ['StratAI — Jewellery catalogue & order intelligence case study', '/case-studies/jewellery-manufacturer-ai-catalogue-order-intelligence/'],
]
