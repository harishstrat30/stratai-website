// Copy for /industries/medical-devices/, taken from "Industry — stratai.io industries medical-devices.pdf" (9 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data, positioning guardrail), not page content: see
// app/industries/medical-devices/page.js. Text pieces: a string, [label, href] for a link, { s: [label, href] } for a "(Source: label)" link
// straight to the source page (this PDF names its sources in place and has no Sources list), { b: 'text' } for bold.
// Written here, not in the PDF: the problem / data / AI / metric panels of the six process stages the PDF does not show open (it shows
// "01 · Sourcing: make or import" only), the panels of the CDSCO classes the PDF does not show open (it shows one panel), the options of the
// "What do you make or sell?" field, the middle readiness messages, and the source links (the PDF names each source but gives no address).

// Source pages checked on 14 Dec 2026; all of them state the figure the page quotes (the Business Today piece carries both the trade gap and
// the market size, and the 5% incentive).
const BT = 'https://www.businesstoday.in/magazine/deep-dive/story/why-indias-medical-devices-manufacturing-has-seen-limited-success-549744-2026-08-18'
const SRC = {
  parliamentary: ['Parliamentary committee, via Business Today', BT],
  businessToday: ['Business Today, Aug 2026', BT],
  mdr: ['MDR 2017, via Khurana & Khurana', 'https://www.khuranaandkhurana.com/cdsco-registration-for-medical-devices-in-india'],
  ey: ['EY, India MedTech report', 'https://www.ey.com/en_in/insights/health/india-s-medtech-transformation-paving-the-path-to-global-leadership'],
  ibef: ['IBEF, Aug 2026', 'https://www.ibef.org/industry/medical-devices/showcase'],
  imarc: ['IMARC Group, 2026', 'https://www.imarcgroup.com/india-home-healthcare-monitoring-devices-market'],
  pharmaPost: ['Indian Pharma Post, Oct 2026', 'https://www.indianpharmapost.com/healthcare/apollo-homecares-equipment-business-surges-as-more-indians-opt-for-medical-care-at-home-22173'],
  gtn: ['Guidance Tamil Nadu', 'https://www.investingintamilnadu.com/sectors/life-sciences'],
  ssRana: ['S.S. Rana & Co., 2023', 'https://ssrana.in/articles/class-c-and-d-non-notified-medical-devices-to-require-licensing-under-medical-devices-rules-2017-from-october-1-2023/'],
  caseStudy: ['StratAI case study', '/case-studies/domain-first-principle-ai-transformation/'],
}

export const KEY = 'meddev'
export const PATH = '/industries/medical-devices/'
export const NAME = 'Medical devices'
export const SOURCE = 'industries-medical-devices'
export const PAGE_LABEL = 'Medical devices industry page'

export const META = {
  title: 'AI for Medical Device Manufacturers in India | StratAI',
  description: 'AI for medical device makers selling on Amazon, Flipkart and to pharmacies: import and stock planning, complaint and returns AI, CDSCO-ready records.',
  updated: '9 December 2026',
  updatedISO: '2026-12-09',
  serviceType: 'AI for medical device manufacturers',
  audience: 'Medical device manufacturers',
}

export const HERO = {
  eyebrow: 'Industry · Medical devices',
  h1: ['Plan every channel from one engine. ', 'Hear every complaint.'],
  sub: 'AI for medical device manufacturers in India — for consumer and home-care devices you make or import, and sell on Amazon, Flipkart, Meesho and through pharmacies.',
  lead: [
    { b: 'India imported $8.8 billion of medical devices in FY25 and exported $4 billion' },
    ' ',
    { s: SRC.parliamentary },
    '. Most device makers live in that gap — importing some products, making others, selling on several marketplaces. StratAI builds AI that plans stock and imports across every channel, and turns reviews, returns and complaints into fixes.',
  ],
  stats: [
    ['7–8', 'marketplace data sources in one planning engine'],
    ['3', 'AI systems built or in design for one device maker'],
    ['0', 'scope changes so far'],
  ],
  buttons: [['Calculate your stock-out and returns cost', '#calc'], ['Check your CDSCO class', '#cdsco']],
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Co-Founder',
  reviewerAfter: ', StratAI (MBA, IIM Bangalore; BE Mechanical, PSG Tech), who leads our medical devices engagement',
  form: {
    eyebrow: 'Free · half a day · no commitment',
    heading: 'Get a free half-day medical devices AI audit',
    sub: 'We look at your channels, imports, stock, returns and complaints and rank 3–5 AI use cases by P&L impact.',
    companyLabel: 'Company',
    companyPlaceholder: 'Company or brand',
    button: 'Book my audit',
    whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20medical%20devices%20AI%20audit.',
  },
}

