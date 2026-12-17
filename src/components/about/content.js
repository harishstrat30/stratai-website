import { AUDIT_HREF } from '@/lib/nav'

// Copy for /about-us/, taken from "About — stratai.io about-us.pdf" (1 Dec 2026).
// The PDF's first page is an SEO spec (title, description, keyword map, fixes, structured data), not page content:
// see app/about-us/page.js.
// Left out because the PDF marks them [CONFIRM] (or shows a placeholder), so nothing here states them:
//  - the founding year (the "Founded" row, the FAQ "When was StratAI founded?", foundingDate in the structured data);
//  - the founding story paragraph (the PDF shows only a bracketed note asking for the founders' own words);
//  - Arvin's full surname (the PDF marks it [CONFIRM]; the owner gave only the initial on 2026-12-17, so the page says "Arvin M"). Palani's name
//    was changed to "Palaniappan SN" the same day at the owner's request (the card, the photo's alt text and the structured data all read it
//    from TEAM below);
//  - the Zoho Partner tier (the "Zoho Partner" card and "6 years" are claims the live site already makes; the structured data does
//    not list Zoho under memberOf);
//  - the "Press, awards, talks" placeholder card;
//  - the note asking whether each client is happy to be named (the names are the ones already on the site's case studies and logos).
// Not built: the PDF's recommendation to give each person their own author page.

export const PHONE_DISPLAY = '+91 89253 13148'
export const PHONE_TEL = 'tel:+918925313148'
export const WHATSAPP = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20book%20a%20free%20half-day%20AI%20audit.'
export const EMAIL = 'hello@stratai.io'
export const MAP_SRC = 'https://www.google.com/maps?q=Viya+Workspace+Phase-3+Saravanampatti+Coimbatore&ll=11.0786422,76.9995455&z=17&output=embed'
export const MAP_LINK = 'https://www.google.com/maps?cid=11204835657350253965'   // the office's Google listing (opens in Google Maps)

export const META = {
  title: 'About StratAI | Stratworks Consulting LLP, Team & Story',
  description: 'Meet the team behind StratAI (Stratworks Consulting LLP): founders, credentials, clients and how we build AI that manufacturers actually use.',
  updated: '1 December 2026',
  updatedISO: '2026-12-01',
}

const post = slug => `/blog/${slug}/`

export const HERO = {
  eyebrow: 'About StratAI',
  sub: 'About StratAI: the AI implementation partner for manufacturing firms in India, based in Coimbatore.',
  lead: 'StratAI is an AI consulting and implementation company run by Stratworks Consulting LLP in Coimbatore.',
  lead2: ' We design, build and implement AI Advantage Systems for mid-market manufacturers, measurable in the P&L within 6 months, and 90%+ of our clients stay with us.',
  maintained: 'Page maintained by the StratAI founding team',
}

// "StratAI at a glance": [label, value] or [label, value, href] for a link.
export const GLANCE = {
  h2: 'StratAI at a glance',
  rows: [
    ['Legal entity', 'Stratworks Consulting LLP'],
    ['Brand', 'StratAI™'],
    ['Headquarters', 'Saravanampatti, Coimbatore, Tamil Nadu'],
    ['Focus', 'AI implementation for mid-market manufacturers'],
    ['Partner status', 'Anthropic Registered Partner', '/claude-partner/'],
    ['Clients', '12+ on long-term retainer'],
    ['Retention', '90%+'],
  ],
}

export const STORY = {
  eyebrow: 'Our story',
  h2: 'Who is StratAI?',
  lead: 'StratAI is a Coimbatore-based team of strategy, technology and people specialists who help Indian manufacturers turn AI into results on the shop floor and in the P&L.',
  p: 'Today we work with textile mills, garment exporters, jewellery manufacturers, D2C brands and medical-device companies across India and with buying houses abroad.',
  believe: {
    h3: 'What we believe',
    items: [
      ['Outcomes, not experiments.', ' Every system is tied to one P&L line.'],
      ['Domain first, technology second.', ' We learn your process before choosing a model.'],
      ['Adoption is the product.', ' A system nobody uses has no value.'],
      ['Honest fit.', ' If we are not the right fit, we will tell you, and we will tell you who is.'],
    ],
  },
}

