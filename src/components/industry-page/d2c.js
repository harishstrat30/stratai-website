// Copy for /industries/d2c-fmcg-manufacturing/, taken from "Industry — stratai.io industries d2c-fmcg-manufacturing-2.pdf" (9 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data), not page content: see
// app/industries/d2c-fmcg-manufacturing/page.js. Text pieces: a string, [label, href] for a link, { s: [label, href] } for a "(Source: label)"
// link straight to the source page (this PDF names its sources in place and has no Sources list), { b: 'text' } for bold.
// Reworded after checking the source pages (see the SRC note): the dark-store count is for Blinkit, Instamart and Zepto, the Tier 3 figure
// covers all ClickPost orders, and the "RTO varies by" line follows ClickPost's own wording.
// Left out because the PDF marks them [CONFIRM]: the "[Add one measured outcome ... CONFIRM]" line in the case study block, and the
// "[CONFIRM data-handling details]" tag after the data-safety FAQ answer (the answer itself is kept: see the note in the summary).
// Written here, not in the PDF: the problem / data / AI / metric panels of the six process stages the PDF does not show open (it shows
// "04 · Orders & COD check" only), the options of the "Orders per month" field, the middle readiness messages, and the source links
// (the PDF names each source but gives no address).

// Source pages checked on 14 Dec 2026. Three differ from the PDF's wording: the AOV pair is in ClickPost's Diwali Report 2025, not a Unicommerce
// report; ET Prime is paywalled, so its 60–65% is linked through an article that quotes it; Redseer's 120% is in its May 2026 article.
const SRC = {
  clickpostFy26: ['ClickPost D2C network, FY2026', 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india'],
  clickpost25: ['ClickPost, 2025', 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india'],
  apparel: ['Apparel Resources, 2026', 'https://apparelresources.com/business-news/retail/indias-q-commerce-market-grow-40-2026-report/'],
  etPrime: ['ET Prime Research, 2024, via Dazeinfo', 'https://dazeinfo.com/2024/06/05/over-25-of-cod-orders-fail-a-major-dent-in-indias-e-commerce-business/'],
  upstox: ['Upstox', 'https://upstox.com/news/upstox-originals/investing/is-cash-on-delivery-quietly-costing-you-more/article-184260/'],
  redseer: ['Redseer, FY26', 'https://redseer.com/articles/speed-in-metro-scale-in-bharat-indias-80-bn-online-retail-story/'],
  clickpostDiwali: ['ClickPost Diwali Report 2025', 'https://www.clickpost.ai/ebook/diwali-report'],
  caseStudy: ['StratAI case study', '/case-studies/ai-ecommerce-customer-intelligence-automation/'],
  testimonials: ['StratAI testimonials', '/case-studies/'],
}

export const KEY = 'd2c'
export const PATH = '/industries/d2c-fmcg-manufacturing/'
export const NAME = 'D2C & FMCG manufacturing'
export const SOURCE = 'industries-d2c-fmcg-manufacturing'
export const PAGE_LABEL = 'D2C and FMCG industry page'

export const META = {
  title: 'AI for D2C & FMCG Manufacturers | RTO & Repeat | StratAI',
  description: 'AI for D2C and FMCG brands in India: one customer view, WhatsApp reorders, COD and RTO control, and demand forecasting across every channel. Free audit.',
  updated: '9 December 2026',
  updatedISO: '2026-12-09',
  serviceType: 'AI for D2C and FMCG manufacturers',
  audience: 'D2C and FMCG brands',
}

export const HERO = {
  eyebrow: 'Industry · D2C & FMCG manufacturing',
  h1: ['Stop paying for orders that come back. ', 'Win the second order.'],
  sub: 'AI for D2C and FMCG manufacturers in India — one customer view, COD and RTO control, WhatsApp reorders and demand forecasting across every channel.',
  lead: [
    { b: 'On one D2C shipping network in FY2026, 37.5% of cash-on-delivery orders came back as RTO, against 5.3% of prepaid orders' },
    ' ',
    { s: SRC.clickpostFy26 },
    '. StratAI builds AI that joins your website, marketplace, quick-commerce and WhatsApp customers into one view — so you ship the right orders and bring buyers back.',
  ],
  stats: [
    ['$1.5M → $5M', 'revenue in 3 years for a D2C client'],
    ['6', 'connected AI components'],
    ['1', 'customer view across every channel'],
  ],
  buttons: [['Calculate your RTO cost', '#calc'], ['See AI from product to repeat order', '#map']],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  reviewerAfter: ', who builds autonomous agent systems for e-commerce',
  form: {
    eyebrow: 'Free · half a day · no commitment',
    heading: 'Get a free half-day D2C growth audit',
    sub: 'We look at your channels, COD, RTO and repeat buyers and rank 3–5 AI use cases by P&L impact.',
    companyLabel: 'Brand',
    companyPlaceholder: 'Brand name',
    button: 'Book my D2C audit',
    whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20D2C%20growth%20audit.',
  },
}

export const NUMBERS = {
  eyebrow: 'The market in numbers',
  h2: 'D2C and FMCG selling in India: the facts',
  p: ['Indian shoppers still prefer to pay at the door, and the new growth channel delivers in ten minutes from dark stores — 5,026 of them across Blinkit, Instamart and Zepto by May 2026 ', { s: SRC.apparel }, '. Brands now sell through five channels and lose margin between them.'],
  items: [
    ['60–65%', ['of Indian e-commerce orders are placed as cash on delivery'], SRC.etPrime],
    ['37.5% vs 5.3%', ['RTO on COD vs prepaid orders on ClickPost’s FY2026 D2C network'], SRC.clickpostFy26],
    ['₹20,000 Cr+', ['lost by Indian e-commerce businesses every year to RTO and failed deliveries'], SRC.upstox],
    ['~$13 bn', ['quick-commerce GMV in FY26, up about 120% in a year'], SRC.redseer],
    ['₹3,439 vs ₹1,099', ['average prepaid vs COD order value across ClickPost’s Diwali-season shipments'], SRC.clickpostDiwali],
  ],
  note: ['India has no official RTO rate; published figures measure different things, and a brand’s own rate depends mostly on its COD share, category and city-tier mix ', { s: SRC.clickpostFy26 }, '.'],
}

export const MARGIN = {
  eyebrow: 'Where margin goes',
  h2: 'Why do growing D2C brands still struggle to make a profit?',
  lead: 'Because growth is bought once and lost three times — on the order that comes back, the customer who never reorders, and the stock that sits in the wrong channel.',
  bullets: [
    [{ b: 'Returned COD orders: ' }, 'you pay shipping both ways, the product is stuck in transit and the ad that won the order is wasted.'],
    [{ b: 'Tier 3 cities: ' }, 'orders there came back as RTO at 12.0%, almost double the 6.6% metro rate, in late 2025 ', { s: SRC.clickpost25 }, '.'],
    [{ b: 'Scattered customers: ' }, 'the same buyer exists in Shopify, Amazon, WhatsApp and a distributor list — so nobody knows when to ask for the second order.'],
    [{ b: 'Stock in the wrong place: ' }, 'a SKU sells out on quick commerce while weeks of cover sit on a marketplace.'],
  ],
  after: null,
  chart: {
    title: ['Orders that came back (RTO), FY2026'],
    source: SRC.clickpostFy26,
    rows: [['Cash on delivery', 37.5, '37.5%', true], ['Prepaid', 5.3, '5.3%', false]],
    notes: [
      ['Every COD order you turn into a prepaid one is about ', { b: '7 times less likely to come back' }, '.'],
      'ClickPost’s D2C network; your rate depends on category, COD share and city mix.',
    ],
  },
}

export const CALC = {
  kind: 'd2c',
  eyebrow: 'Calculator',
  h2: 'How much is RTO costing your brand?',
  p: 'Set your monthly orders, COD share, COD RTO rate and what each returned order costs you. See the monthly cost — and the saving if AI moves just 10% of orders from COD to prepaid.',
  p2: ['Prepaid RTO is set at 5.3%, from ClickPost’s FY2026 D2C network ', { s: SRC.clickpostFy26 }, '. Cost per RTO should include forward and return shipping, packaging and damaged stock.'],
  button: 'Get my real numbers in the audit',
}

export const DAY = {
  eyebrow: 'A day at the brand',
  h2: 'What changes for a D2C founder and ops team with AI?',
  p: 'You built the product people love. AI makes sure they get it — and come back for it. A composite day from the brands we work with — illustrative, not one client.',
  before: {
    h3: 'Before: four dashboards and a spreadsheet',
    rows: [
      ['9:00', 'Founder opens four dashboards — Shopify, Amazon, Blinkit, the courier panel — and copies numbers into a sheet.'],
      ['11:30', 'A ₹1,100 COD order to a new pin code ships without a check. It will come back in nine days.'],
      ['15:00', 'The best-selling oil is out of stock on Blinkit. Nobody noticed: the marketplace still shows three weeks of stock.'],
      ['19:00', 'A customer who bought every 45 days hasn’t ordered in 70. No one reaches out. She has switched brands.'],
    ],
  },
  after: {
    h3: 'After: one view, the right nudge at the right time',
    rows: [
      ['9:00', 'One view shows yesterday’s orders, RTO, repeat buyers and stock by channel, with three actions on top.'],
      ['11:30', 'The risky COD order gets a WhatsApp confirmation with a prepaid offer. The customer pays online.'],
      ['15:00', 'Quick-commerce stock cover was flagged two days ago; a transfer is already on its way.'],
      ['19:00', 'On day 45 she got a reorder reminder on WhatsApp. On day 47 she reordered.'],
    ],
  },
  close: [{ b: 'AI doesn’t make your product better — you do.' }, ' It stops good customers slipping away between channels.'],
}

export const MAP = {
  eyebrow: 'Process map',
  h2: 'Where does AI fit in a D2C and FMCG business, from product to repeat order?',
  p: 'Tap a stage to see the problem, the data you already have and what AI does with it.',
  labels: ['The problem', 'Data you already have', 'What AI does', 'Metric that moves'],
  active: 3,
  stages: [
    { tab: '01 · Demand & production', cols: ['Production is planned on last month’s sales, so best sellers run short while slow lines pile up.', 'Sales by SKU and channel, production plans, raw material and packaging stock', 'Demand AI forecasts by SKU and channel and plans production and raw material around it.', 'Stock-outs, forecast accuracy'] },
    { tab: '02 · Inventory & expiry', cols: ['A SKU sells out on quick commerce while weeks of cover sit on a marketplace, and near-expiry stock goes unnoticed.', 'Stock by warehouse and dark store, batch and expiry records, channel sales', 'Shows stock cover by SKU and channel, flags a transfer before a stock-out and pushes the stock that expires first (FEFO).', 'Stock cover by channel, expiry write-offs'] },
    { tab: '03 · Listings & ads', cols: ['Ads keep running on listings that are low on stock, mispriced or losing on ratings.', 'Marketplace ad, listing and pricing reports, reviews and ratings', 'E-commerce AI watches ads, prices, stock and ratings by SKU and flags the listings that need a fix.', 'Ad spend per order'] },
    { tab: '04 · Orders & COD check', cols: ['Risky COD orders ship without a check and come back days later.', 'Order history, pin codes, payment mode, past RTO', 'Scores each COD order for risk and confirms or converts it to prepaid on WhatsApp.', 'RTO rate, prepaid share'] },
    { tab: '05 · Shipping & NDR', cols: ['A failed delivery attempt waits in the courier panel until the parcel is already on its way back.', 'Courier and shipping-aggregator data, NDR and RTO reports, COD remittances', 'Reads each failed-delivery notice, reaches the customer on WhatsApp and re-attempts delivery before the parcel returns.', 'NDRs resolved, RTO rate'] },
    { tab: '06 · Repeat & retention', cols: ['Nobody knows when a customer is due to reorder, so the second order is left to chance.', 'Order history across channels, WhatsApp chats and broadcasts, customer lists', 'Learns each customer’s reorder rhythm and sends a reminder just before they run out, or a win-back offer when they lapse.', 'Repeat purchase rate within 90 days'] },
    { tab: '07 · Distributors & trade', cols: ['Distributor and general-trade orders sit outside the numbers, so they are planned apart from online sales.', 'Distributor orders, Tally or ERP records, Zoho CRM', 'Brings distributor and general-trade orders into the same demand forecast and customer view.', 'Forecast accuracy'] },
  ],
  note: ['Every stage maps to one of our ', ['AI Advantage Systems', '/solutions/'], ' or services — the four below matter most for D2C and FMCG.'],
}

export const SOLUTIONS = {
  eyebrow: 'Solutions',
  h2: 'AI solutions for D2C and FMCG brands: customers, RTO, repeat orders and demand',
  p: 'Four places where D2C margin is won or lost. Most brands start with RTO — it pays back fastest.',
  items: [
    { sample: 'ipDRevenue', kicker: 'Revenue AI', h3: 'Customer intelligence and a single customer view', p: 'Joins customers from your website, marketplaces, quick commerce, WhatsApp and distributors into one profile, then segments them by value, recency and reorder timing.', chips: ['Single customer view', 'Segmentation', 'LTV'], link: ['Explore Revenue AI for D2C →', '/solutions/revenue-ai/'] },
    { sample: 'ipDDelivery', kicker: 'Delivery AI', h3: 'COD verification and RTO reduction', p: 'Scores every COD order for risk before it ships, sends WhatsApp confirmations and prepaid offers, and manages failed deliveries so fewer parcels come back.', chips: ['RTO reduction', 'COD to prepaid', 'NDR'], link: ['Explore Delivery AI for D2C →', '/solutions/delivery-ai/'] },
    { sample: 'ipDWhatsapp', kicker: 'Marketing automation', h3: 'WhatsApp reorders and lifecycle journeys', p: 'Sends the right WhatsApp, email or SMS when a customer is likely to run out, lapses or abandons a cart — on platforms such as MoEngage, WATI and Interakt.', chips: ['Reorder reminders', 'Win-back', 'Cart recovery'], link: ['Explore Marketing automation for D2C →', '/services/marketing-automation/'] },
    { sample: 'ipDDemand', kicker: 'Procurement AI', h3: 'Demand forecasting and stock across every channel', p: 'Forecasts demand by SKU and channel — website, marketplaces, quick-commerce dark stores and general trade — and plans production and raw material around it, with expiry in mind.', chips: ['Demand forecasting', 'Channel inventory', 'Expiry / FEFO'], link: ['Explore Procurement AI for D2C →', '/solutions/procurement-ai/'] },
  ],
  note: ['Selling on Amazon and Flipkart? ', ['E-commerce AI for Amazon and Flipkart', '/services/ecommerce-ai/'], ' handles ads, listings, repricing and stock. Selling to distributors? ', ['Zoho CRM AI', '/services/zoho-crm-ai/'], '.'],
}

export const CASE = {
  eyebrow: 'Case study · D2C personal care',
  h2: 'How a D2C brand joined five channels into one customer view',
  p: [{ b: 'The brand sold through its website, marketplaces and WhatsApp, but had no single view of its customers.' }, ' ', { s: SRC.caseStudy }, ' We built six connected AI components on one customer data system.'],
  bullets: [
    [{ b: 'One customer data system ' }, 'across website, marketplaces and WhatsApp.'],
    [{ b: 'Six connected AI components ' }, 'for segmentation, follow-up and sales automation.'],
  ],
  primary: ['Read the case study', '/case-studies/ai-ecommerce-customer-intelligence-automation/'],
  stats: [['6', 'connected AI components'], ['1', 'unified customer data system']],
  quote: {
    text: 'Stratai.io has been our long-term partner, helping us scale from $1.5M to $5M in revenue over three years.',
    by: 'Mohan, Founder',
    role: 'Lakshmi Krishna Naturals',
    source: SRC.testimonials,
  },
}

export const FIT = {
  eyebrow: 'No new stack',
  h2: 'Works with the store, marketplaces and tools you already use',
  p: ['No re-platforming. AI connects the data your store, marketplaces, couriers and WhatsApp already hold — read access is enough to start. See ', ['Shopify AI automation in India', '/blog/shopify-ai-automation-india/'], '.'],
  items: [
    ['Store & marketplaces', 'Shopify or WooCommerce orders · Amazon and Flipkart seller reports · quick-commerce sales and stock reports'],
    ['Customers', 'Customer lists · WhatsApp chats and broadcasts · email lists · reviews'],
    ['Delivery', 'Courier and shipping-aggregator data · NDR and RTO reports · COD remittances'],
    ['Supply', 'Production plans · raw material and packaging stock · batch and expiry records · distributor orders'],
    ['Business systems', 'Tally or ERP · Zoho CRM · MoEngage, WATI or Interakt'],
  ],
  note: 'Platform names are examples of data sources; StratAI is not affiliated with them.',
}

export const MYTHS = {
  eyebrow: 'Myths vs reality',
  h2: 'AI for D2C brands: four myths that keep margins thin',
  p: 'What founders tell us on the first call — and what we see once the order data is on the table.',
  items: [
    ['“Turning off COD will kill our sales.”', 'You don’t have to switch it off. AI confirms risky COD orders and offers prepaid incentives only where the risk is high, so good COD customers still buy.'],
    ['“We need a big data team first.”', 'Most brands start with exports from Shopify, marketplaces and the courier panel. The data team is the system we build.'],
    ['“WhatsApp messages will annoy customers.”', 'Messages triggered by a customer’s own behaviour, with frequency caps and opt-outs, are read as service, not spam.'],
    ['“Quick commerce is a separate business.”', 'It’s the same customer and the same stock. Planning it separately is exactly how stock-outs and dead stock happen.'],
  ],
}

export const QUIZ = {
  eyebrow: '60-second check',
  h2: 'Is your D2C or FMCG brand ready for AI?',
  p: 'Answer five questions. Your score updates as you go.',
  button: 'Book the free D2C audit',
  questions: [
    'We can see all our customers across channels in one place.',
    'We know our RTO rate for COD and prepaid orders separately.',
    'We know our repeat purchase rate within 90 days.',
    'Stock is planned by channel, including quick commerce.',
    'One person in management will own an AI project.',
  ],
  deeper: ['Go deeper: ', ['AI use cases on the revenue side', '/blog/ai-use-cases-for-manufacturing-companies-revenue-side/'], ' · ', ['AI readiness: 5 questions', '/blog/ai-readiness-for-manufacturing-companies-5-questions/']],
}

export const GLOSSARY = {
  eyebrow: 'Glossary',
  h2: 'D2C and FMCG terms, explained in one line each',
  p: 'The numbers AI watches in a D2C business — for founders and finance heads, not only growth marketers.',
  terms: [
    ['D2C', 'Direct to consumer: a brand selling to customers itself, through its own website, app or WhatsApp, not only through retailers.'],
    ['COD', 'Cash on delivery: the customer pays when the parcel arrives.'],
    ['RTO', 'Return to origin: a parcel that is never delivered and comes back to the brand — usually a refused or unreachable COD order.'],
    ['NDR', 'Non-delivery report: the courier’s notice that a delivery attempt failed.'],
    ['AOV', 'Average order value: revenue divided by the number of orders.'],
    ['CAC', 'Customer acquisition cost: marketing spend divided by new customers won.'],
    ['LTV / CLV', 'Lifetime value: the total margin a customer brings over all their orders.'],
    ['Repeat purchase rate', 'The share of customers who order again within a set period, such as 90 days.'],
    ['Dark store', 'A small warehouse that serves quick-commerce orders in 10–30 minutes.'],
    ['FEFO', 'First expired, first out: shipping the stock that expires soonest first.'],
  ],
}

export const START = {
  eyebrow: 'How we start',
  h2: 'How does an AI project start at a D2C or FMCG brand?',
  p: ['Three steps, and you see the result of each before deciding on the next. Results typically show in the P&L within six months. ', ['Our full engagement model →', '/engagement-model/']],
  steps: [
    ['Step 1 · Half a day', 'Free D2C audit', 'We review your channels, COD, RTO, repeat buyers and stock with your team and rank 3–5 AI use cases by P&L impact.'],
    ['Step 2 · 1 month', 'Deep dive', 'Order, customer, courier and stock data joined across channels; baseline agreed.'],
    ['Step 3 · Retainer', 'Build & measure', 'The first system goes live — often RTO control — and is tracked monthly against the baseline.'],
  ],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI for D2C and FMCG manufacturers: common questions',
  items: [
    { q: 'How is AI used by D2C and FMCG brands?', a: ['AI joins customers from every channel into one view, scores COD orders for return risk, sends reorder and win-back messages at the right time, and forecasts demand by SKU and channel so stock is in the right place.'] },
    { q: 'How can AI reduce RTO for cash-on-delivery orders?', a: ['AI scores each COD order using pin code, order history, value and behaviour, then confirms risky orders on WhatsApp and offers prepaid incentives. Prepaid orders come back far less often — 5.3% against 37.5% for COD on one FY2026 D2C network.'] },
    { q: 'What is a single customer view?', a: ['It is one profile per customer that joins their orders and messages from your website, marketplaces, quick commerce, WhatsApp and distributors, so you know who they are, what they buy and when to contact them.'] },
    { q: 'Can AI increase repeat purchases?', a: ['Yes. By learning how often each customer reorders, AI sends a reminder just before they run out and a win-back offer when they lapse — automatically, on WhatsApp, email or SMS.'] },
    { q: 'Does this work with Shopify, Amazon, Flipkart and quick commerce?', a: ['Yes. We connect Shopify, Amazon, Flipkart and quick-commerce reports from platforms such as Blinkit, Zepto and Swiggy Instamart into one view. See ', ['e-commerce AI', '/services/ecommerce-ai/'], '.'] },
    { q: 'We also sell through distributors. Can AI help there?', a: ['Yes. Distributor and general-trade orders sit in the same demand forecast and customer view, often through ', ['Zoho CRM AI', '/services/zoho-crm-ai/'], '.'] },
    { q: 'Is customer data handled safely?', a: ['We set up consent and opt-outs in line with India’s Digital Personal Data Protection Act, 2023, and use only the access you grant.'] },
    { q: 'How long before we see results?', a: ['The audit takes half a day and the deep dive one month. Results typically show in the P&L within six months of the build starting.'] },
    { q: 'What does it cost?', a: ['The half-day audit is free. The deep dive and build are quoted after the audit, sized to the P&L line you choose to fix first.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free · half a day · no commitment',
  h2: 'Find where your orders and customers slip away — free',
  p: 'We review your channels, COD, RTO and repeat buyers and leave you with 3–5 AI use cases ranked by rupees.',
  checks: ['Remote or on site, anywhere in India', 'We reply within 1 working day'],
  whatsapp: 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%27d%20like%20a%20free%20D2C%20growth%20audit.',
  form: {
    label: 'Orders per month',
    options: ['Under 1,000', '1,000–5,000', '5,000–20,000', '20,000+'],
    companyLabel: 'Brand',
    select2Label: 'What hurts most right now?',
    select2Options: ['RTO and COD', 'Repeat orders', 'Scattered customer data', 'Stock-outs', 'Marketplace and quick commerce'],
    button: 'Book my free D2C audit',
  },
}

export const GUIDES = {
  h2: 'Guides on AI for D2C, e-commerce and FMCG growth',
  items: [
    { tag: 'Shopify', slug: 'shopify-ai-automation-india', t: 'Shopify AI automation in India' },
    { tag: 'Revenue', slug: 'ai-use-cases-for-manufacturing-companies-revenue-side', t: 'AI use cases on the revenue side' },
    { tag: 'Zoho', slug: 'zoho-crm-ai-india', t: 'Zoho CRM with AI in India' },
    { tag: 'Content', slug: 'content-engine-manufacturing-chatgpt-framework', t: 'A content engine framework for manufacturers' },
    { tag: 'Search', slug: 'geo-aeo-manufacturing-ai-search', t: 'GEO and AEO: getting found in AI search' },
    { tag: 'Planning', slug: 'ai-in-manufacturing-production-planning-reimagined-with-ai', t: 'Production planning reimagined with AI' },
  ],
}

export const OTHERS = {
  h2: 'Other industries we serve',
  p: 'Make your own products, or source them from garment and jewellery manufacturers? We work across the chain.',
  links: [['Garment manufacturing', '/industries/garment-manufacturing/'], ['Jewellery manufacturing', '/industries/jewellery-manufacturing/'], ['Textile spinning', '/industries/textile-spinning/'], ['Medical devices', '/industries/medical-devices/']],
  all: ['All industries', '/industries/'],
}
