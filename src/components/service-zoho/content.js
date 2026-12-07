// Copy for /services/zoho-crm-ai/, taken from "Service — stratai.io services zoho-crm-ai.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data, internal links), not page content:
// see app/services/zoho-crm-ai/page.js.
// Left out or shortened because the PDF marks them [CONFIRM]:
//  - the Zoho Partner tier (the "Zoho Partner" tag and "6 years" are the claims the live page already makes), and the partner profile link;
//  - "Tally ledgers" in the migration card, and the ERP names (Tally, SAP B1) in the integrations table: it says "ERP" only;
//  - the FAQ "Can Zoho CRM capture IndiaMART leads automatically?" (IndiaMART and TradeIndia still appear in other sections, which
//    the PDF does not mark, so they need confirming too);
//  - the "Led by ... [Zoho certifications CONFIRM]" line under the proof section.
// The structured data does not say "Zoho Partner" (the spec: only once confirmed).

export const PHONE_DISPLAY = '+91 96009 71045'
export const PHONE_TEL = 'tel:+919600971045'
export const WHATSAPP = 'https://wa.me/919600971045?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20Zoho%20CRM%20audit.'

export const META = {
  title: 'Zoho CRM Implementation & AI Lead Scoring India | StratAI',
  description: 'Zoho CRM implementation, migration and integration with AI lead scoring and sales forecasting for manufacturers and distributors in India. Free CRM audit.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

const post = slug => `/blog/${slug}/`

export const HERO = {
  eyebrow: 'Service · Zoho CRM AI',
  sub: 'Zoho CRM implementation with AI lead scoring and sales forecasting for manufacturers and distributors in India.',
  intro: 'sets up, migrates and integrates Zoho CRM, then adds AI that tells your sales team which leads to call first and which deals are slipping',
  intro2: '— so the CRM becomes the place work happens, not a data-entry chore.',
  tags: ['Zoho Partner', '6 years of Zoho CRM implementations', 'Manufacturing · distribution · services', 'HubSpot on request'],
  reviewer: 'Harish Kumaar Anandaraj',
  reviewerRole: 'AI Tech Strategist',
  formEyebrow: 'Free Zoho CRM audit',
  formH: 'Find out why leads slip through your CRM',
  stats: [
    ['6 years', 'Implementing Zoho CRM in India'],
    ['1–100', 'AI score on every lead, every morning'],
    ['Weekly', 'Pipeline forecast with at-risk deals'],
    ['4–6 weeks', 'Standard implementation with AI'],
  ],
}

export const WHAT = {
  h2: 'What is Zoho CRM AI?',
  lead: 'Zoho CRM AI is Zoho CRM set up with artificial intelligence that scores leads, forecasts the pipeline and automates follow-up, so sales teams spend their time on buyers most likely to order.',
  p: 'For Indian manufacturers and distributors that means enquiries from IndiaMART, the website and WhatsApp land in one place, get scored, and get a next step automatically. Read ',
  link: ['Zoho CRM with AI in India', post('zoho-crm-ai-india')],
  card: {
    h3: 'Zoho Zia or a custom AI layer?',
    p1: 'Zia, Zoho’s built-in assistant, gives predictions and suggestions in supported editions. We switch it on and configure it first.',
    p2: 'A custom AI layer adds what Zia can’t see — ERP orders, WhatsApp chats, sample history, dealer data — for scoring and forecasting that fit a manufacturing sale.',
  },
}

export const SERVICES = {
  eyebrow: 'Zoho CRM services',
  h2: 'What do our Zoho CRM services include?',
  p: 'Everything from first setup to daily adoption — by one team that also builds the AI.',
  items: [
    { sample: 'blueprint', h: 'Zoho CRM implementation & setup', p: 'Modules, pipelines, Blueprint processes, workflows and roles set up around how your team really sells.', chips: ['Zoho CRM setup', 'Blueprint', 'Workflows'] },
    { sample: 'migration', h: 'Zoho CRM migration', p: 'Move from Excel, Salesforce or another CRM with clean, de-duplicated data and no lost history.', chips: ['Data migration', 'De-duplication', 'Field mapping'] },
    { sample: 'deluge', h: 'Customisation with Deluge', p: 'Custom modules, fields, Canvas layouts and Deluge scripts for dealer visits, sample requests, quotes and approvals.', chips: ['Deluge', 'Custom modules', 'Canvas'] },
    { sample: 'connected', h: 'Zoho CRM integrations', p: 'IndiaMART and TradeIndia leads, website forms, WhatsApp, ERP and Zoho Books connected so data flows without retyping.', chips: ['IndiaMART', 'WhatsApp', 'ERP sync'] },
    { sample: 'leadlist', h: 'AI lead scoring & forecasting', p: 'Every lead scored 1–100 each morning; a weekly pipeline forecast flags deals at risk of slipping.', chips: ['Lead scoring', 'Sales forecasting', 'Zia'] },
    { sample: 'adoption', h: 'Training, adoption & support', p: 'Role-based training, usage dashboards and monthly support so the CRM is used every day, not abandoned.', chips: ['CRM training', 'Adoption', 'Support'] },
  ],
}

export const SCORING = {
  eyebrow: 'AI lead scoring',
  h2: 'How does AI lead scoring work in Zoho CRM?',
  lead: ['Every new lead gets a score from 1 to 100 based on source, company size, job title, engagement history and industry match.', ' Your team sees a ranked list every morning.'],
  steps: ['Lead arrives from IndiaMART, website, WhatsApp or a trade show', 'AI scores it and assigns it to the right salesperson', 'Highest-probability leads sit at the top of tomorrow’s list'],
  sample: 'leadlist',
}

export const FORECAST = {
  eyebrow: 'Sales forecasting',
  h2: 'How does AI sales forecasting help Indian sales teams?',
  lead: ['The AI reads deal age, activity and your historical close rates to predict which deals close this month and which will slip.', ' Managers get a weekly forecast with deals flagged for action.'],
  steps: ['Pipeline checked every week', 'Deals with no recent activity flagged as at risk', 'Manager gets a short list to act on in the weekly review'],
  sample: 'forecast',
}

export const MANUFACTURERS = {
  eyebrow: 'For manufacturers & distributors',
  h2: 'How do manufacturers use Zoho CRM?',
  p: 'A B2B sale runs through enquiries, samples, quotes and dealers — not a shopping cart. We set Zoho CRM up for that.',
  items: [
    ['IndiaMART & TradeIndia lead capture', 'Leads flow into Zoho CRM instantly and are auto-assigned by product and region.'],
    ['Dealer & distributor management', 'Dealer records, orders, schemes and visit history in one place.'],
    ['Enquiry → sample → quote → order', 'A Blueprint process with approvals, so no quote is forgotten.'],
    ['Field sales visits', 'Check-ins, visit notes and follow-ups from the Zoho CRM mobile app.'],
    ['Trade-show leads', 'Scanned leads scored and nurtured automatically after the event.'],
    ['Order hand-off to ERP', 'Won deals create orders in your ERP without retyping.'],
  ],
  industryH: 'Zoho CRM for your industry:',
  industries: [
    ['Textile spinning', '/industries/textile-spinning/'],
    ['Garment manufacturing', '/industries/garment-manufacturing/'],
    ['Jewellery manufacturing', '/industries/jewellery-manufacturing/'],
    ['D2C & FMCG', '/industries/d2c-fmcg-manufacturing/'],
    ['Medical devices', '/industries/medical-devices/'],
  ],
}

export const INTEGRATIONS = {
  eyebrow: 'Integrations',
  h2: 'Which systems do we integrate with Zoho CRM?',
  p: 'The CRM is only as good as the data in it. These connections remove manual entry.',
  head: ['System', 'Role', 'What the integration does'],
  rows: [
    ['IndiaMART · TradeIndia', 'Lead capture', 'New enquiries create scored leads in seconds'],
    ['Website forms & ads', 'Lead capture', 'Source tracked for every lead'],
    ['WhatsApp (WATI / Interakt)', 'Messaging', 'Chats and templates logged against the contact'],
    ['ERP', 'Orders & invoices', 'Won deals become orders; dues visible to sales'],
    ['Zoho Books · Zoho One', 'Finance & suite', 'Quotes, invoices and payments in sync'],
    ['Shopify & marketplaces', 'Online orders', 'D2C customers and B2B accounts in one view'],
  ],
  note: ['Pair it with ', ['AI marketing automation', '/services/marketing-automation/'], ' for WhatsApp and email nurture, and read about ', ['ERP and AI integration', post('erp-ai-integration-manufacturing')], '.'],
}

export const TIMELINE = {
  eyebrow: 'Timeline',
  h2: 'How long does a Zoho CRM implementation take?',
  p: 'A standard implementation with AI scoring and automated follow-up takes 4 to 6 weeks. Custom ERP, WhatsApp or marketplace integrations add 1 to 2 weeks.',
  steps: [
    ['Week 1', 'Discovery', 'Sales process, data and users mapped'],
    ['Weeks 2–3', 'Configure & migrate', 'Modules, Blueprint, data import'],
    ['Week 4', 'Integrate', 'IndiaMART, website, WhatsApp'],
    ['Weeks 5–6', 'AI & training', 'Lead scoring, forecasting, team training'],
    ['After go-live', 'Support', 'Monthly adoption review and fixes'],
  ],
}

export const COMPARISON = {
  eyebrow: 'Comparison',
  h2: 'Zoho CRM vs HubSpot: which suits Indian manufacturers?',
  p: 'Both are good CRMs. For most B2B manufacturers in India, Zoho fits better on process depth and cost.',
  head: ['', 'Zoho CRM', 'HubSpot'],
  rows: [
    ['Best fit', 'B2B sales teams wanting one affordable suite', 'Marketing-led teams with content and inbound focus'],
    ['Suite', 'CRM, Books, Desk, Analytics and more', 'CRM plus Marketing, Sales and Service Hubs'],
    ['Customisation', 'Deep: Blueprint, Deluge, custom modules', 'Strong, with fewer low-level options'],
    ['India fit', 'Widely used in India, INR pricing', 'Used in India; costs grow with seats and hubs'],
    ['Our view', 'Default for most manufacturers we work with', 'We support it where a client already runs it'],
  ],
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'Zoho CRM results from our clients',
  tag: 'Furnishings · full Zoho migration + AI catalogue',
  quote: 'We’ve been working with StratAI for two years — they migrated our entire operations to Zoho and built us a searchable AI database for our fabric catalog.',
  by: 'Arun', byRole: 'Director · Symphony Furnishings',
  case: { tag: 'Case study · Symphony Furnishings', h: 'How Symphony moved its operations to Zoho and added AI', href: '/case-studies/symphony-furnishings-ai-transformation-case-study/', link: 'Read the story →' },
}

// An answer is a list of pieces: text, or [label, href] for a link.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Zoho CRM AI: common questions',
  items: [
    { q: 'Is StratAI a Zoho partner?', a: ['Yes. StratAI is a Zoho Partner with 6 years of Zoho CRM implementation experience across manufacturing, distribution, EdTech and services businesses in India.'] },
    { q: 'Does StratAI only work with Zoho CRM?', a: ['Zoho CRM is our primary expertise. We also work with HubSpot where a client already uses it.'] },
    { q: 'What does AI lead scoring look like in practice?', a: ['Every new lead gets a score from 1 to 100 based on source, company size, job title, engagement history and industry match. Your team sees a ranked list every morning, highest-probability leads first.'] },
    { q: 'How does pipeline forecasting help sales teams?', a: ['The AI analyses deal age, activity patterns and historical close rates to predict which deals will close this month and which may slip. Sales managers get a weekly forecast with specific deals flagged.'] },
    { q: 'How long does a Zoho CRM implementation take?', a: ['A standard implementation with AI scoring and automated follow-up takes 4 to 6 weeks. Custom integrations with ERP, WhatsApp or marketplaces add 1 to 2 weeks.'] },
    { q: 'How much does Zoho CRM implementation cost in India?', a: ['Zoho licences are billed by Zoho per user. Our implementation fee depends on users, modules, migration and integrations, and is quoted after the free audit.'] },
    { q: 'What is Zoho Zia and do we need more than Zia?', a: ['Zia is Zoho’s built-in AI assistant for predictions and suggestions. We configure Zia first and add a custom AI layer when scoring or forecasting needs data from outside the CRM, such as ERP orders or WhatsApp chats.'] },
    { q: 'Can you migrate us from Excel or another CRM?', a: ['Yes. We migrate from Excel, Salesforce and other CRMs, clean and de-duplicate the data, and keep history such as past deals and notes.'] },
    { q: 'Do you provide Zoho CRM training and support?', a: ['Yes. Every implementation includes role-based training, and we offer monthly support and adoption reviews after go-live.'] },
  ],
}