export const NUMBERS = {
  eyebrow: 'The market in numbers',
  h2: 'Medical devices in India: the facts',
  p: ['Demand is moving into homes, the government is pushing local manufacturing with a 5% incentive on incremental sales of eligible devices ', { s: SRC.businessToday }, ', and since 1 October 2023 every class of medical device needs a licence or registration to be made, imported or sold ', { s: SRC.mdr }, '.'],
  items: [
    ['$18.3 bn', ['India’s medical devices market in 2026, up from $16.97 bn in 2025'], SRC.businessToday],
    ['80–85%', ['of medical devices used in India are sourced from abroad'], SRC.ey],
    ['$3.69 bn', ['medical device exports in April 2025 – February 2026'], SRC.ibef],
    ['$895.5 M', ['home healthcare monitoring devices market in 2025, forecast to grow 15.24% a year to 2034'], SRC.imarc],
    ['~140%', ['growth in Apollo Homecare’s equipment sales in FY26 as more Indians choose care at home'], SRC.pharmaPost],
  ],
  note: ['Close to home: Tamil Nadu has 400+ companies in pharmaceuticals, MedTech, biotech and medical electronics, and Coimbatore is one of its four life-sciences clusters ', { s: SRC.gtn }, '. Market-size estimates differ between research firms; we quote the source for each.'],
}

export const MARGIN = {
  eyebrow: 'Where margin goes',
  h2: 'Why is planning so hard for consumer medical device makers?',
  lead: 'Because one product line has two supply chains, five sales channels and a regulator — and each keeps its own spreadsheet.',
  bullets: [
    [{ b: 'Make or import: ' }, 'some devices come by container with long lead times, others from your own line. Order too late and you’re out of stock on your best listing; too early and cash sits in a warehouse.'],
    [{ b: 'Every marketplace reports differently: ' }, 'Amazon, Flipkart, Meesho and your own site each show sales, ads, returns and reviews in their own format. Our medical devices client had 7–8 such sources ', { s: SRC.caseStudy }, '.'],
    [{ b: 'Reviews are quality data: ' }, 'a one-star review about a leaking cuff is a complaint. If nobody links it to a batch, the next batch ships with the same fault.'],
    [{ b: 'Records the regulator expects: ' }, 'device class, licence, labels, test reports and batch records must stay in step with every new model and supplier.'],
  ],
  after: null,
  chart: {
    title: ['India’s medical device trade, FY25'],
    source: SRC.parliamentary,
    rows: [['Imports', 8.8, '$8.8 bn', true], ['Exports', 4.0, '$4.0 bn', false]],
    notes: [
      ['For every $1 of devices India exports, it imports about ', { b: '$2.2' }, '. Each import-or-make decision is a landed-cost and lead-time question AI can answer daily.'],
    ],
  },
}

export const CALC = {
  kind: 'meddev',
  eyebrow: 'Calculator',
  h2: 'What do stock-outs and returns cost your device business?',
  p: 'Set your monthly orders, average order value, how often your top SKUs are out of stock, your return rate and what each return costs. See the monthly leak — and the saving if AI halves stock-out days and cuts returns by one point.',
  p2: ['Lost sales assume orders on out-of-stock days don’t come back — a ceiling, not a forecast. Cost per return should include shipping both ways, inspection and stock you can’t resell.'],
  button: 'Get my real numbers in the audit',
}

