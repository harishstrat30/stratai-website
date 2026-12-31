// Copy for /industries/textile-spinning/, taken from "Industry — stratai.io industries textile-spinning.pdf" (9 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data), not page content: see
// app/industries/textile-spinning/page.js. Text pieces: a string, [label, href] for a link, { r: n } for a [n] source link, { b: 'text' } for bold.
// Left out because the PDF marks them [CONFIRM]: the ", who leads StratAI's Precot programme [CONFIRM]" after the reviewer's name, and the
// placeholder Precot quote in the case study block. Written here, not in the PDF: the problem / data / AI / metric panels of the six process
// stages the PDF does not show open (it shows "04 · Speed frame & ring frame" only), the middle readiness messages, and the options of the
// "Installed spindles" field. The PDF's two em dashes in one FAQ answer ("Coimbatore — in India's largest spinning cluster — and works") are
// commas here, because the copy style sheet allows one em dash per paragraph.
// Sources (2026-12-17, owner: "remove the sources, just interlink with the content"): the page has no separate Sources list and no [n]
// markers any more. The PDF's eight numbered sources are links inside the sentences they back (the addresses are in SRC below), the way
// the page already links "SAP and the shop floor". Source 8 (Tamil Nadu textile policy) was listed in the PDF but linked from no line; I
// read its text and it states "46% of Spinning capacity" for Tamil Nadu (section 1, and again in 7.1), so it is linked from "spinning
// capacity" in the first number and nowhere else: it gives 2,013 of 3,376 mills (not the 1,861 of Apparel Resources) and calls
// Coimbatore the hub for yarn, not India's largest cluster. The calculator figures come from SITRA's table (all mills' average
// Rs 5,140 and top 20% Rs 9,850 contribution per spindle per year, 14.0% and 21.0% of yarn sales, wages 10.0% and 7.3%): checked against the
// e-Techletter itself, 38th CPQ study, April to June 2024.

export const KEY = 'textile'
export const PATH = '/industries/textile-spinning/'
export const NAME = 'Textile spinning'
export const SOURCE = 'industries-textile-spinning'
export const PAGE_LABEL = 'Textile spinning industry page'

// Where each claim on the page comes from. A claim links to its source from inside the sentence (outside pages open in a new tab).
const SRC = {
  mills: 'https://apparelresources.com/?p=307154',                       // Apparel Resources: Tamil Nadu spinning mills (2026)
  tnGov: 'https://tntextiles.tn.gov.in/wp-content/uploads/2024/04/TT-Conference-Book.pdf',   // Government of Tamil Nadu, Dept. of Handlooms & Textiles: Technical Textiles Conference Book (2024)
  citi: 'https://www.pulse.bot/manufacturing/news/textile-body-urges-inclusion-of-spinning-segment-in-teem-to-boost-competitiveness-ab72bb19-b534-4bc2-95e7-9d32790bb3ad/',   // CITI-commissioned report, via Pulse / KNN India (2026)
  icra: 'https://www.icra.in/Rating/GetRatingMethodologyFile/382~Textiles%20(Spinning),%20Rating%20Methodology,%20Sep%202015%20(Archived).pdf',   // ICRA: Textiles (Spinning) rating methodology
  sitra: 'https://sitra.org.in/wp-content/uploads/2025/07/Etechletter-Jan2024b.pdf',   // SITRA e-Techletter: Fibre to yarn conversion cost in 2024
  cpq: 'https://www.slideshare.net/slideshow/cost-control-in-spinning-mills-datasmppt/266394057',   // Cost control in spinning mills (based on SITRA CPQ studies)
  precot: '/claude-partner/',                                            // StratAI: Precot deployment
  policy: 'https://tntextiles.tn.gov.in/wp-content/uploads/filr/12550/Tamilnadu%20new%20integrated%20textile%20policy%202019.pdf',   // Tamil Nadu New Integrated Textile Policy 2019
}

export const META = {
  title: 'AI for Textile Spinning Mills | Yarn Quality & OEE | StratAI',
  description: 'AI for spinning mills in Tamil Nadu and India: yarn quality prediction, ring frame OEE, power per kg and cotton buying. Free half-day mill audit.',
  updated: '9 December 2026',
  updatedISO: '2026-12-09',
  serviceType: 'AI for textile spinning mills',
  audience: 'Spinning mills',
}

