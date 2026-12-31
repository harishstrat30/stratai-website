// One source for the site menu: the header (desktop and mobile), the footer and the hub pages all read this.
// Structure follows "StratAI Menu Structure" (Nov 2026); every address ends with a closing slash, as the
// "StratAI 301 Redirect Sheet" asks (the `match` prefixes below are the exception: they are compared without it).

export const PHONE_DISPLAY = '+91 89253 13148'
export const PHONE_TEL = 'tel:+918925313148'
export const EMAIL = 'hello@stratai.io'
export const WHATSAPP_HREF = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20know%20more%20about%20AI%20Advantage%20Systems.'
// StratAI company page on LinkedIn (footer icon; the round floating buttons were taken off on 2026-12-17, only WhatsApp floats). Address given by the owner on 2026-12-15.
export const LINKEDIN_HREF = 'https://www.linkedin.com/company/strataiio/posts/?feedView=all'
// StratAI profile on Instagram (footer icon). Given by the owner on 2026-12-15; the "?bqrl=" part of the
// pasted link is only a share-tracking tag, so it is left off.
export const INSTAGRAM_HREF = 'https://www.instagram.com/stratai.io/'
// StratAI channel on YouTube (footer icon). Given by the owner on 2026-12-17.
export const YOUTUBE_HREF = 'https://www.youtube.com/@strat_ai'
// Every "Book your free AI audit" button goes to the booking form on the free audit page (2026-12-08). That page keeps its address,
// so the visitors and rankings it already has are not lost.
export const AUDIT_HREF = '/free-ai-audit/#audit'

export const SOLUTIONS = [
  { abbr: 'QAS', slug: 'quality-ai',      name: 'Quality AI',      desc: 'Cut rejection rates and protect margins with AI defect detection' },
  { abbr: 'TAS', slug: 'throughput-ai',   name: 'Throughput AI',   desc: 'More output without proportional cost, with predictive maintenance' },
  { abbr: 'DAS', slug: 'delivery-ai',     name: 'Delivery AI',     desc: 'Fewer delays and better on-time delivery' },
  { abbr: 'RAS', slug: 'revenue-ai',      name: 'Revenue AI',      desc: 'More leads, conversions and revenue' },
  { abbr: 'PAS', slug: 'procurement-ai',  name: 'Procurement AI',  desc: 'Lower purchase cost and smarter sourcing' },
  // Added 2026-12-22 (owner's mockup): a fixed page, not one of the five AI Advantage Systems, so it is NOT in SOLUTION_ORDER (src/lib/solutionsData.js);
  // the page is src/app/solutions/engineering-drawing-ai/ and the sitemap lists it by hand. "EDA" is the menu badge, like QAS and TAS.
  { abbr: 'EDA', slug: 'engineering-drawing-ai', name: 'Engineering Drawing AI', desc: 'Turn 2D drawings into 3D models, BOMs and quotes' },
]

export const INDUSTRIES = [
  { slug: 'textile-spinning',          name: 'Textile Spinning',          desc: 'Spinning, cotton and value-added textiles' },
  { slug: 'garment-manufacturing',     name: 'Garment Manufacturing',     desc: 'Buying houses and contract factories in Tirupur and beyond' },
  { slug: 'jewellery-manufacturing',   name: 'Jewellery Manufacturing',   desc: 'Catalogue and order intelligence for gold manufacturers' },
  { slug: 'd2c-fmcg-manufacturing',    name: 'D2C & FMCG Manufacturing',  desc: 'Personal care, cold-pressed oils and consumer brands' },
  { slug: 'medical-devices',           name: 'Medical Devices',           desc: 'Consumer medical device makers' },
]

// The AI services, in the same order and under the same names as on the home page and the Services page
// (components/homepage/content.js SERVICES, components/services-hub/content.js SERVICES). Keep the three in step.
// Taken out of every list, menu and link on the site on 2 Dec 2026 (the user asked to remove both). The two pages still exist in the CMS and
// open by address; to bring them back, empty this list and restore the entries removed from the other content files (see the memory note).
export const HIDDEN_SERVICES = ['autonomous-agent-systems', 'knowledge-architecture']

const ALL_SERVICE_GROUPS = [
  {
    label: 'For manufacturers',
    items: [
      { slug: 'ai-strategy-consulting',   name: 'AI Strategy Consulting',              desc: 'Roadmap, audit and ROI case for where AI pays back first' },
      { slug: 'autonomous-agent-systems', name: 'Autonomous Agent Systems',            desc: 'Custom multi-agent systems built on Claude, connected to ERP' },
      { slug: 'knowledge-architecture',   name: 'Manufacturing Knowledge Architecture', desc: 'Searchable AI knowledge bases from SOPs, catalogues and email' },
      { slug: 'zoho-crm-ai',              name: 'Zoho CRM AI',                         desc: 'Zoho implementations with AI scoring and pipeline forecasting' },
      // Added 2026-12-22 (owner's mockup): a fixed page (src/app/services/hr-ai-for-manufacturing/), not a row in the `services` table, listed in the sitemap by hand.
      // Also a card on the Services hub (components/services-hub/content.js) and on the home page Services row (components/homepage/content.js), where it comes last
      // as "07 · Build" (the SEO spec for this page asks for both links); linked from the textile and garment industry pages too.
      { slug: 'hr-ai-for-manufacturing',   name: 'HR AI for manufacturing',                               desc: 'Attendance, attrition and hiring AI for factory workforces' },
      // Added 2026-12-29 (owner's mockup "AI production planning consulting service page.pdf"): a fixed page (src/app/services/ai-production-planning-consulting/), listed in the sitemap by hand.
      { slug: 'ai-production-planning-consulting', name: 'AI production planning consulting', desc: 'Find the real bottleneck and keep your plan current with AI' },
      // Added 2026-12-31 (owner's mockup "AI Pilot to Production Services for Manufacturers  StratAI.pdf"): a fixed page (src/app/services/ai-pilot-to-production/), listed in the sitemap by hand.
      { slug: 'ai-pilot-to-production',   name: 'AI pilot to production',                                desc: 'Rescue a stuck AI pilot: fix it, restart it or stop it' },
    ],
  },
  {
    label: 'For D2C & growth brands',
    items: [
      { slug: 'marketing-automation', name: 'AI Marketing Automation', desc: 'Lifecycle journeys on MoEngage, WATI, Interakt and Shopify' },
      { slug: 'ecommerce-ai',         name: 'E-commerce AI',           desc: 'Amazon, Flipkart and Shopify ad, inventory and pricing AI' },
    ],
  },
]
export const SERVICE_GROUPS = ALL_SERVICE_GROUPS.map(g => ({ ...g, items: g.items.filter(s => !HIDDEN_SERVICES.includes(s.slug)) }))
export const SERVICES = SERVICE_GROUPS.flatMap(g => g.items)