export const FIVE = {
  eyebrow: 'What makes AI work in manufacturing',
  h2: 'Why does AI succeed with StratAI when most implementations fail?',
  lead: 'AI implementation in manufacturing needs five things.',
  lead2: ' Most firms have one or two. We hold all five.',
  items: [
    ['Change management', 'AI does not replace processes; it changes behaviour. Implementation without change management produces systems that are never used.'],
    ['Understanding human behaviour', 'Who resists change and why. Who holds informal authority. How decisions get made on the ground, not how they are described in meetings.'],
    ['Understanding existing ERP', 'Your ERP was built to capture data, not to drive decisions. We know what data exists, where it lives, how clean it is and what it cannot tell you.'],
    ['Understanding manufacturing process', 'From raw material to finished goods. The process as it runs, not the SOP version, including the workarounds and the moments where decisions get made.'],
    ['Understanding what AI can do', 'What AI can reliably do for a manufacturer in production today and, equally important, what it cannot do yet.'],
  ],
  quote: 'We hold the knowledge at the intersection of all five. That is why our AI Advantage Systems show up in your P&L, and why most vendor implementations do not.',
}

export const LEVELS = {
  eyebrow: 'How we work',
  h2: 'AI consulting built for manufacturers: board to shop floor',
  p: ['We don’t just work with the CXO who signed the contract. We work with everyone who decides whether AI actually gets used. Read about ', ['horizontal relationships in AI consulting', post('ai-consulting-for-manufacturing-horizontal-relationships')], '.'],
  items: [
    ['Board / CXO', 'P&L language. Competitive advantage. Every system tied to a measurable outcome.'],
    ['Middle management', 'Operational reality. Systems that reduce burden. Adoption starts here.'],
    ['Shop floor', 'Where AI wins or dies. We observe, listen and build for how work actually happens.'],
  ],
  link: ['See our 5-stage engagement model →', '/engagement-model/'],
}

export const NUMBERS = {
  eyebrow: 'Results',
  h2: 'StratAI in numbers',
  items: [
    ['90%+', 'Client retention rate', 'The proof of how we work'],
    ['12+', 'Retainer clients', 'Long-term AI Advantage builds'],
    ['12+', 'AI use cases deployed', 'Running in production'],
    ['1 lakh+', 'Emails analysed', 'Precot intelligence programme'],
  ],
  lead: 'Our 90%+ client retention rate is not a marketing claim.',
  p: ' It comes from building relationships at every level of the business, delivering systems people use, and staying long enough for results to reach the P&L. ',
  link: ['Read what our clients say →', '/testimonials/'],
}

// The team: Palaniappan's card carries his full name with initials (Palaniappan SN), Arvin's card carries his first name and initial (Arvin M), Harish's full name. Photos live in /public/team with descriptive names; the alt text names the person and role.
export const TEAM = {
  eyebrow: 'The team',
  h2: 'Who leads StratAI?',
  p: 'Strategy, technology and people: the three skills AI in a factory needs, in one founding team.',
  members: [
    {
      key: 'palani', name: 'Palaniappan SN', role: 'Strategy & Growth · MBA, IIM Bangalore', photo: '/team/palani-stratai.webp', w: 401, h: 321, alt: 'Palaniappan SN, Strategy & Growth, StratAI',
      bio: 'Scales SMEs with strategic interventions; finds high-ROI opportunities and removes friction from growth.',
      tags: ['AI strategy', 'Growth', 'Use-case prioritisation'],
      linkedin: 'https://www.linkedin.com/in/palaniappan-sn-b10820108/',
    },
    {
      key: 'harish', name: 'Harish Kumaar Anandaraj', role: 'AI Tech Strategist · MS, University of South Wales', photo: '/team/harish-stratai.webp', w: 405, h: 397, alt: 'Harish Kumaar Anandaraj, AI Tech Strategist, StratAI',
      bio: 'Architects AI-powered automation and tech stacks; builds autonomous agent systems for e-commerce and manufacturing.',
      tags: ['AI agents', 'Claude', 'Zoho & automation'],
      linkedin: 'https://www.linkedin.com/in/harish-kumaar-anandaraj-341b5721/',
    },
    {
      key: 'arvin', name: 'Arvin M', role: 'People operations · MBA, IIM Trichy', photo: '/team/arvin-stratai.webp', w: 355, h: 309, alt: 'Arvin M, People operations, StratAI',
      bio: 'Champions people and culture change so the human side of AI transformation succeeds.',
      tags: ['Change management', 'Adoption', 'Operations'],
      linkedin: 'https://www.linkedin.com/in/arvinm/',
    },
  ],
}