export const HERO = {
  h1: ['Your spindles already hold the margin. ', 'AI finds it.'],
  sub: 'AI for textile spinning mills in Tamil Nadu and across India — yarn quality, ring frame OEE, power per kg and cotton buying.',
  lead: [
    { b: 'In ' },
    ['SITRA’s 2024 inter-mill study', SRC.sitra],
    { b: ', the top 20% of spinning mills earned about twice the contribution per spindle of the average mill' },
    '. StratAI builds AI systems from your Uster, ring frame, ERP and cotton data that close that gap — one P&L line at a time.',
  ],
  stats: [
    ['₹1 Cr', 'yearly saving found by Procurement AI at Precot'],
    ['1 lakh+', 'emails analysed for Precot'],
    ['17', 'SAP modules behind one chatbot'],
  ],
  buttons: [['Calculate your margin gap', '#calc'], ['See AI across the process', '#map']],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  form: {
    eyebrow: 'Free · half a day · on your mill floor',
    heading: 'Get a free half-day mill audit',
    sub: 'We walk your blow room to packing and rank 3–5 AI use cases by P&L impact.',
    companyLabel: 'Mill / company',
    companyPlaceholder: 'Mill name',
    button: 'Book my mill audit',
    whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20spinning%20mill%20audit.',
  },
}

export const NUMBERS = {
  eyebrow: 'The industry in numbers',
  h2: 'Textile spinning in India and Tamil Nadu: the facts',
  p: ['Coimbatore and the Tiruppur–Erode–Dindigul belt spin a large share of India’s cotton yarn. The pressure on these mills is real: idle spindles, older machines and cotton that takes most of every rupee.'],
  items: [
    ['46%', ['of India’s ', ['spinning capacity', SRC.policy], ' is in Tamil Nadu — ', ['1,861 of the country’s 3,376 spinning mills', SRC.mills]]],
    ['#1', ['Coimbatore is India’s largest spinning cluster, per ', ['the Government of Tamil Nadu', SRC.tnGov]]],
    ['~25%', ['of India’s installed spindles are ', ['estimated to be idle', SRC.citi]]],
    ['26%', ['of India’s ', ['spindles are modern', SRC.citi], ', against a 33% global average and 40% in China']],
    ['~⅔', ['of a spinning mill’s ', ['revenue goes on fibre', SRC.icra], ' — the biggest cost by far']],
  ],
}

export const MARGIN = {
  eyebrow: 'Where margin goes',
  h2: 'Why do two mills spinning the same count earn such different margins?',
  lead: 'Because margin in spinning is decided by small numbers repeated millions of times — a fraction of a percent of waste, a few end breaks per hundred spindle-hours, a few paise of power per kilo.',
  bullets: [
    [{ b: 'Fibre ' }, 'is about ', ['two-thirds of revenue', SRC.icra], ', so a better cotton mixing decision moves more money than any other.'],
    [{ b: 'Power ' }, 'is the largest part of conversion cost, at ', ['up to about 15% of sales turnover', SRC.cpq], '.'],
    [{ b: 'Even packing counts: ' }, '10 paise less per kg of yarn saves ', ['about ₹3 lakh a year in a 30,000-spindle mill', SRC.cpq], '.'],
  ],
  after: ['Your mill already records most of these numbers — in Uster reports, ring frame logs, the EB meter and SAP. AI connects them so the gap is visible every shift, not at month-end.'],
  chart: {
    title: ['Contribution per spindle per year'],
    rows: [['Average mill', 5140, '₹5,140', false], ['Top 20% of mills', 9850, '₹9,850', true]],
    minis: [['Contribution, % of yarn sales', '14%', '21%'], ['Wages, % of yarn sales', '10%', '7.3%']],
    notes: [['Average vs top-20% mills in ', ['SITRA’s inter-mill conversion-cost study', SRC.sitra], '.']],
  },
}

export const CALC = {
  kind: 'textile',
  eyebrow: 'Calculator',
  h2: 'What is the margin gap worth at your mill?',
  p: ['Move the sliders to your spindleage and your mill’s contribution per spindle. We compare it with ', ['SITRA’s top-20% benchmark of ₹9,850 per spindle per year', SRC.sitra], '.'],
  p2: ['Don’t know your contribution per spindle? Most mills don’t track it monthly — it is one of the first numbers the free audit gives you.'],
  button: 'Get my real number in the audit',
}