export const CLAUDE_ZONE = [
  { href: '/claude-solutions/',      name: 'Claude Solutions',      desc: 'Ready-to-deploy Claude agents for manufacturing, sales, finance and e-commerce' },
  { href: '/claude-implementation/', name: 'Claude Implementation', desc: 'Enterprise Claude deployment on your systems and data' },
  { href: '/claude-training/',       name: 'Claude Training',       desc: 'Claude AI workshops and upskilling for your teams' },
  { href: '/claude-partner/',        name: 'Registered Partner',      desc: 'Anthropic Registered Partner' },
]

export const HOW_WE_WORK = [
  { n: '01', href: '/engagement-model/#free-audit',        name: 'Free AI Audit',          desc: 'Half a day, no fee: 3–5 use cases ranked by P&L impact' },
  { n: '02', href: '/engagement-model/#deep-dive',         name: '1-Month Deep Dive',       desc: 'Processes, data, systems and people, ending in a full roadmap' },
  { n: '03', href: '/engagement-model/#prioritisation',    name: 'Management Prioritisation', desc: 'Agree what to build first and the P&L targets' },
  { n: '04', href: '/engagement-model/#build-retainer',    name: 'Build & Retainer',        desc: 'Design, build, test on real data and roll out with your teams' },
  { n: '05', href: '/engagement-model/#measure-expand',    name: 'Measure & Expand',        desc: 'Track P&L impact, then add the next system' },
]

// THE TEMPLATES SWITCH (2026-12-17). false = Templates are hidden everywhere on the site: the menu card, the Knowledge Hub
// filter pill, "Browse by type" card and list, the template pages (/knowledge-hub/<slug>/ answers 404) and the sitemap.
// The template rows stay in the database (the `resources` table, resource_type 'template'), untouched. To show Templates
// again, change this to true and nothing else.
export const SHOW_TEMPLATES = false

// Contact was taken out of this menu on 2 Dec 2026 and Templates added (Contact stays in the footer and behind the "Book your free AI audit" button).
export const RESOURCES = {
  learn: [
    { href: '/blog/', name: 'Blog', desc: 'AI in manufacturing, explained plainly' },
    ...(SHOW_TEMPLATES ? [{ href: '/knowledge-hub/?type=template', name: 'Templates', desc: 'Ready-to-use frameworks for AI projects' }] : []),
    // The AI Handbook lives on its own site (2026-12-14), so it opens in a new tab.
    { href: 'https://handbook.stratai.io/aiagents', name: 'Handbook', desc: 'AI agent use cases for business owners, by department', external: true },
    // Testimonials added to this menu on 2026-12-17, under the Knowledge Hub.
    { href: '/testimonials/', name: 'Testimonials', desc: 'What clients say about working with StratAI' },
  ],
}

// Top-level menu, in order. `match` decides which item is highlighted for the current page.
export const TOP_MENU = [
  { key: 'about',       label: 'About',       href: '/about-us/',        match: ['/about-us'] },
  { key: 'services',    label: 'Services',    href: '/services/',        menu: true, match: ['/services'] },
  { key: 'solutions',   label: 'Solutions',   href: '/solutions/',       menu: true, match: ['/solutions'] },
  { key: 'industries',  label: 'Industries',  href: '/industries/',      menu: true, match: ['/industries'] },
  { key: 'claude-zone', label: 'Claude Zone', href: '/claude-solutions/', menu: true, dot: true, match: ['/claude-solutions', '/claude-implementation', '/claude-training', '/claude-partner'] },
  { key: 'case-studies', label: 'Case Studies', href: '/case-studies/', match: ['/case-studies'] },
  { key: 'how-we-work', label: 'How We Work', href: '/engagement-model/', menu: true, match: ['/engagement-model', '/free-ai-audit'] },
  { key: 'resources',   label: 'Knowledge Hub', href: '/knowledge-hub/',   menu: true, match: ['/knowledge-hub', '/blog', '/testimonials'] },
]

// Page addresses end with a closing slash (/blog/ai-post/), the `match` prefixes do not, so compare without it.
export function isActivePath(pathname, match = []) {
  const path = (pathname || '/').replace(/\/+$/, '') || '/'
  return match.some(m => path === m || path.startsWith(m + '/'))
}