export const DAY = {
  eyebrow: 'A day at a device maker',
  h2: 'What changes for a medical device team when AI is switched on?',
  p: 'The people who decide what to import, what to make and what to fix finally look at the same numbers. A composite day — illustrative, not one client.',
  before: {
    h3: 'Before: eight reports and a gut feel',
    rows: [
      ['9:00', 'The planner downloads reports from Amazon, Flipkart, Meesho and the website and spends the morning joining them in Excel.'],
      ['11:30', 'An import order for nebulisers is sized on last quarter’s sales. The container will land after the monsoon peak.'],
      ['15:00', 'Three one-star reviews mention a leaking BP cuff. Nobody notices they all came from one batch.'],
      ['18:00', 'A new model needs its test report and label updated for the licence file. The latest version is in someone’s email.'],
    ],
  },
  after: {
    h3: 'After: one engine, the right call each morning',
    rows: [
      ['9:00', 'One planning engine shows stock cover by SKU and channel, weighted by ACOS, returns, reviews and competitor price.'],
      ['11:30', 'The import order is sized on the forecast, with landed cost and lead time — and a make-in-India comparison beside it.'],
      ['15:00', 'AI has grouped the reviews, returns and complaints by defect and batch. A CAPA draft is waiting for the quality head.'],
      ['18:00', 'The records tracker shows which documents each device, label and supplier change needs — and who owns them.'],
    ],
  },
  close: [{ b: 'Your quality head still signs off every CAPA.' }, ' AI does the sorting, so the decision takes minutes instead of a week.'],
}

export const MAP = {
  eyebrow: 'Process map',
  h2: 'Where does AI fit in a medical device business, from sourcing to complaint?',
  p: 'Tap a stage to see the problem, the data you already have and what AI does with it.',
  labels: ['The problem', 'Data you already have', 'What AI does', 'Metric that moves'],
  active: 0,
  stages: [
    { tab: '01 · Sourcing: make or import', cols: ['Import orders are sized on last quarter’s sales; lead times are long and cash gets stuck.', 'Import POs, supplier quotes, freight and duty, own production cost', 'Compares landed cost and lead time for importing vs making, and sizes each order on the forecast.', 'Landed cost, cash in stock'] },
    { tab: '02 · Licensing & records', cols: ['Device class, licence, labels and test reports sit in email and folders, and fall behind with every new model or supplier.', 'Device list by class, licence and registration details, label versions, supplier certificates', 'Keeps a records tracker that shows which documents each device, label and supplier change needs, and who owns them.', 'Records up to date'] },
    { tab: '03 · Production & QC', cols: ['Batch and test records live in one place and complaints in another, so a fault can’t be traced to its batch.', 'Batch and lot records, test reports, inspection results', 'Links batch and lot records to returns and complaints, so a fault is traced to the batch and components behind it.', 'Complaints traced to a batch'] },
    { tab: '04 · Stock & warehouses', cols: ['You’re out of stock on the best listing while weeks of cover sit on another.', 'Stock by warehouse, sales by SKU and channel, import POs', 'Sets stock targets by SKU and channel from the forecast and shows cover for every SKU each morning.', 'Stock-out days, stock cover'] },
    { tab: '05 · Listings, ads & pricing', cols: ['Ad spend runs ahead of margin while competitor prices and ratings move unnoticed.', 'Amazon, Flipkart and Meesho ad, price, Buy Box and rating reports', 'Watches ACOS, competitor prices, Buy Box share and ratings by SKU, pauses wasted ad spend and flags listings that need a fix.', 'ACOS, Buy Box share'] },
    { tab: '06 · Orders & delivery', cols: ['Marketplace, pharmacy and distributor orders sit in separate reports, so late deliveries surface when the customer complains.', 'Marketplace order reports, distributor and pharmacy orders, courier data', 'Joins orders across channels and flags the late or at-risk ones before the customer has to ask.', 'On-time delivery'] },
    { tab: '07 · Reviews, returns & complaints', cols: ['A one-star review about a leaking cuff is a complaint, but nobody links it to a batch.', 'Reviews, return reasons, service calls, complaint logs', 'Groups reviews, returns and complaints by defect, model and batch, and drafts a CAPA for the quality head to approve.', 'Complaints per batch, time to CAPA'] },
  ],
  note: ['Every stage maps to one of our ', ['AI Advantage Systems', '/solutions/'], ' — the four below matter most for device makers.'],
}

