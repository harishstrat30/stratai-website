import { INDUSTRIES } from './nav'

// Content for the five industry pages (/industries/{slug}). The one-line descriptions come from the menu structure;
// the case study facts are copied from the case studies themselves. DRAFT copy: please review before publishing.

export const INDUSTRY_PAGES = {
  'textile-spinning': {
    heading: 'AI for textile spinning mills',
    lead: 'Spinning, cotton and value-added textiles. In a spinning mill, output per shift, yarn quality and the price paid for cotton sit directly on the P&L, which is where our AI Advantage Systems are aimed.',
    solutions: ['throughput-ai', 'quality-ai', 'procurement-ai'],
    cases: [],
    note: 'Textile spinning and cotton value-added manufacturing is on our client list (Precot).',
    // Precot has no case study of its own yet; its deployments are described on the Registered Partner page, so that is where this links.
    work: {
      href: '/claude-partner/',
      kicker: 'PRECOT LIMITED',
      title: 'AI in production at a listed cotton spinning company',
      text: 'Email intelligence across 1L+ emails, Procurement AI with a ₹1 Crore annual saving identified, and an SAP HANA chatbot across 17 SAP modules.',
      cta: 'See the Precot deployment →',
    },
    // Posts that cover the same ground: downtime and maintenance (Throughput AI), rejections and quality (Quality AI), SAP and ERP data.
    posts: [
      'ai-predictive-maintenance-in-manufacturing-explained',
      'ai-defect-detection-quality-control-manufacturing-india',
      'ai-agentic-systems-sap-erp-manufacturing-shop-floor',
    ],
    seoDesc: 'AI for textile spinning and cotton value-added manufacturers: Throughput, Quality and Procurement AI built to move your P&L. StratAI, Coimbatore.',
  },
  'garment-manufacturing': {
    heading: 'AI for garment manufacturers and buying houses',
    lead: 'Buying houses and contract factories in Tirupur and beyond. The work that slows a garment business down is often manual: measuring, recording and retyping data between QC, merchandising and systems.',
    solutions: ['quality-ai', 'delivery-ai', 'throughput-ai'],
    cases: ['tirupur-buying-house-ai-shop-floor-pl-impact'],
    note: 'In our Tirupur case study, voice QC measurement took per-piece measurement time from 3:45 to 1:45, measured at Month 4.',
    seoDesc: 'AI for garment manufacturing and buying houses in Tirupur: voice QC, document intelligence and Quality, Delivery and Throughput AI. StratAI case study included.',
  },
  'jewellery-manufacturing': {
    heading: 'AI for jewellery manufacturers',
    lead: 'Catalogue and order intelligence for gold manufacturers. A catalogue of tens of thousands of designs, managed through PDF printouts and WhatsApp messages, is a search and planning problem that AI can take over.',
    solutions: ['delivery-ai', 'revenue-ai'],
    cases: ['jewellery-manufacturer-ai-catalogue-order-intelligence'],
    note: 'Our jewellery case study covers a 64,000-design catalogue; the engagement is in progress.',
    seoDesc: 'AI catalogue and order intelligence for jewellery manufacturers: faster design search, order-to-production planning and Delivery and Revenue AI. StratAI case study included.',
  },
  'd2c-fmcg-manufacturing': {
    heading: 'AI for D2C and FMCG manufacturers',
    lead: 'Personal care, cold-pressed oils and consumer brands. Selling across a website, marketplaces and WhatsApp means customer data and follow-ups end up scattered, which is where AI customer intelligence and automation pay off.',
    solutions: ['revenue-ai', 'delivery-ai', 'procurement-ai'],
    cases: ['ai-ecommerce-customer-intelligence-automation'],
    // Text and links: a string is text, [label, href] is a link.
    note: ['For D2C and growth brands we also offer ', ['AI marketing automation', '/services/marketing-automation/'], ' and ', ['e-commerce AI for Amazon and Flipkart', '/services/ecommerce-ai/'], '.'],
    seoDesc: 'AI for D2C and FMCG manufacturers: customer intelligence, WhatsApp automation, marketing automation and e-commerce AI. StratAI case study included.',
  },
  'medical-devices': {
    heading: 'AI for consumer medical device makers',
    lead: 'Consumer medical device makers selling across several marketplaces need one view of demand, procurement and priorities. We build AI-first workflows around the questions the business actually has to answer.',
    solutions: ['procurement-ai', 'delivery-ai'],
    cases: ['domain-first-principle-ai-transformation'],
    note: 'In our consumer medical devices case study, several marketplaces were unified into one AI planning engine; the engagement is in progress.',
    seoDesc: 'AI for consumer medical device makers: procurement AI, planning across marketplaces and domain-first AI transformation. StratAI case study included.',
  },
}

export function industriesForSolution(solutionSlug) {
  return INDUSTRIES.filter(i => INDUSTRY_PAGES[i.slug]?.solutions.includes(solutionSlug))
}