export const DAY = {
  eyebrow: 'A day in the mill',
  h2: 'What changes on the mill floor when AI is switched on?',
  p: 'Your people already know the mill. AI just gets the right number to the right person before the problem costs a doff. Here is a composite day from the mills we walk through — illustrative, not one client.',
  before: {
    h3: 'Before: finding out yesterday',
    rows: [
      ['6:00', 'Shift starts. Supervisor reads yesterday’s Uster report — printed overnight, 14 hours old.'],
      ['8:30', 'Ring frame 22 has been breaking ends all night. Nobody noticed until the doffer complained.'],
      ['11:00', 'Cotton buyer calls the mill head: price moved, buy now or wait? Decision made on instinct.'],
      ['17:00', 'Month-end MIS shows power per kg up. Three weeks too late to know why.'],
    ],
  },
  after: {
    h3: 'After: knowing this shift',
    rows: [
      ['6:00', 'Supervisor’s WhatsApp shows three frames whose U% drifted overnight, ranked by yarn at risk.'],
      ['6:20', 'Ring frame 22 flagged: end breaks up 38%, likely a worn traveller set. Fixed before first doff.'],
      ['11:00', 'Buyer sees mixing cost per kg for three bale lots, with the lead time and risk of each.'],
      ['17:00', 'Power per kg shown by department, daily. The ring frame shed is the one to fix.'],
    ],
  },
  close: [{ b: 'The supervisor, the fitter and the cotton buyer stay in charge. AI doesn’t run the mill — it stops your best people from finding out too late.' }],
}

export const MAP = {
  eyebrow: 'Process map',
  h2: 'Where does AI fit in the spinning process, from bale to packing?',
  p: 'Tap a stage to see the problem it causes, the data you already have and what AI does with it.',
  labels: ['The problem', 'Data you already have', 'What AI does', 'Metric that moves'],
  active: 3,
  stages: [
    { tab: '01 · Mixing & blow room', cols: ['The cotton mixing is decided on instinct, so cost and yarn quality swing from lot to lot.', 'HVI fibre data, bale lot records, mixing sheets, blow room waste', 'Procurement AI compares bale lots on fibre properties, price and lead time and suggests the lowest-cost mixing that still meets the count’s quality.', 'Mixing cost per kg of yarn'] },
    { tab: '02 · Carding', cols: ['Card waste and sliver quality drift without anyone noticing until the yarn is tested.', 'Card production and waste records, sliver tests, power meters', 'Quality AI links card and sliver data to the yarn results downstream, so drift is caught at the card.', 'Card waste, sliver evenness'] },
    { tab: '03 · Drawing & combing', cols: ['Too much noil wastes cotton and too little hurts quality, and the setting is rarely checked against results.', 'Comber noil records, drawing sliver tests, Uster data', 'Quality AI tracks noil % and sliver evenness against yarn quality and flags drift by machine.', 'Noil %, U%'] },
    { tab: '04 · Speed frame & ring frame', cols: ['End breaks, slow spindles and breakdowns cut output on the frames that matter most.', 'Ring frame data, end-break logs, doff times, power meters', 'Ranks frames by lost output and predicts which need a fitter first.', 'Spindle utilisation, end breaks'] },
    { tab: '05 · Winding (autoconer)', cols: ['Clearer cuts and settings decide the yarn that ships, but the reports are read after the lot is wound.', 'Quantum clearer reports, autoconer data, cone claims', 'Quality AI reads clearer and cut data by machine and count and flags drift during the shift.', 'IPI, clearer cuts'] },
    { tab: '06 · Packing & dispatch', cols: ['Packing adds paise to every kilo, and dispatch status lives in phone calls and registers.', 'Packing and dispatch registers, order book, ERP stock', 'Delivery AI tracks yarn orders to dispatch, and packing material use is watched per kg.', 'Packing cost per kg, on-time dispatch'] },
    { tab: '07 · Cotton buying', cols: ['Prices move and the mill head decides to buy or wait on instinct.', 'Cotton price history, bale lot records, lead times, stock', 'Procurement AI compares bale lots on fibre properties, price and lead time and watches the price for you.', 'Cotton cost per kg of yarn'] },
  ],
  note: ['Every stage maps to one of our ', ['AI Advantage Systems', '/solutions/'], ' — the ones below matter most for spinning.'],
}