export const SOLUTIONS = {
  eyebrow: 'Solutions',
  h2: 'AI solutions for medical device companies: planning, imports, quality and marketplaces',
  p: 'Four places where a device maker’s margin is won or lost. Most start with the planning engine — every other system uses its data.',
  items: [
    { sample: 'ipMPlanning', kicker: 'Procurement AI', h3: 'Demand forecasting and stock planning across every marketplace', p: 'Joins sales, ads, returns, reviews and stock from Amazon, Flipkart, Meesho, your website and distributors into one planning engine, weighted by your own business rules, and sets stock targets by SKU and channel.', chips: ['Demand forecasting', 'Stock targets', 'Marketplace data'], link: ['Explore Procurement AI for medical devices →', '/solutions/procurement-ai/'] },
    { sample: 'ipMImport', kicker: 'Procurement AI', h3: 'Import planning and make-or-import decisions', p: 'Sizes each import order on the forecast and lead time, compares landed cost with making in India, and tracks supplier delivery and quality — so cash isn’t stuck in the wrong stock.', chips: ['Import planning', 'Landed cost', 'Supplier analysis'], link: ['Explore Procurement AI for medical devices →', '/solutions/procurement-ai/'] },
    { sample: 'ipMQuality', kicker: 'Quality AI', h3: 'Complaint handling, returns analysis and CAPA', p: 'Reads reviews, return reasons, service calls and complaint logs, groups them by defect, model and batch, and drafts CAPA records for your quality team to approve — your post-market signal, every day.', chips: ['Complaint handling', 'CAPA', 'Batch traceability'], link: ['Explore Quality AI for medical devices →', '/solutions/quality-ai/'] },
    { sample: 'ipMRevenue', kicker: 'Revenue AI', h3: 'Marketplace ads, pricing and listings', p: 'Watches ACOS, competitor prices, Buy Box share and ratings by SKU, pauses wasted ad spend and flags listings that need a fix — so growth doesn’t outrun margin.', chips: ['ACOS', 'Pricing', 'Reviews'], link: ['Explore Revenue AI for medical devices →', '/solutions/revenue-ai/'] },
  ],
  note: ['Late deliveries to pharmacies, hospitals or distributors? ', ['Delivery AI', '/solutions/delivery-ai/'], '. Selling heavily on Amazon and Flipkart? ', ['E-commerce AI', '/services/ecommerce-ai/'], '. Managing distributor orders? ', ['Zoho CRM AI', '/services/zoho-crm-ai/'], '.'],
}

// The CDSCO class tabs. Examples are from the S.S. Rana & Co. article named on the page; the licence forms are those of the Medical Devices Rules, 2017.
export const REG = {
  eyebrow: 'Regulation, simply',
  h2: 'Which CDSCO risk class is your medical device — and what does it need?',
  p: ['The Medical Devices Rules, 2017 sort every device into Class A, B, C or D by risk ', { s: SRC.mdr }, '. The class decides which licence form applies. Examples are from S.S. Rana & Co.'],
  source: SRC.ssRana,
  fits: [{ b: 'Where AI fits: ' }, 'AI doesn’t file your licence. It keeps the records behind it — device list, labels, test reports, batch records, complaints and CAPA — joined and current, so audits and new launches don’t start with a hunt through email.'],
  disclaimer: ['A plain-English summary, not regulatory advice. Check the current rules on ', ['cdsco.gov.in', 'https://cdsco.gov.in/'], ' or with your regulatory consultant.'],
  labels: ['Licence path', 'Where AI helps'],
  active: 1, // the PDF shows Class B open
  // Risk wording and examples are from the S.S. Rana & Co. article (Oct 2023): A low risk (alcohol swabs), B low moderate risk (thermometers), C moderate
  // high risk (implants), D high risk (heart valves); "some implants" because some implants are Class D. Forms checked against the Rules, rules 20, 21, 25:
  // Class A and B are licensed by the State Licensing Authority, Class C and D by the Central Licensing Authority; non-sterile, non-measuring Class A
  // devices are registered instead of licensed. The forms are the manufacturing licence.
  classes: [
    { tab: 'Class A', risk: 'Low risk', eg: 'e.g. alcohol swabs', path: 'To manufacture: apply in Form MD-3; the licence is granted in Form MD-5. Non-sterile, non-measuring Class A devices are registered instead of licensed.', ai: 'Keeps each model’s labels, test reports and supplier certificates in one place, so a change or a complaint is traced to the right file.' },
    { tab: 'Class B', risk: 'Low to moderate risk', eg: 'e.g. thermometers', path: 'To manufacture: apply in Form MD-3; the licence is granted in Form MD-5.', ai: 'Links each model to its test reports, label version and complaints, so changes and complaints are traced to the right file.' },
    { tab: 'Class C', risk: 'Moderate to high risk', eg: 'e.g. some implants', path: 'To manufacture: apply in Form MD-7; the licence is granted in Form MD-9.', ai: 'Keeps each model’s test reports, labels, batch records and supplier certificates joined and current, so an audit starts from one file.' },
    { tab: 'Class D', risk: 'High risk', eg: 'e.g. heart valves', path: 'To manufacture: apply in Form MD-7; the licence is granted in Form MD-9.', ai: 'Traces every complaint and CAPA to its batch and component lot, so each corrective action is documented and easy to find.' },
  ],
}