export const CLIENTS = {
  eyebrow: 'Clients',
  h2: 'Who do we work with?',
  p: 'Mid-market manufacturers and growth brands across India.',
  // [name, what they do, logo file (the trimmed logos in /public/client-logos/trim), logo width, logo height]
  items: [
    ['Precot', 'Textile spinning', '/client-logos/trim/precot.webp', 342, 132],
    ['Compass Tex', 'Garment buying house', '/client-logos/trim/compass-tex.webp', 359, 43],
    ['Symphony Furnishings', 'Furnishings', '/client-logos/trim/symphony.webp', 204, 179],
    ['Padma Raj Jewellers', 'Gold manufacturing', '/client-logos/trim/padmaraj-jewellers.webp', 638, 150],
    ['B-Arm', 'Medical devices', '/client-logos/trim/b-arm.webp', 325, 108],
    ['Lakshmi Krishna Naturals', 'D2C personal care', '/client-logos/trim/lakshmi-krishna.webp', 297, 142],
    ['Kovai Pazhamudhir Nilayam', 'Retail', '/client-logos/trim/kovai-pazhamudhir-nilayam.webp', 184, 177],
  ],
  industryH: 'By industry:',
  industries: [
    ['textile spinning', '/industries/textile-spinning/'],
    ['garments', '/industries/garment-manufacturing/'],
    ['jewellery', '/industries/jewellery-manufacturing/'],
    ['D2C & FMCG', '/industries/d2c-fmcg-manufacturing/'],
    ['medical devices', '/industries/medical-devices/'],
  ],
}

export const CREDENTIALS = {
  eyebrow: 'Credentials',
  h2: 'Partnerships and credentials',
  items: [
    { mark: 'A', h3: 'Anthropic Registered Partner', p: 'Building Claude systems for manufacturers · ', link: ['More about the partnership', '/claude-partner/'], dark: true },
    { mark: 'Z', h3: 'Zoho Partner', p: '6 years of Zoho CRM implementations · ', link: ['Zoho CRM AI', '/services/zoho-crm-ai/'] },
  ],
}

export const WHERE = {
  eyebrow: 'Where we are',
  h2: 'Where is StratAI based?',
  lead: 'StratAI is based in Saravanampatti, Coimbatore,',
  lead2: ' close to the textile, garment, pump, foundry and jewellery clusters of Tamil Nadu.',
  p: 'We work on site in Coimbatore, Tirupur and Erode, with clients in Chennai, Bengaluru, Kochi and across India, and with buying houses abroad.',
  card: {
    name: 'StratAI — Stratworks Consulting LLP',
    address: 'Suite #P3A-025, Viya Workspace Phase 3, No. 4-5/2, Shri Maharishi Tech Park, Om Namasivaya Nagar, Thudiyalur Road, Saravanampatti, Coimbatore 641035, Tamil Nadu, India',
  },
}

// An answer is a list of pieces: text, or [label, href] for a link.
export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'About StratAI: common questions',
  items: [
    { q: 'Who owns StratAI?', a: ['StratAI™ is the brand of Stratworks Consulting LLP, based in Coimbatore, Tamil Nadu.'] },
    { q: 'Where is StratAI located?', a: ['Saravanampatti, Coimbatore 641035, Tamil Nadu, India. We serve manufacturers across India.'] },
    { q: 'What does StratAI do?', a: ['We design, build and implement AI Advantage Systems for mid-market manufacturers, covering quality, throughput, delivery, revenue and procurement. See ', ['our solutions', '/solutions/'], '.'] },
    { q: 'Is StratAI an Anthropic partner?', a: ['Yes. StratAI is an Anthropic Registered Partner. ', ['More about the partnership', '/claude-partner/'], '.'] },
    { q: 'Is StratAI related to Strats360, StratApps or Strategi?', a: ['No. StratAI (stratai.io) is run by Stratworks Consulting LLP, Coimbatore, and is not affiliated with Strats360 Technolabs, StratApps Solutions, Strategi Automation Solutions or other similarly named companies.'] },
    { q: 'Do you work outside manufacturing?', a: ['Our focus is mid-market manufacturing, plus D2C brands and distributors connected to it. We also work with services businesses on Zoho CRM.'] },
    { q: 'How do I start working with StratAI?', a: ['Book the ', ['free half-day AI audit', AUDIT_HREF], '. No fee, no commitment.'] },
  ],
}

export const AUDIT = {
  eyebrow: 'The next step',
  h2: 'Start with a conversation, not a pitch deck.',
  p: 'We spend the first half-day understanding your business. There is no fee and no commitment. If we are not the right fit, we will tell you, and we will tell you who is.',
  engage: ['How we engage →', '/engagement-model/'],
  notesLabel: 'What would you like to talk about?',
}

export const EXPLORE = {
  h2: 'Explore StratAI',
  items: [
    ['What we build', 'Five AI Advantage Systems →', '/solutions/'],
    ['How we build it', 'AI services →', '/services/'],
    ['Proof', 'Case studies →', '/case-studies/'],
    ['Learn', 'Knowledge Hub →', '/knowledge-hub/'],
  ],
}