export const SOLUTIONS = {
  eyebrow: 'Solutions',
  h2: 'AI solutions for spinning mills: quality, OEE, cotton and power',
  p: 'Four places where spinning margin is won or lost. Most mills start with the one that costs them most today.',
  items: [
    { sample: 'ipTQuality', kicker: 'Quality AI', h3: 'Yarn quality prediction and AI defect detection', p: 'Predicts U%, IPI and CSP drift by frame and count from your Uster and HVI data, so quality is fixed during the shift — not after a buyer’s complaint.', chips: ['Uster & HVI analytics', 'IPI / U% / CSP', 'Count variation'], link: ['Explore Quality AI for spinning →', '/solutions/quality-ai/'] },
    { sample: 'ipTThroughput', kicker: 'Throughput AI', h3: 'Ring frame OEE and predictive maintenance for spinning mills', p: 'Tracks spindle utilisation and end breaks frame by frame and flags machines likely to fail, so fitters work on the right frame first.', chips: ['Ring frame OEE', 'End breakage rate', 'Predictive maintenance'], link: ['Explore Throughput AI for spinning →', '/solutions/throughput-ai/'] },
    { sample: 'ipTProcurement', kicker: 'Procurement AI', h3: 'Cotton buying, mixing and price forecasting', p: 'Compares bale lots on fibre properties, price and lead time, and suggests the lowest-cost mixing that still meets your count’s quality. At Precot it found ₹1 crore in yearly savings.', chips: ['Cotton procurement', 'Mixing optimisation', 'Price watch'], link: ['Explore Procurement AI for spinning →', '/solutions/procurement-ai/'] },
    { sample: 'ipTEnergy', kicker: 'Energy insight', h3: 'Power cost per kg of yarn (UKG), daily', p: 'Breaks power down by department and machine every day, so the biggest conversion cost is managed shift by shift instead of month by month.', chips: ['UKG', 'Conversion cost', 'Energy audit'], link: ['Explore Energy insight for spinning →', '/solutions/throughput-ai/'] },
  ],
  note: ['Selling yarn too? ', ['Delivery AI', '/solutions/delivery-ai/'], ' tracks yarn orders to dispatch, and ', ['Revenue AI', '/solutions/revenue-ai/'], ' handles enquiries from weavers, knitters and agents. Hostel workers and festival absenteeism? ', ['HR AI', '/services/hr-ai-for-manufacturing/'], ' forecasts who will turn up.'],
}

export const CASE = {
  eyebrow: 'Case study · Precot',
  h2: 'How a listed cotton spinner runs AI in production',
  p: [{ b: 'Precot, a listed cotton spinning and value-added textiles company, runs ' }, ['StratAI systems in day-to-day production', SRC.precot], { b: '.' }],
  bullets: [
    [{ b: 'Email intelligence ' }, 'across more than 1 lakh customer and supplier emails.'],
    [{ b: 'Procurement AI ' }, 'that identified ₹1 crore in annual savings.'],
    [{ b: 'An SAP HANA chatbot ' }, 'that answers questions across 17 SAP modules.'],
  ],
  primary: ['Read the Precot case study', '/case-studies/'],
  stats: [['₹1 Cr', 'annual saving identified'], ['1L+', 'emails analysed'], ['17', 'SAP modules in one chatbot'], ['Live', 'in production, not a pilot']],
}

export const FIT = {
  eyebrow: 'No new machines',
  h2: 'Works with the machines and systems your mill already runs',
  p: ['We don’t ask you to replace a single frame. AI reads the data your testers, machines and ERP already produce — read access is enough to start. See how we connect to ', ['SAP and the shop floor', '/blog/ai-agentic-systems-sap-erp-manufacturing-shop-floor/'], '.'],
  items: [
    ['Yarn & fibre testing', 'Uster Tester and Quantum clearer reports · HVI fibre data'],
    ['Machines', 'Blow room, carding, drawing, combing, speed frame and ring frame logs · autoconer data'],
    ['Business systems', 'SAP / SAP HANA and other ERPs · Excel MIS · Tally'],
    ['Utilities', 'EB and captive power meters · compressor and humidification data'],
    ['People', 'Shift registers · maintenance logs · WhatsApp groups your teams already use'],
  ],
  note: 'Brand names are examples of data sources; StratAI is not affiliated with these manufacturers.',
}