export const CASE = {
  eyebrow: 'Case study · Consumer medical devices · In progress',
  h2: 'How a post-funding medical device maker joined 7–8 marketplace sources into one planning engine',
  p: [{ b: 'A consumer medical devices company that makes and imports its products, sold on Amazon, Flipkart and Meesho, asked for a procurement planning system.' }, ' ', { s: SRC.caseStudy }, ' We started with its procurement logic — and found the bigger lever was how the team was managed.'],
  ordered: true,
  bullets: [
    [{ b: 'Weeks 1–3: ' }, 'mapped every variable in the procurement logic — ACOS, return rates, reviews, stock and competitor prices.'],
    [{ b: 'Weeks 4–6: ' }, 'observed the management structure; it suited the survival phase, not post-funding scale.'],
    [{ b: 'Month 4 onward: ' }, 'Procurement AI live; OKRs being set; AI task management in design.'],
  ],
  primary: ['Read the case study', '/case-studies/domain-first-principle-ai-transformation/'],
  stats: [['7–8', 'marketplace sources in one engine'], ['3', 'systems built or in design'], ['0', 'scope changes']],
  quote: {
    text: 'They started with our procurement logic — understood every variable, every marketplace input.',
    by: 'Founding team',
    role: 'consumer medical devices company · Month 4',
  },
  rnote: ['“We are only in month four. There is no outcome metric yet.” — ', { b: 'Palaniappan SN' }, ', Co-Founder, StratAI. We’ll publish the numbers when there are numbers.'],
}

export const FIT = {
  eyebrow: 'No new stack',
  h2: 'Works with the marketplaces, records and systems you already use',
  p: 'No new ERP, no re-platforming. AI connects the reports and records your team already keeps — read access is enough to start.',
  items: [
    ['Marketplaces', 'Amazon, Flipkart and Meesho sales, ads, returns and review reports · your website and app orders'],
    ['Supply', 'Import POs and supplier quotes · landed cost · bill of materials · stock by warehouse'],
    ['Quality', 'Return reasons · complaint and service logs · batch and lot records · test reports · CAPA register'],
    ['Regulatory records', 'Device list by class · licence and registration details · label versions · supplier certificates'],
    ['Business systems', 'Tally or ERP · Zoho CRM · Excel and Google Sheets'],
  ],
  note: 'Platform names are examples of data sources; StratAI is not affiliated with them.',
}