// The PDF shows "Current CRM" and "Sales users" with no options; these are plain starting points.
export const AUDIT = {
  eyebrow: 'Free CRM audit',
  h2: 'Get a CRM your team will actually use',
  p: 'We review your sales process, lead sources and current CRM, and show what to fix first.',
  label: 'Current CRM',
  options: ['No CRM yet', 'Excel / spreadsheets', 'Zoho CRM', 'HubSpot', 'Salesforce', 'Other'],
  select2Label: 'Sales users',
  select2Options: ['1–5', '6–20', '21–50', 'More than 50'],
}

export const GUIDES = {
  h2: 'Guides on CRM and AI for sales teams',
  items: [
    { tag: 'Zoho', t: 'Zoho CRM with AI in India', slug: 'zoho-crm-ai-india' },
    { tag: 'Revenue', t: 'AI use cases on the revenue side', slug: 'ai-use-cases-for-manufacturing-companies-revenue-side' },
    { tag: 'Case study', t: 'Symphony Furnishings’ AI transformation', slug: 'symphony-furnishings-ai-transformation-case-study' },
    { tag: 'ERP', t: 'ERP and AI integration in manufacturing', slug: 'erp-ai-integration-manufacturing' },
    { tag: 'Data', t: 'Manufacturing data capture for AI', slug: 'manufacturing-data-capture-ai-transformation' },
    { tag: 'Decisions', t: 'How AI consulting improves decision-making', slug: 'ai-consulting-services-decision-making-manufacturing' },
  ],
}

export const OTHERS = {
  h2: 'Related services',
  links: [
    ['AI marketing automation', '/services/marketing-automation/'],
    ['E-commerce AI', '/services/ecommerce-ai/'],
    ['AI strategy consulting', '/services/ai-strategy-consulting/'],
    ['Revenue AI', '/solutions/revenue-ai/'],
  ],
  back: ['← All AI services', '/services/'],
}