export const MYTHS = {
  eyebrow: 'Myths vs reality',
  h2: 'AI in spinning mills: four myths that cost mills money',
  p: ['What mill owners tell us on the first visit — and what we see once the data is on the table. Read more in ', ['7 don’ts of AI for manufacturers', '/blog/ai-for-manufacturing-companies-7-donts/'], '.'],
  items: [
    ['“AI needs new, connected machines.”', 'Most mills start with data they already have — Uster reports, ERP and maintenance logs. Sensors come later, only where they pay back.'],
    ['“AI will replace my supervisors.”', 'It gives them earlier warnings. Fitters, supervisors and buyers still decide — they just decide sooner.'],
    ['“Only big groups can afford it.”', 'The first step is a free half-day audit. The build is sized to one P&L line with a payback you agree up front.'],
    ['“Our data is too messy.”', 'Every mill’s data is messy. Cleaning and capturing it is part of the work, not a reason to wait.'],
  ],
}

export const QUIZ = {
  eyebrow: '60-second check',
  h2: 'Is your spinning mill ready for AI?',
  p: 'Answer five questions. Your score updates as you go.',
  button: 'Book the free mill audit',
  questions: [
    'We know our contribution per spindle each month.',
    'Uster or quality test data is saved digitally, not only on paper.',
    'Ring frame breakdowns are logged with frame number and cause.',
    'Power use is metered by department, not only for the whole mill.',
    'One person in management will own an AI project.',
  ],
  deeper: ['Go deeper: ', ['AI readiness: 5 questions', '/blog/ai-readiness-for-manufacturing-companies-5-questions/'], ' · ', ['data readiness framework', '/blog/manufacturing-ai-data-readiness-framework/']],
}

export const GLOSSARY = {
  eyebrow: 'Glossary',
  h2: 'Spinning mill terms, explained in one line each',
  p: 'The numbers AI watches in a spinning mill — written for owners and finance heads, not only technicians.',
  terms: [
    ['Count (Ne)', 'The fineness of yarn: the number of 840-yard hanks in one pound. A higher count means finer yarn.'],
    ['U% / CVm', 'How uneven the yarn’s mass is along its length, measured on an evenness tester. Lower is better.'],
    ['IPI', 'Imperfections per kilometre: thin places, thick places and neps added together.'],
    ['CSP', 'Count strength product — yarn strength multiplied by count, a standard measure of yarn quality.'],
    ['End breakage rate', 'How often yarn breaks on the ring frame, usually per 100 spindle-hours.'],
    ['Spindle utilisation', 'The share of installed spindles actually working during the period.'],
    ['UKG', 'Units (kWh) of power used per kilogram of yarn — the key energy number in spinning.'],
    ['HOK', 'Operative hours needed to make 100 kg of yarn — a labour productivity measure.'],
    ['OEE', 'Overall equipment effectiveness: availability × performance × quality of a machine.'],
    ['Noil %', 'The share of short fibre removed in combing. Too much wastes cotton; too little hurts quality.'],
  ],
}