export const MYTHS = {
  eyebrow: 'Myths vs reality',
  h2: 'AI in medical device companies: four myths',
  p: 'What founders and quality heads tell us on the first call — and what we see once the data is on the table.',
  items: [
    ['“AI for medical devices means AI that diagnoses patients.”', 'Not here. We build AI for the business of making and selling devices — planning, imports, quality records and marketplaces. We don’t build clinical or diagnostic software.'],
    ['“A regulated company can’t use AI.”', 'AI here works on business data, not inside your device. Your team approves every CAPA and every regulatory record — AI just keeps them joined and current.'],
    ['“Reviews are the marketing team’s problem.”', 'A one-star review about a fault is a complaint. Joined with returns and batch data, it’s the earliest quality signal you have.'],
    ['“We need clean data and an ERP first.”', 'Our medical devices client started with marketplace exports and spreadsheets. Joining them is the first thing we build.'],
  ],
}

export const QUIZ = {
  eyebrow: '60-second check',
  h2: 'Is your medical device company ready for AI?',
  p: 'Answer five questions. Your score updates as you go.',
  button: 'Book the free medical devices audit',
  questions: [
    'We can see sales and stock for every marketplace in one place.',
    'We know the landed cost of each imported device.',
    'Returns and complaints are logged with the batch number.',
    'We know which risk class each of our devices falls in.',
    'One person in management will own an AI project.',
  ],
  deeper: ['Go deeper: ', ['AI readiness: 5 questions', '/blog/ai-readiness-for-manufacturing-companies-5-questions/'], ' · ', ['How we work', '/engagement-model/']],
}

export const GLOSSARY = {
  eyebrow: 'Glossary',
  h2: 'Medical device terms, explained in one line each',
  p: 'The words your regulator, quality head and marketplace manager use — in one place, for owners and finance heads.',
  terms: [
    ['CDSCO', 'Central Drugs Standard Control Organisation — India’s national regulator for drugs and medical devices.'],
    ['MDR 2017', 'Medical Devices Rules, 2017 — the rules that govern how medical devices are made, imported, sold and licensed in India.'],
    ['Class A / B / C / D', 'The four risk classes under MDR 2017, from low risk (A) to high risk (D). The class sets the licence route.'],
    ['ISO 13485', 'The international standard for quality management systems in medical device companies.'],
    ['CAPA', 'Corrective and preventive action — the documented fix for a quality problem and the steps to stop it recurring.'],
    ['Post-market surveillance', 'Watching how devices perform after sale — complaints, returns, faults — and acting on what you find.'],
    ['Batch traceability', 'Being able to trace any finished device back to its batch, components and supplier lots.'],
    ['Landed cost', 'The full cost of an imported product in your warehouse: price, freight, duty, insurance and clearing.'],
    ['ACOS', 'Advertising cost of sales — marketplace ad spend divided by the sales it brought in.'],
    ['PLI scheme', 'Production-linked incentive: a government payment on incremental sales of eligible devices made in India.'],
  ],
}

