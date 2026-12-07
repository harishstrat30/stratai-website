// Copy for /services/ecommerce-ai/, taken from "Service — stratai.io services ecommerce-ai.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data, internal links), not page content:
// see app/services/ecommerce-ai/page.js.
// Left out because the PDF marks them [CONFIRM]: the "Amazon, Flipkart, Shopify" channels in the proof tag (the quote and case study
// stay), and the FAQ "Is our seller account data safe?" (its data-handling details are unconfirmed).

export const PHONE_DISPLAY = '+91 96009 71045'
export const PHONE_TEL = 'tel:+919600971045'
export const WHATSAPP = 'https://wa.me/919600971045?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20marketplace%20audit.'

export const META = {
  title: 'E-commerce AI for Amazon, Flipkart & Shopify | StratAI',
  description: 'AI for Indian marketplace sellers: Amazon and Flipkart ads, listing optimisation, repricing and inventory forecasting across Amazon, Flipkart and Shopify.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

const post = slug => `/blog/${slug}/`

export const HERO = {
  eyebrow: 'Service · E-commerce AI',
  sub: 'E-commerce AI services for Amazon, Flipkart and Shopify sellers in India.',
  intro: 'builds AI systems that run your ads, listings, prices and stock across Amazon, Flipkart and Shopify',
  intro2: '— and report profit per SKU, so growth shows up in margin, not just GMV.',
  platformsH: 'Marketplaces we work with:',
  platforms: ['Amazon Seller Central India', 'Flipkart Seller Hub', 'Shopify', 'Meesho', 'JioMart'],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  formEyebrow: 'Free marketplace audit',
  formH: 'Find where your ad spend and margin leak',
  stats: [
    ['10,000', 'SKUs tested across marketplaces'],
    ['4–6 hrs', 'Full competitor price scan cycle'],
    ['21 days', 'Stock-out forecast per SKU'],
    ['100%', 'Price changes approved by you'],
  ],
}

export const WHAT = {
  h2: 'What is e-commerce AI?',
  lead: 'E-commerce AI uses your marketplace and store data to automate decisions sellers make every day — ad bids, listing content, prices, stock and returns — and to show which products really make a profit.',
  p: 'For Indian sellers it means one system across Amazon, Flipkart, Shopify and more, instead of separate tools and spreadsheets for each.',
  card: { h3: 'Why profit, not just GMV?', p: 'Marketplace growth often hides losses in ads, fees and returns. Every StratAI dashboard shows contribution margin per SKU, so you scale what earns and fix or drop what doesn’t.' },
}

export const CAPABILITIES = {
  eyebrow: 'Capabilities',
  h2: 'What does e-commerce AI do for marketplace sellers?',
  p: 'Six jobs your team does by hand today, run by AI agents and approved by you.',
  items: [
    { sample: 'ads', h: 'Amazon & Flipkart ads optimisation', p: 'AI manages bids, keywords and budget across Sponsored Products and Flipkart ads, cutting wasted spend and tracking ACOS and TACOS.', chips: ['Amazon PPC', 'Flipkart ads', 'Keyword harvesting'] },
    { sample: 'listing', h: 'Listing & content optimisation', p: 'Titles, bullets, A+ content and backend keywords written and tested with AI in your brand voice, so listings rank and convert.', chips: ['Amazon SEO', 'A+ content', 'Catalogue quality'] },
    { sample: 'approve', h: 'AI repricing & competitor monitoring', p: 'Competitor prices scanned every 4–6 hours; you approve a daily list of suggested price changes in one click.', chips: ['Dynamic pricing', 'Buy Box', 'Price monitoring'] },
    { sample: 'stockout', h: 'Inventory & demand forecasting', p: 'Predicts stock-out risk per SKU for the next 21 days and alerts you 7 days ahead, with a draft reorder ready.', chips: ['Demand forecasting', 'Replenishment', 'Stock-out alerts'] },
    { sample: 'returns', h: 'Review & return intelligence', p: 'AI groups reviews and return reasons so you fix the product or listing problem behind them.', chips: ['Sentiment analysis', 'Return reasons', 'RTO'] },
    { sample: 'margin', h: 'Profit analytics per SKU', p: 'Contribution margin after marketplace fees, ads, shipping and returns — so you scale the SKUs that actually make money.', chips: ['SKU profitability', 'Marketplace fees', 'GMV vs margin'] },
  ],
}

export const PRICING = {
  eyebrow: 'Pricing',
  h2: 'How does AI repricing work without breaking marketplace rules?',
  lead: ['Our repricing agents suggest price changes; they never change prices without your approval.', ' You get one daily list and approve it in a click.'],
  steps: ['Competitor prices and Buy Box status scanned every 4–6 hours', 'AI suggests a price within your floor and ceiling for each SKU', 'You approve the daily list; changes are applied'],
  sample: 'repricing',
}

export const INVENTORY = {
  eyebrow: 'Inventory',
  h2: 'How does inventory forecasting prevent stock-outs?',
  lead: ['The system predicts stock-out risk for every SKU over the next 21 days', ' from sales velocity, seasonality and supplier lead time.'],
  steps: ['Daily forecast per SKU and per marketplace', 'Alert when a SKU is likely to run out within 7 days', 'Draft reorder ready for you to approve'],
  sample: 'stockout',
}

export const MARKETPLACES = {
  eyebrow: 'Marketplaces',
  h2: 'Which marketplaces and tools do we work with?',
  p: 'Amazon, Flipkart and Shopify work natively; Meesho and JioMart are added for specific client needs.',
  head: ['Platform', 'Support', 'What the AI handles'],
  rows: [
    ['Amazon Seller Central India', 'Native', 'Ads, listings, repricing, inventory, reports'],
    ['Flipkart Seller Hub', 'Native', 'Ads, listings, pricing, inventory'],
    ['Shopify', 'Native', 'Store data, recommendations, customer intelligence'],
    ['Meesho', 'On request', 'Catalogue, pricing and order data'],
    ['JioMart', 'On request', 'Catalogue and inventory sync'],
    ['MoEngage, WATI, Interakt', 'Connected', 'Repeat-purchase journeys via marketing automation'],
  ],
  note: ['Pair it with ', ['AI marketing automation', '/services/marketing-automation/'], ' to turn first orders into repeat orders.'],
}

export const WHO = {
  eyebrow: 'Who it’s for',
  h2: 'E-commerce AI for D2C brands and for manufacturers selling online',
  items: [
    { h: 'D2C & FMCG brands', bullets: ['50 to 2,000 SKUs across Amazon, Flipkart and Shopify', 'Ad spend growing faster than profit', 'Stock-outs on best sellers, dead stock on others'], link: 'AI for D2C & FMCG manufacturing →', href: '/industries/d2c-fmcg-manufacturing/' },
    { h: 'Manufacturers going online', bullets: ['Large catalogues to list quickly and accurately', 'Online prices that don’t undercut dealers', 'Stock shared between marketplaces and trade orders'], link: 'Revenue AI for manufacturers →', href: '/solutions/revenue-ai/' },
  ],
}

export const SETUP = {
  eyebrow: 'Setup',
  h2: 'How do we set up e-commerce AI?',
  p: 'Quick wins first, AI agents next, profit review every month.',
  steps: [
    ['Step 1', 'Marketplace audit', 'Account health, ad waste, listing gaps and margin per SKU.'],
    ['Step 2', 'Connect data', 'Seller APIs and reports for each marketplace, with the access you grant.'],
    ['Step 3', 'Quick wins', 'Pause wasted ad spend and fix the weakest top-selling listings.'],
    ['Step 4', 'AI agents live', 'Repricing, forecasting and review intelligence switched on.'],
    ['Monthly', 'Optimise', 'Profit review per SKU and new tests every month.'],
  ],
}

export const RESULTS = {
  eyebrow: 'Results',
  h2: 'Which e-commerce metrics do we improve?',
  p: 'A baseline is agreed in the audit; these six are reported every month.',
  items: [
    ['TACOS & ACOS', 'Ad spend against total and ad-driven sales'],
    ['Contribution margin per SKU', 'Profit after fees, ads, shipping, returns'],
    ['Buy Box share', 'How often you win the Buy Box'],
    ['Stock-out days', 'Days best sellers were unavailable'],
    ['Return rate', 'Returns by reason and SKU'],
    ['Conversion rate', 'Orders per session on each listing'],
  ],
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'E-commerce results from our clients',
  tag: 'D2C personal care',
  quote: 'Stratai.io has been our long-term partner, helping us scale from $1.5M to $5M in revenue over three years.',
  by: 'Mohan', byRole: 'Founder · Lakshmi Krishna Naturals',
  case: { tag: 'Case study · D2C e-commerce', h: 'E-commerce customer intelligence automation', href: '/case-studies/ai-ecommerce-customer-intelligence-automation/', link: 'Read the case study →' },
}

// An answer is a list of pieces: text, or [label, href] for a link.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'E-commerce AI: common questions',
  items: [
    { q: 'What is e-commerce AI?', a: ['E-commerce AI uses marketplace and store data to automate everyday seller decisions — ad bids, listings, prices, stock and returns — and to show profit per SKU.'] },
    { q: 'Which Indian marketplaces does StratAI support?', a: ['Our systems work natively with Amazon Seller Central India, Flipkart Seller Hub and Shopify, and integrate with Meesho and JioMart for specific client requirements.'] },
    { q: 'How does competitor repricing work without violating marketplace policies?', a: ['Repricing agents only suggest changes from competitor data. Nothing changes without your approval: you get a daily list of suggested prices and approve it in one click.'] },
    { q: 'What does inventory forecasting actually predict?', a: ['Using sales velocity, seasonality and supplier lead time, it predicts stock-out risk for each SKU over the next 21 days and alerts you when a SKU may run out within 7 days, with a draft reorder ready to approve.'] },
    { q: 'How many SKUs can the system handle?', a: ['Our systems have been tested with up to 10,000 SKUs across marketplaces. For brands with 50 to 2,000 SKUs, a full competitive scan runs every 4 to 6 hours.'] },
    { q: 'Do you manage Amazon PPC and Flipkart ads?', a: ['Yes. AI manages bids, keywords and budgets, and we review performance with you monthly against ACOS, TACOS and margin targets.'] },
    { q: 'Can AI write our Amazon listings and A+ content?', a: ['AI drafts titles, bullets, A+ content and backend keywords in your brand voice; your team reviews and approves before anything goes live.'] },
    { q: 'How much does e-commerce AI cost in India?', a: ['It depends on marketplaces, SKU count and which modules you need. The audit is free; setup and the monthly retainer are quoted after it.'] },
    { q: 'Is e-commerce AI only for D2C brands?', a: ['No. Manufacturers use it to list large catalogues, keep online prices aligned with dealer pricing and share stock between marketplaces and trade orders.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free audit',
  h2: 'See where your marketplace margin leaks',
  p: 'We review ads, listings, pricing and stock across your marketplaces and show the quickest margin wins.',
  label: 'Monthly online sales',
  options: ['Not sure yet', 'Under ₹10 lakh', '₹10–50 lakh', '₹50 lakh–2 Cr', 'Above ₹2 Cr'],
  companyLabel: 'Brand',
  checksLabel: 'Where you sell',
  checks: ['Amazon', 'Flipkart', 'Shopify', 'Meesho', 'JioMart', 'Other'],
}

export const GUIDES = {
  h2: 'Guides for e-commerce and D2C growth',
  items: [
    { tag: 'Shopify', t: 'Shopify AI automation in India', slug: 'shopify-ai-automation-india' },
    { tag: 'Revenue', t: 'AI use cases on the revenue side', slug: 'ai-use-cases-for-manufacturing-companies-revenue-side' },
    { tag: 'Planning', t: 'Production planning reimagined with AI', slug: 'ai-in-manufacturing-production-planning-reimagined-with-ai' },
    { tag: 'Search', t: 'GEO and AEO: getting found in AI search', slug: 'geo-aeo-manufacturing-ai-search' },
    { tag: 'Measure', t: 'How to measure AI success', slug: 'how-to-measure-ai-success-manufacturing' },
    { tag: 'Cost', t: 'What AI consulting costs in India', slug: 'ai-consulting-cost-for-manufacturing-india' },
  ],
}

export const OTHERS = {
  h2: 'Related services',
  links: [
    ['AI marketing automation', '/services/marketing-automation/'],
    ['Zoho CRM AI', '/services/zoho-crm-ai/'],
    ['AI strategy consulting', '/services/ai-strategy-consulting/'],
    ['Revenue AI', '/solutions/revenue-ai/'],
    ['Delivery AI', '/solutions/delivery-ai/'],
  ],
  back: ['← All AI services', '/services/'],
}