export const START = {
  eyebrow: 'How we start',
  h2: 'How does an AI project start at a spinning mill?',
  p: ['Three steps, and you see the result of each before deciding on the next. Results typically show in the P&L within six months. ', ['Our full engagement model →', '/engagement-model/']],
  steps: [
    ['Step 1 · Half a day', 'Free mill audit', 'We walk the mill from blow room to packing and rank 3–5 AI use cases by P&L impact.'],
    ['Step 2 · 1 month', 'Deep dive', 'Uster, machine, power, cotton and ERP data studied; baseline agreed.'],
    ['Step 3 · Retainer', 'Build & measure', 'The first system goes live on your frames and is tracked monthly against the baseline.'],
  ],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI for spinning mills: common questions',
  items: [
    { q: 'How is AI used in textile spinning mills?', a: ['AI in spinning predicts yarn quality from Uster and HVI data, flags ring frames likely to break down, tracks power per kg of yarn by department, and helps choose the lowest-cost cotton mixing that still meets quality.'] },
    { q: 'Can AI improve yarn quality?', a: ['Yes. AI models trained on your testing and machine data spot U%, IPI and count drift by frame and shift, so corrections happen during the shift instead of after a buyer complaint.'] },
    { q: 'What is predictive maintenance in a spinning mill?', a: ['It uses machine and maintenance data to predict which ring frames, speed frames or cards are likely to fail, so fitters fix them before they stop. Read ', ['predictive maintenance explained', '/blog/ai-predictive-maintenance-in-manufacturing-explained/'], '.'] },
    { q: 'Can AI help with cotton buying and prices?', a: ['AI cannot predict the cotton market perfectly, but it can compare bale lots on fibre properties, price and lead time, and suggest mixings that cut cost without hurting quality. At Precot, Procurement AI identified ₹1 crore in annual savings.'] },
    { q: 'Do we need new machines or sensors?', a: ['No. Most mills start with data they already have: Uster reports, machine logs, power meters and their ERP. Sensors are added later only where they pay back.'] },
    { q: 'Does it work with SAP and our ERP?', a: ['Yes. StratAI built an SAP HANA chatbot for Precot that answers questions across 17 SAP modules, and connects to other ERPs and Excel MIS.'] },
    { q: 'How long before we see results?', a: ['The free audit takes half a day and the deep dive one month. Results typically show in the P&L within six months of the build starting.'] },
    { q: 'Is StratAI based near spinning mills?', a: ['Yes. StratAI is based in Saravanampatti, Coimbatore, in India’s largest spinning cluster, and works on site across Tamil Nadu and India. ', ['About StratAI', '/about-us/'], '.'] },
    { q: 'What does it cost?', a: ['The half-day mill audit is free. The deep dive and build are quoted after the audit, sized to the P&L line you choose to fix first.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day · on site',
  h2: 'Find your mill’s margin gap: free, in half a day',
  p: 'We walk your mill with your team and leave you with 3–5 AI use cases ranked by rupees. No fee, no commitment.',
  checks: ['On site in Coimbatore, Tiruppur, Erode, Dindigul and across India', 'We reply within 1 working day'],
  whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20spinning%20mill%20audit.',
  form: {
    label: 'Installed spindles',
    options: ['Under 25,000 spindles', '25,000 to 50,000 spindles', '50,000 to 1 lakh spindles', 'Over 1 lakh spindles', 'Not sure'],
    companyLabel: 'Mill / company',
    select2Label: 'What hurts most right now?',
    select2Options: ['Yarn quality', 'Ring frame breakdowns', 'Power cost', 'Cotton buying', 'Order tracking'],
    button: 'Book my free mill audit',
  },
}

export const GUIDES = {
  h2: 'Guides on AI for spinning and textile manufacturing',
  items: [
    { tag: 'Maintenance', slug: 'ai-predictive-maintenance-in-manufacturing-explained', t: 'AI predictive maintenance explained' },
    { tag: 'Quality', slug: 'ai-defect-detection-quality-control-manufacturing-india', t: 'AI defect detection for quality control in India' },
    { tag: 'ERP', slug: 'ai-agentic-systems-sap-erp-manufacturing-shop-floor', t: 'Why SAP projects fail on the shop floor, and how agentic AI helps' },
    { tag: 'Lean', slug: 'ai-lean-manufacturing-nine-wastes', t: 'AI and the nine wastes of lean manufacturing' },
    { tag: 'Knowledge', slug: 'machine-knowledge-layer-ai-manufacturing', t: 'The machine knowledge layer' },
    { tag: 'Pillar', slug: 'ai-for-manufacturing-companies-complete-guide', t: 'AI for manufacturing companies: the complete guide' },
  ],
}

export const OTHERS = {
  h2: 'From yarn to garment: other industries we serve',
  p: 'Your yarn goes to knitters and garment exporters in Tiruppur. We work there too.',
  links: [['Garment manufacturing', '/industries/garment-manufacturing/'], ['Jewellery manufacturing', '/industries/jewellery-manufacturing/'], ['D2C & FMCG', '/industries/d2c-fmcg-manufacturing/'], ['Medical devices', '/industries/medical-devices/']],
  all: ['All industries', '/industries/'],
}

// No SOURCES list: the page has no separate Sources section (see the note at the top and SRC above).
