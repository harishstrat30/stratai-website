// One source for the site menu: the header (desktop and mobile), the footer and the hub pages all read this.
// Structure follows "StratAI Menu Structure" (Nov 2026); every address ends with a closing slash, as the
// "StratAI 301 Redirect Sheet" asks (the `match` prefixes below are the exception: they are compared without it).

export const PHONE_DISPLAY = '+91 96009 71045'
export const PHONE_TEL = 'tel:+919600971045'
export const EMAIL = 'harish@stratai.io'
export const WHATSAPP_HREF = 'https://wa.me/919600971045?text=Hi%20StratAI%2C%20I%20would%20like%20to%20know%20more%20about%20AI%20Advantage%20Systems.'
export const AUDIT_HREF = '/free-ai-audit/'

export const SOLUTIONS = [
  { abbr: 'QAS', slug: 'quality-ai',      name: 'Quality AI',      desc: 'Cut rejection rates and protect margins with AI defect detection' },
  { abbr: 'TAS', slug: 'throughput-ai',   name: 'Throughput AI',   desc: 'More output without proportional cost, with predictive maintenance' },
  { abbr: 'DAS', slug: 'delivery-ai',     name: 'Delivery AI',     desc: 'Fewer delays and better on-time delivery' },
  { abbr: 'RAS', slug: 'revenue-ai',      name: 'Revenue AI',      desc: 'More leads, conversions and revenue' },
  { abbr: 'PAS', slug: 'procurement-ai',  name: 'Procurement AI',  desc: 'Lower purchase cost and smarter sourcing' },
]

export const INDUSTRIES = [
  { slug: 'textile-spinning',          name: 'Textile Spinning',          desc: 'Spinning, cotton and value-added textiles' },
  { slug: 'garment-manufacturing',     name: 'Garment Manufacturing',     desc: 'Buying houses and contract factories in Tirupur and beyond' },
  { slug: 'jewellery-manufacturing',   name: 'Jewellery Manufacturing',   desc: 'Catalogue and order intelligence for gold manufacturers' },
  { slug: 'd2c-fmcg-manufacturing',    name: 'D2C & FMCG Manufacturing',  desc: 'Personal care, cold-pressed oils and consumer brands' },
  { slug: 'medical-devices',           name: 'Medical Devices',           desc: 'Consumer medical device makers' },
]

export const SERVICE_GROUPS = [
  {
    label: 'For manufacturers',
    items: [
      { slug: 'ai-strategy-consulting', name: 'AI Strategy Consulting', desc: 'Roadmap, audit and ROI analysis' },
      { slug: 'zoho-crm-ai',            name: 'Zoho CRM AI',            desc: 'AI lead scoring, forecasting and automated outreach' },
    ],
  },
  {
    label: 'For D2C & growth brands',
    items: [
      { slug: 'marketing-automation', name: 'Marketing Automation', desc: 'MoEngage, WATI, Interakt and Shopify' },
      { slug: 'ecommerce-ai',         name: 'E-commerce AI',        desc: 'Ads, inventory forecasting and repricing on Amazon, Flipkart and Shopify' },
    ],
  },
]
export const SERVICES = SERVICE_GROUPS.flatMap(g => g.items)

export const CLAUDE_ZONE = [
  { href: '/claude-solutions/',      name: 'Claude Solutions',      desc: 'Ready-to-deploy Claude agents for manufacturing, sales, finance and e-commerce' },
  { href: '/claude-implementation/', name: 'Claude Implementation', desc: 'Enterprise Claude deployment on your systems and data' },
  { href: '/claude-training/',       name: 'Claude Training',       desc: 'Claude AI workshops and upskilling for your teams' },
  { href: '/claude-partner/',        name: 'Claude Partner',        desc: "Official member of Anthropic's Claude Partner Network" },
]

export const HOW_WE_WORK = [
  { n: '01', href: '/free-ai-audit/',                      name: 'Free AI Audit',           desc: 'Half a day, no fee: 3–5 use cases ranked by P&L impact' },
  { n: '02', href: '/engagement-model/#deep-dive',         name: '1-Month Deep Dive',       desc: 'Processes, data, systems and people, ending in a full roadmap' },
  { n: '03', href: '/engagement-model/#prioritisation',    name: 'Management Prioritisation', desc: 'Agree what to build first and the P&L targets' },
  { n: '04', href: '/engagement-model/#build-retainer',    name: 'Build & Retainer',        desc: 'Design, build, test on real data and roll out with your teams' },
  { n: '05', href: '/engagement-model/#measure-expand',    name: 'Measure & Expand',        desc: 'Track P&L impact, then add the next system' },
]

export const RESOURCES = {
  learn: [
    { href: '/blog/', name: 'Blog', desc: 'AI in manufacturing, explained plainly' },
  ],
  company: [
    { href: '/about-us/', name: 'About StratAI', desc: 'Who we are, based in Coimbatore' },
    { href: '/contact/', name: 'Contact',       desc: 'Call, email or WhatsApp us' },
  ],
}

// Top-level menu, in order. `match` decides which item is highlighted for the current page.
export const TOP_MENU = [
  { key: 'solutions',   label: 'Solutions',   href: '/solutions/',       menu: true, match: ['/solutions'] },
  { key: 'industries',  label: 'Industries',  href: '/industries/',      menu: true, match: ['/industries'] },
  { key: 'services',    label: 'Services',    href: '/services/',        menu: true, match: ['/services'] },
  { key: 'claude-zone', label: 'Claude Zone', href: '/claude-solutions/', menu: true, dot: true, match: ['/claude-solutions', '/claude-implementation', '/claude-training', '/claude-partner'] },
  { key: 'case-studies', label: 'Case Studies', href: '/case-studies/', match: ['/case-studies'] },
  { key: 'how-we-work', label: 'How We Work', href: '/engagement-model/', menu: true, match: ['/engagement-model', '/free-ai-audit'] },
  { key: 'resources',   label: 'Knowledge Hub', href: '/knowledge-hub/',   menu: true, match: ['/knowledge-hub', '/blog', '/about-us', '/contact'] },
]

// Page addresses end with a closing slash (/blog/ai-post/), the `match` prefixes do not, so compare without it.
export function isActivePath(pathname, match = []) {
  const path = (pathname || '/').replace(/\/+$/, '') || '/'
  return match.some(m => path === m || path.startsWith(m + '/'))
}