export const START = {
  eyebrow: 'How we start',
  h2: 'How does an AI project start at a medical device company?',
  p: ['Three steps, and you see the result of each before deciding on the next. Results typically show in the P&L within six months. ', ['Our full engagement model →', '/engagement-model/']],
  steps: [
    ['Step 1 · Half a day', 'Free audit', 'We review your channels, imports, stock, returns and complaints with your team and rank 3–5 AI use cases by P&L impact.'],
    ['Step 2 · 1 month', 'Deep dive', 'We map your planning logic and data sources, join them, and agree the baseline.'],
    ['Step 3 · Retainer', 'Build & measure', 'The planning engine goes live first; quality and revenue systems follow, tracked monthly against the baseline.'],
  ],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI for medical device manufacturers: common questions',
  items: [
    { q: 'How is AI used by medical device manufacturers?', a: ['AI plans stock and imports across every sales channel, compares the landed cost of importing with making in India, groups reviews, returns and complaints by defect and batch, and keeps quality and regulatory records joined — so decisions are made on one set of numbers.'] },
    { q: 'Do you build AI that diagnoses patients?', a: ['No. StratAI builds AI for the business side of a medical device company — planning, procurement, quality records and sales. We don’t build clinical, diagnostic or software-as-a-medical-device products.'] },
    { q: 'How does AI plan stock across Amazon, Flipkart and Meesho?', a: ['It joins each marketplace’s sales, ads, returns, reviews and stock reports into one planning engine, applies your own rules — such as ACOS limits or return thresholds — and sets stock targets by SKU and channel.'] },
    { q: 'Can AI help with CDSCO and MDR 2017 compliance?', a: ['AI can keep the records compliance depends on — device list by class, labels, test reports, batch records, complaints and CAPA — current and searchable. It doesn’t replace your regulatory consultant or file licences for you.'] },
    { q: 'Can AI help us decide whether to import or make a device in India?', a: ['Yes. It compares landed cost, lead time and stock risk for each option, and can include incentives such as the PLI scheme for eligible devices in the comparison.'] },
    { q: 'How does AI handle complaints and returns?', a: ['It reads return reasons, reviews and service logs, groups them by defect, model and batch, and drafts CAPA records for your quality team to review and approve.'] },
    { q: 'Does it work with Tally, our ERP and Zoho CRM?', a: ['Yes. We connect Tally or your ERP, Zoho CRM and the spreadsheets your team already uses. See ', ['Zoho CRM AI', '/services/zoho-crm-ai/'], '.'] },
    { q: 'How long before we see results?', a: ['The audit takes half a day and the deep dive one month. Results typically show in the P&L within six months of the build starting.'] },
    { q: 'What does it cost?', a: ['The half-day audit is free. The deep dive and build are quoted after the audit, sized to the problem you choose to fix first.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day · no commitment',
  h2: 'Find where your stock, cash and complaints slip away — free',
  p: 'We review your channels, imports, returns and complaints and leave you with 3–5 AI use cases ranked by rupees.',
  checks: ['Remote or on site, anywhere in India', 'We reply within 1 working day'],
  whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20medical%20devices%20AI%20audit.',
  form: {
    label: 'What do you make or sell?',
    options: ['Home monitoring devices', 'Respiratory and therapy devices', 'Mobility and support products', 'Consumables and accessories', 'Other'],
    companyLabel: 'Company',
    select2Label: 'What hurts most right now?',
    select2Options: ['Stock-outs and overstock', 'Import planning', 'Returns and complaints', 'Marketplace ads and pricing', 'Quality and regulatory records'],
    button: 'Book my free AI audit',
  },
}

export const GUIDES = {
  h2: 'Guides on AI for device makers: quality, planning and data',
  items: [
    { tag: 'Quality', slug: 'ai-defect-detection-quality-control-manufacturing-india', t: 'AI Defect Detection in Manufacturing: How Mid-Market Plants Cut Rejection Rates by Closing the Feedback Loop' },
    { tag: 'Revenue', slug: 'ai-use-cases-for-manufacturing-companies-revenue-side', t: 'AI Use Cases for Manufacturing Companies — Part 2: The Revenue-Side Use Cases Most Manufacturers Have Never Considered' },
    { tag: 'Planning', slug: 'ai-in-manufacturing-production-planning-reimagined-with-ai', t: 'AI in Manufacturing: Production Planning Reimagined with AI Starts Where the Spreadsheet Ends' },
    { tag: 'ERP', slug: 'erp-ai-integration-manufacturing', t: 'ERP AI Integration for Manufacturing: Why Your ERP Is a Filing Cabinet — And How AI Turns It Into a Decision Engine' },
    { tag: 'Domain first', slug: 'ai-vendor-selection-manufacturing-domain-expertise', t: 'Your AI Vendor Knows Technology. The Question Is Whether They Know Your Business.' },
    { tag: 'Readiness', slug: 'ai-readiness-for-manufacturing-companies-5-questions', t: 'Before Your Manufacturing Company Invests in AI — Answer These 5 Questions. Most Can’t Answer Question 2.' },
  ],
}

export const OTHERS = {
  h2: 'Other industries we serve',
  p: 'Selling devices direct to consumers? Our D2C work on COD, returns and repeat orders applies to you too.',
  links: [['D2C & FMCG manufacturing', '/industries/d2c-fmcg-manufacturing/'], ['Garment manufacturing', '/industries/garment-manufacturing/'], ['Jewellery manufacturing', '/industries/jewellery-manufacturing/'], ['Textile spinning', '/industries/textile-spinning/']],
  all: ['All industries', '/industries/'],
}
