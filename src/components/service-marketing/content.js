// Copy for /services/marketing-automation/, taken from "Service — stratai.io services marketing-automation.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data, internal links), not page content:
// see app/services/marketing-automation/page.js.
// Left out because the PDF marks them [CONFIRM]: "Zoho Campaigns" as a platform, and the "Led by ..." line under the proof section.
// Platform names are shown as plain text, with no logos (the spec says logos only where each vendor's brand rules allow).

export const PHONE_DISPLAY = '+91 96009 71045'
export const PHONE_TEL = 'tel:+919600971045'
export const WHATSAPP = 'https://wa.me/919600971045?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20marketing%20automation%20audit.'

export const META = {
  title: 'AI Marketing Automation: WhatsApp, Email & Shopify | StratAI',
  description: 'Marketing automation services in India: WhatsApp, email and SMS journeys on MoEngage, WATI, Interakt, Shopify and Zoho, personalised with AI. Free audit.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

const post = slug => `/blog/${slug}/`

export const HERO = {
  eyebrow: 'Service · AI marketing automation',
  sub: 'AI marketing automation services for D2C brands and manufacturers in India — WhatsApp, email, SMS and Shopify.',
  intro: 'builds automated customer journeys that send the right WhatsApp, email or SMS to each customer at the right moment',
  intro2: '— cart reminders, reorders, win-backs, dealer updates — and uses AI to decide who gets what, and when.',
  platformsH: 'Platforms we implement and connect:',
  platforms: ['MoEngage', 'WATI', 'Interakt', 'Shopify', 'Zoho CRM'],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  formEyebrow: 'Free marketing automation audit',
  formH: 'Find the journeys losing you repeat revenue',
}

export const WHAT = {
  h2: 'What is AI marketing automation?',
  lead: 'AI marketing automation is software that sends personalised messages to each customer automatically when they take — or don’t take — an action, and uses AI to choose the audience, message, channel and timing.',
  p: 'For an Indian brand that usually means WhatsApp first, then email and SMS, all connected to your store or CRM so every message knows what the customer bought and when.',
  compareH: 'How is it different from regular campaigns?',
  head: ['', 'Regular campaign', 'AI marketing automation'],
  rows: [
    ['Who gets it', 'A whole list or segment', 'Each customer, based on what they did'],
    ['When it’s sent', 'On a date you schedule', 'The moment a trigger happens'],
    ['Message', 'Same for everyone', 'Personalised product, offer, language'],
    ['Channel', 'One channel', 'WhatsApp, email, SMS — whichever works for that customer'],
    ['Effort', 'Built by hand every time', 'Runs on its own; you improve it monthly'],
  ],
}

export const JOURNEYS = {
  eyebrow: 'Journeys',
  h2: 'Which marketing journeys do we automate?',
  p: 'Eight journeys cover most of the repeat revenue for D2C brands and manufacturers. Most brands start with the first five.',
  explain: ['Every journey is a chain of trigger, wait, condition and message.', ' Example: a shopper leaves a cart → after 1 hour, if still unpaid, a WhatsApp reminder → after 24 hours, an email with an offer → for COD orders, an SMS nudge to pay online. If the customer buys at any step, the journey stops.'],
  items: [
    { h: 'Welcome series', trigger: 'New subscriber or first order', channel: 'WhatsApp + email', goal: 'Turn a first-time buyer into a second order' },
    { h: 'Abandoned cart recovery', trigger: 'Cart or checkout left without paying', channel: 'WhatsApp → email → SMS', goal: 'Recover sales you already paid ads to get' },
    { h: 'COD to prepaid & RTO reduction', trigger: 'Cash-on-delivery order placed', channel: 'WhatsApp confirmation + prepaid offer', goal: 'Fewer fake orders and returned parcels' },
    { h: 'Post-purchase & reviews', trigger: 'Order delivered', channel: 'WhatsApp + email', goal: 'Usage tips, reviews and referrals' },
    { h: 'Replenishment & reorder reminders', trigger: 'Product likely running out', channel: 'WhatsApp', goal: 'Repeat purchase on time, every time' },
    { h: 'Win-back campaigns', trigger: 'No order for 60–90 days', channel: 'Email + WhatsApp offer', goal: 'Bring lapsed customers back before they churn' },
    { h: 'B2B lead nurturing', trigger: 'Enquiry, trade-show scan or catalogue request', channel: 'Email drip + WhatsApp', goal: 'Warm leads until sales can close them' },
    { h: 'Dealer & distributor engagement', trigger: 'Stock low, new range, scheme launch', channel: 'WhatsApp catalogue + broadcast', goal: 'Faster reorders from your channel partners' },
  ],
}

export const CHANNELS = {
  eyebrow: 'Channels',
  h2: 'Which channels does omnichannel marketing automation cover?',
  p: 'Five channels, one customer view. Each customer gets one message at a time, on the channel they actually read — WhatsApp first for most Indian buyers.',
  whatsapp: {
    kicker: 'Channel 01 · Highest read rate',
    h3: 'WhatsApp marketing automation',
    lead: ['Automated messages through the ', 'official WhatsApp Business API', ' — reorder reminders, cart nudges, order updates and catalogues customers can buy from in one tap.'],
    bullets: ['Meta-approved templates and verified business profile', 'Catalogues and click-to-buy inside the chat', '24-hour service window for replies and support'],
    chips: ['Reorders', 'Cart recovery', 'Order updates', 'Dealer catalogues'],
  },
  others: [
    { kicker: 'Channel 02', h3: 'Email marketing automation', p: 'Drip campaigns, newsletters and lifecycle emails with authenticated sending, so they land in the inbox — not spam.', chips: ['Drip campaigns', 'Newsletters', 'B2B nurture'], visual: 'email' },
    { kicker: 'Channel 03', h3: 'SMS marketing automation', p: 'Transactional and promotional SMS on TRAI DLT-registered templates — ideal for COD confirmations and short nudges.', chips: ['COD to prepaid', 'Delivery alerts', 'Offers'], visual: 'sms' },
    { kicker: 'Channel 04', h3: 'Push & in-app messages', p: 'App and browser notifications orchestrated in MoEngage with WhatsApp and email, so nobody gets the same offer three times.', chips: ['Back in stock', 'Price drop', 'App re-engagement'], visual: 'push' },
    { kicker: 'Channel 05 · AI', h3: 'WhatsApp chatbot with AI', p: 'An assistant built on Claude that answers product, order and dealer questions on WhatsApp, and hands over to your team when it isn’t sure.', chips: ['Order status', 'Product questions', 'Dealer quotes'], visual: 'bot', highlight: true },
  ],
  banner: { b: 'Not sure which channel to start with?', t: 'We check your opt-ins and read rates in the free audit.', cta: 'Get my channel plan' },
}

export const PLATFORMS = {
  eyebrow: 'Platforms',
  h2: 'Which marketing automation platforms do we implement?',
  p: 'We work in the tools you already pay for, or set up the right stack for your size — then connect them into a single customer view.',
  head: ['Platform', 'Role in the stack', 'What we set up'],
  rows: [
    ['MoEngage', 'Lifecycle orchestration across channels', 'Journeys, segments, push and in-app, analytics'],
    ['WATI', 'WhatsApp Business API', 'Templates, broadcasts, chatbot, shared team inbox'],
    ['Interakt', 'WhatsApp commerce', 'Catalogue, order notifications, COD confirmation'],
    ['Shopify', 'Store and order data', 'Events for cart, checkout, order, delivery'],
    ['Zoho CRM', 'B2B pipeline and dealers', 'Lead nurture, dealer records, sales hand-off'],
  ],
  note: ['Already on another tool? We assess it in the free audit before recommending any change. See ', ['Shopify AI automation in India', post('shopify-ai-automation-india')], ' and ', ['Zoho CRM implementation', '/services/zoho-crm-ai/'], '.'],
}

export const AI = {
  eyebrow: 'The AI layer',
  h2: 'Where does AI improve marketing automation?',
  p: 'Automation sends messages. AI decides which customer gets which message, on which channel, at what time.',
  items: [
    ['Customer segmentation & RFM analysis', 'Groups customers by recency, frequency and value so champions, at-risk and lapsed buyers get different journeys.'],
    ['Predictive send time', 'Learns when each customer usually reads, so messages arrive when they are opened.'],
    ['Churn & reorder prediction', 'Flags customers likely to lapse or run out, and starts the right journey early.'],
    ['Personalised recommendations', 'Picks products from purchase history and browsing for each message.'],
    ['AI-written message variants', 'Drafts and tests copy in English and regional languages for your team to approve.'],
    ['Single customer view', 'Joins Shopify, WhatsApp, email and CRM data into one profile per customer.'],
  ],
}

export const WHO = {
  eyebrow: 'Who it’s for',
  h2: 'Marketing automation for D2C brands and for manufacturers',
  p: 'Same engine, different journeys.',
  items: [
    { h: 'D2C & FMCG brands', bullets: ['Shopify and marketplace order data', 'Cart recovery, COD-to-prepaid, RTO reduction', 'Replenishment reminders and loyalty', 'WhatsApp-first, email and SMS as backup'], link: 'AI for D2C & FMCG manufacturing →', href: '/industries/d2c-fmcg-manufacturing/' },
    { h: 'B2B manufacturers', bullets: ['Zoho CRM leads, dealers and distributors', 'Enquiry and trade-show lead nurturing', 'WhatsApp catalogue sharing and scheme launches', 'Reorder reminders for channel partners'], link: 'Revenue AI for manufacturers →', href: '/solutions/revenue-ai/' },
  ],
}

export const SETUP = {
  eyebrow: 'Setup',
  h2: 'How do we set up marketing automation?',
  p: 'First journeys go live in 3–4 weeks; AI personalisation adds about 2 more.',
  steps: [
    ['Week 1', 'Audit & consent check', 'Review data, tools, opt-ins and current campaigns.'],
    ['Week 1–2', 'Single customer view', 'Connect Shopify, WhatsApp, email and CRM events.'],
    ['Week 2–4', 'First 5–8 journeys live', 'Welcome, cart, post-purchase, reorder, win-back.'],
    ['Week 5–6', 'AI personalisation', 'Segments, send-time and recommendations switched on.'],
    ['Monthly', 'Optimise on retainer', 'A/B tests, new journeys and a monthly revenue report.'],
  ],
}

export const RESULTS = {
  eyebrow: 'Results',
  h2: 'How do we measure marketing automation results?',
  p: 'We agree a baseline in week 1 and report these numbers every month.',
  rows: [
    ['Cart recovery rate', 'Share of abandoned carts that convert after the journey'],
    ['Repeat purchase rate', 'Customers who order again within 90 days'],
    ['Revenue from owned channels', 'Sales attributed to WhatsApp, email and SMS'],
    ['Read, click and block rates', 'Health of each channel and template'],
    ['Opt-out rate', 'Signal that frequency or relevance needs fixing'],
    ['Hours saved', 'Manual campaign work removed each month'],
  ],
}

export const COMPLIANCE = {
  eyebrow: 'Compliance',
  h2: 'Is it compliant and spam-safe?',
  items: [
    ['Consent first:', ' opt-in capture and records aligned with India’s Digital Personal Data Protection Act, 2023.'],
    ['WhatsApp:', ' official Business API, Meta-approved templates, opt-out in every promotional flow.'],
    ['SMS:', ' sender IDs and templates registered on TRAI DLT.'],
    ['Email:', ' SPF, DKIM and DMARC set up; one-click unsubscribe.'],
    ['Frequency caps:', ' one customer, one message at a time across channels.'],
  ],
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'Marketing automation results from our clients',
  tag: 'D2C personal care · long-term retainer',
  quote: 'Stratai.io has been our long-term partner, helping us scale from $1.5M to $5M in revenue over three years.',
  by: 'Mohan', byRole: 'Founder · Lakshmi Krishna Naturals',
  case: { tag: 'Case study · D2C e-commerce', h: 'E-commerce customer intelligence automation', href: '/case-studies/ai-ecommerce-customer-intelligence-automation/', link: 'Read the case study →' },
}

// An answer is a list of pieces: text, or [label, href] for a link.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Marketing automation: common questions',
  items: [
    { q: 'What are marketing automation services?', a: ['Marketing automation services set up and run the tools and customer journeys that send messages automatically — on WhatsApp, email, SMS and push — based on what each customer does. StratAI designs the journeys, connects the data and improves them monthly.'] },
    { q: 'What is WhatsApp marketing automation?', a: ['It is sending automated, personalised WhatsApp messages — cart reminders, order updates, reorders, offers — through the official WhatsApp Business API, triggered by customer behaviour instead of manual broadcasts.'] },
    { q: 'Which marketing automation platforms do you work with?', a: ['Our standard stack is MoEngage for lifecycle orchestration, WATI and Interakt for the WhatsApp Business API, Shopify for store data and Zoho CRM for B2B pipelines. We connect them into a single customer view.'] },
    { q: 'MoEngage, WATI or Interakt — which should we use?', a: ['WATI and Interakt cover WhatsApp well for smaller brands; MoEngage suits brands running several channels and an app. We recommend based on your volume, channels and budget in the free audit.'] },
    { q: 'How much does marketing automation cost in India?', a: ['Cost depends on the platforms, message volume and number of journeys. Platform and WhatsApp conversation fees are billed by the vendors; our setup and retainer are quoted after the free audit.'] },
    { q: 'How long does marketing automation take to set up?', a: ['A foundation of 5–8 triggered journeys — welcome, cart, post-purchase, reorder, win-back — goes live in 3–4 weeks. AI personalisation and predictive sending take about 2 weeks more.'] },
    { q: 'Do we need the WhatsApp Business API?', a: ['For automation at scale, yes. The WhatsApp Business app cannot run triggered journeys. We help with API access through a provider such as WATI or Interakt and template approval.'] },
    { q: 'Can B2B manufacturers use marketing automation?', a: ['Yes. Manufacturers use it to nurture enquiries and trade-show leads, share catalogues with dealers on WhatsApp and send reorder reminders to distributors, usually connected to Zoho CRM.'] },
    { q: 'Will automated messages feel like spam?', a: ['Not when they are triggered by the customer’s own actions, capped in frequency and easy to opt out of. We track block and opt-out rates monthly and fix any journey that annoys customers.'] },
    { q: 'Is marketing automation compliant with Indian data law?', a: ['We set up consent capture and records in line with the Digital Personal Data Protection Act, 2023, use registered SMS templates on TRAI DLT and Meta-approved WhatsApp templates.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'Free audit',
  h2: 'See which journeys you’re missing',
  p: 'We review your store, WhatsApp, email and CRM setup and show the journeys that would bring back the most revenue first.',
  label: 'Business type',
  options: ['D2C / FMCG brand', 'B2B manufacturer', 'Marketplace seller', 'Other'],
  companyLabel: 'Brand / company',
  checksLabel: 'Tools you use today',
  checks: ['Shopify', 'MoEngage', 'WATI', 'Interakt', 'Zoho CRM', 'None yet'],
}

export const GUIDES = {
  h2: 'Guides on marketing automation and AI for revenue',
  items: [
    { tag: 'Shopify', t: 'Shopify AI automation in India', slug: 'shopify-ai-automation-india' },
    { tag: 'Revenue', t: 'AI use cases on the revenue side', slug: 'ai-use-cases-for-manufacturing-companies-revenue-side' },
    { tag: 'CRM', t: 'Zoho CRM with AI in India', slug: 'zoho-crm-ai-india' },
    { tag: 'Content', t: 'A content engine framework for manufacturers', slug: 'content-engine-manufacturing-chatgpt-framework' },
    { tag: 'Search', t: 'GEO and AEO: getting found in AI search', slug: 'geo-aeo-manufacturing-ai-search' },
    { tag: 'Case study', t: 'Symphony Furnishings’ AI transformation', slug: 'symphony-furnishings-ai-transformation-case-study' },
  ],
}

export const OTHERS = {
  h2: 'Related services',
  links: [
    ['E-commerce AI for Amazon and Flipkart', '/services/ecommerce-ai/'],
    ['Zoho CRM AI', '/services/zoho-crm-ai/'],
    ['AI strategy consulting', '/services/ai-strategy-consulting/'],
    ['Revenue AI', '/solutions/revenue-ai/'],
  ],
  back: ['← All AI services', '/services/'],
}
