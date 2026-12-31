// Search engines cut a page title at about 60 characters and a description at about 160. 66 of 85 pages were over on the title, 65 on the description.
// This fits what a page sets to those limits without touching the database: a title that is too long loses its trailing segments (" — …", ": …"),
// a description that is too long keeps its first full sentences. Text that already fits is never changed, so a later CMS edit that is short enough passes through as written.
// Where cutting by rule would lose the point of a title or create a duplicate, the shorter title is written out by hand in HAND_TITLES (keyed by page
// address, the brand is added). These only apply while the page's own title is still too long, so a CMS edit that is short enough wins.

export const MAX_TITLE = 60
export const MAX_DESC = 160
const BRAND = ' | StratAI™'
const BRAND_RE = /\s*\|\s*StratAI™?\s*$/i
const SEG = /(\s+[—–|]\s+|\s+-\s+|:\s+)/
const LOOSE_END = /\s+(?:and|or|of|in|for|to|with|the|a|an|on|at|by|from|&|vs|that|is|are|as|your|our)$/i

// page address → shorter title (without the brand), for titles that are too long and cannot be cut well by rule
export const HAND_TITLES = {
  '/blog/ai-advantage-diagnostic-manufacturing/': 'AI Advantage Diagnostic: What You Get in a Month',
  '/blog/ai-consulting-services-culture-manufacturing/': 'Building an AI Adoption Culture in Manufacturing',
  '/blog/ai-consulting-services-decision-making-manufacturing/': 'AI Consulting: About Decisions, Not Technology',
  '/blog/ai-consulting-services-for-manufacturing-firms-in-india/': 'AI Consulting for Manufacturing Firms in India',
  '/blog/ai-everywhere-mindset-manufacturing-problems/': 'AI Everywhere Mindset: 7 Manufacturing Problems',
  '/blog/ai-for-manufacturing-companies-7-donts/': 'AI for Manufacturing: 7 Things Never to Do',
  '/blog/ai-for-manufacturing-companies-complete-guide/': 'AI for Manufacturing Companies: Complete Guide',
  '/blog/ai-implementation-roadmap-manufacturing-it-teams/': 'AI Roadmap for Manufacturing IT Teams',
  '/blog/ai-in-manufacturing-oems-drive-ai-adoption-tier-suppliers/': 'Why OEMs Should Drive Supplier AI Adoption',
  '/blog/ai-in-manufacturing-production-planning-reimagined-with-ai/': 'AI Production Planning in Manufacturing',
  '/blog/ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl/': 'Why CXOs Never See AI Show Up in the P&L',
  '/blog/ai-jewellery-manufacturing-catalogue-order-management/': 'AI for Jewellery: Catalogue & Order Management',
  '/blog/ai-readiness-for-manufacturing-companies-5-questions/': 'Is Your Manufacturing Company Ready for AI?',
  '/blog/ai-transformation-energy-to-value-equation/': 'AI Transformation: How Energy Becomes Value',
  '/blog/ai-transformation-manufacturing-champion-selection/': 'AI Project Champion: 10 Qualities to Look For',
  '/blog/ai-use-cases-for-manufacturing-companies-shop-floor/': 'AI Use Cases for Manufacturing: Shop Floor',
  '/blog/ai-vendor-selection-manufacturing-domain-expertise/': 'How to Choose an AI Vendor for Manufacturing',
  '/blog/future-ai-factory-productivity-jcurve-india/': 'The Future AI Factory: What History Teaches CEOs',
  '/blog/machine-knowledge-layer-ai-manufacturing/': 'Machine Knowledge Layer: AI Defect Intelligence',
  '/blog/manufacturing-data-capture-ai-transformation/': 'Manufacturing Data Capture AI: Five Attributes',
  '/blog/manufacturing-data-compound-ai-transformation/': 'Manufacturing Data Intelligence AI: 8 Attributes',
  '/blog/manufacturing-data-strategy-capture-convert-compound/': 'Data Strategy: Capture, Convert, Compound',
  '/blog/problems-ai-implementation-manufacturing/': 'Problems With AI Implementation for Manufacturers',
  '/blog/production-black-box-manufacturing-visibility/': 'The Production Black Box and AI Visibility',
  '/blog/shopify-ai-automation-india/': 'Automate Your Shopify Store with AI in 30 Days',
  '/blog/symphony-furnishings-ai-transformation-case-study/': 'Symphony Furnishings AI Transformation Case Study',
  '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/': 'Tirupur Buying House: Shop Floor to P&L Impact',
  '/case-studies/ai-ecommerce-customer-intelligence-automation/': 'AI Customer Intelligence & Sales for E-Commerce',
  '/case-studies/jewellery-manufacturer-ai-catalogue-order-intelligence/': 'Jewellery AI Catalogue & Order Intelligence',
  '/claude-partner/': 'Anthropic Registered Partner for Manufacturing',
  '/claude-solutions/': 'Claude Solutions: Ready-to-Deploy Agents',
  '/solutions/delivery-ai/': 'Delivery AI (DAS): Demand Sensing & Planning',
  '/solutions/procurement-ai/': 'Procurement AI (PAS): Vendor Intelligence',
  '/solutions/quality-ai/': 'Quality AI (QAS): Defect Detection & Control',
  '/solutions/revenue-ai/': 'Revenue AI (RAS): B2B Sales & Marketing',
  '/solutions/throughput-ai/': 'Throughput AI (TAS): Predictive Maintenance & OEE',
  '/testimonials/': 'Client Testimonials: Video, Audio & Written',
  '/vendor-domain-test/': 'Score Your AI Vendors: 5-Layer Domain Test',
}

// Pages whose description is kept exactly as the owner wrote it, even though it is longer than MAX_DESC (a search engine may cut the end in its results).
// The home page: owner's text of 21 Dec 2026 (187 characters).
export const KEEP_DESC = new Set(['/'])

// page address → shorter description, for descriptions whose first sentence alone is over 160 characters or that would be left too short by cutting.
// Only the facts of the original text are kept.
export const HAND_DESCS = {
  '/blog/': "StratAI's blog on AI for manufacturing: practical insights on consulting, transformation, implementation and P&L impact for mid-market manufacturers in India.",
  '/blog/ai-advantage-diagnostic-manufacturing/': "StratAI's AI Advantage Diagnostic: a one-month engagement with a five-section report covering ROI use cases, data audit, change, risk and accountability.",
  '/blog/ai-agentic-systems-sap-erp-manufacturing-shop-floor/': 'How AI agentic systems integrate with SAP ERP on the manufacturing shop floor: MES, SCADA, PLC and workflow implementation for mid-market manufacturers.',
  '/blog/ai-consulting-services-decision-making-manufacturing/': "How AI improves every decision in the quality improvement loop, from trigger to documentation, and how Kahneman's System 1 and System 2 apply on the shop floor.",
  '/blog/ai-defect-detection-quality-control-manufacturing-india/': 'How AI defect detection works in manufacturing, what poor quality costs, what it takes to start and how Indian mid-market plants cut rejection rates.',
  '/blog/ai-enabled-manufacturing-erp-india/': 'The five gaps between conventional ERP and AI-enabled manufacturing ERP, and two paths for mid-market manufacturers depending on where their ERP stands.',
  '/blog/ai-everywhere-mindset-manufacturing-problems/': 'Seven reasons the belief that AI should do everything fails in manufacturing, sourced from 10+ live manufacturing deployments in India.',
  '/blog/ai-for-manufacturing-companies-7-donts/': '80% of AI projects fail in manufacturing. The 7 most common mistakes are decision failures, not technology failures. From the field, not the boardroom.',
  '/blog/ai-for-manufacturing-companies-complete-guide/': "88% of companies use AI. Only 6% see it in their P&L. The complete guide to what AI for manufacturing companies means: what works and what doesn't.",
  '/blog/ai-implementation-manufacturing-cxo-guide/': 'A CXO guide to AI implementation strategy for manufacturing: roadmap, change management, pilot programs and how to make AI show up in your P&L.',
  '/blog/ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl/': 'Most AI investments in manufacturing never show up in the P&L. StratAI explains why, and how to build AI ROI through outcome-focused implementation.',
  '/blog/ai-jewellery-manufacturing-catalogue-order-management/': 'How StratAI implemented AI for a jewellery manufacturer to automate catalogue management and order processing in a high-SKU factory environment.',
  '/blog/ai-lean-manufacturing-nine-wastes/': 'How AI closes the information gap for each of the Nine Wastes in lean manufacturing, with phase sequencing, a summary table and field observations.',
  '/blog/ai-predictive-maintenance-in-manufacturing-explained/': 'What AI predictive maintenance is, how it predicts machine failure, the main algorithm types, what it costs to start and how to measure results.',
  '/blog/ai-transformation-manufacturing-champion-selection/': 'Ten criteria for choosing your internal AI project champion, from problem-solving mindset and peer respect to time availability and manager trust.',
  '/blog/ai-vendor-selection-manufacturing-domain-expertise/': 'A practical guide to AI vendor selection for manufacturers: what to look for in an AI partner, why domain expertise matters and red flags to avoid.',
  '/blog/content-engine-manufacturing-chatgpt-framework/': "How StratAI built a content engine that ChatGPT cites: 12 Claude project files, 15 quality rules, a four-dimension scoring system and an AEO writing standard.",
  '/blog/erp-ai-integration-manufacturing/': 'ERP AI integration for manufacturing: connect AI to the ERP you already have, remove data entry lag and turn reports nobody reads into real-time alerts.',
  '/blog/future-ai-factory-productivity-jcurve-india/': "Paul David's 40-year electricity paradox, Brynjolfsson's J-curve and the steam engine to assembly line lesson for manufacturing CEOs.",
  '/blog/geo-aeo-manufacturing-ai-search/': 'GEO and AEO for manufacturers: how AI search engines cite content, why manufacturing is nearly unclaimed in AI search and how 25 blogs generated two leads.',
  '/blog/machine-knowledge-layer-ai-manufacturing/': 'The Machine Knowledge Layer connects machine manuals, drawings, machining standards, IoT parameters and QC data into one production intelligence system.',
  '/blog/manufacturing-ai-data-readiness-framework/': 'Manufacturing AI data readiness: the Data State Matrix and the AI Activation Matrix, six diagnostic criteria and the path forward for each quadrant.',
  '/blog/manufacturing-data-compound-ai-transformation/': 'Eight attributes that extract what your manufacturing data already contains, from expandability and research depth to causal mapping and accuracy.',
  '/blog/manufacturing-data-convert-ai-transformation/': 'Five CONVERT attributes that diagnose why available manufacturing data is not reaching decisions, from decision impact to response time to data.',
  '/blog/manufacturing-knowledge-base-ai-india/': 'Tacit vs explicit knowledge in manufacturing, the SECI model, why the ERP is not a knowledge base and how AI builds a compounding knowledge base.',
  '/blog/problems-ai-implementation-manufacturing/': 'Why 76.4% of manufacturing AI projects fail, the AI Implementation Value Matrix and the four requirements for successful AI implementation.',
  '/blog/production-black-box-manufacturing-visibility/': 'Most manufacturers operate blind. How AI performance monitoring removes the production black box and gives CXOs real-time OEE, downtime and visibility.',
  '/blog/stratai-anthropic-claude-partner-network-india-manufacturing/': 'StratAI is now an Anthropic Registered Partner, expanding AI consulting and Claude-powered implementations for manufacturers across India.',
  '/blog/symphony-furnishings-ai-transformation-case-study/': 'How Symphony Furnishings in Coimbatore went from a 2-person quoting bottleneck to a 5,000-fabric AI catalogue and architect portal in 2 years.',
  '/case-studies/': "Explore StratAI's AI case studies for manufacturers in India: real P&L impact, cost savings and quality improvements from our Advantage Systems.",
  '/case-studies/domain-first-principle-ai-transformation/': 'A consumer medical devices company hired StratAI to build AI workflows. What StratAI fixed mid-engagement was something the founder had not asked for.',
  '/case-studies/jewellery-manufacturer-ai-catalogue-order-intelligence/': 'How StratAI is redesigning information flow for a jewellery manufacturer with a 64,000-design catalogue: AI-enriched data and 2-second mobile search.',
  '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/': "How a German buying house in Tirupur cut QC measurement time from 3:45 to 1:45 per piece and freed one-fifth of its merchandisers' week with StratAI.",
  '/claude-partner/': 'StratAI is an Anthropic Registered Partner, delivering Claude-based AI consulting and implementation for mid-market manufacturers in India.',
  '/solutions/delivery-ai/': 'Delivery AI (DAS): AI demand sensing and production planning that reduce delays and improve on-time delivery, measurable in your P&L within 6 months.',
  '/testimonials/': "Hear from StratAI's manufacturing clients: video testimonials, audio interviews with transcripts and written reviews on the systems that moved their P&L.",
  '/vendor-domain-test/': 'Free scorecard for manufacturing leaders. Rate up to three AI vendors on five layers of domain knowledge and get a ranked verdict and your biggest domain risk.',
  '/blog/ai-consulting-for-manufacturing-horizontal-relationships/': '70% of AI consulting engagements in manufacturing fail because the vendor sat above the client. Why a horizontal model works with all four levels of the plant.',
  '/blog/ai-consulting-services-for-manufacturing-what-they-deliver/': 'Most Indian manufacturers buy the wrong thing when they buy AI consulting. What it should deliver: the right use case, Value Unlock and Follow the Pain.',
  '/blog/ai-implementation-roadmap-manufacturing-it-teams/': '80% of AI projects fail, and most had a roadmap. Why the standard vendor roadmap breaks, and how the 80-20-80 model paces implementation for IT teams.',
  '/solutions/quality-ai/': 'Quality AI (QAS): AI defect detection, vision inspection and quality control for manufacturers. Cut rejections and protect margins, measurable in your P&L.',
  '/knowledge-hub/': "StratAI's Knowledge Hub: practical guides and insights on AI for manufacturing companies in India, from AI lean manufacturing to generative AI.",
}

function trimLoose(s) {
  let out = s.replace(/[\s,;:—–-]+$/, '')
  while (LOOSE_END.test(out)) out = out.replace(LOOSE_END, '')
  return out
}

export function fitTitle(full, path) {
  if (!full || full.length <= MAX_TITLE) return full
  if (path && HAND_TITLES[path]) return HAND_TITLES[path] + BRAND
  const hasBrand = BRAND_RE.test(full)
  const core = hasBrand ? full.replace(BRAND_RE, '') : full
  const room = MAX_TITLE - (hasBrand ? BRAND.length : 0)
  if (core.length <= room) return full
  const parts = core.split(SEG)             // text, separator, text, separator, ...
  let out = parts[0]
  for (let i = 2; i < parts.length; i += 2) {
    const next = out + parts[i - 1] + parts[i]
    if (next.length <= room) out = next; else break
  }
  if (out.length > room) {                  // even the first segment is too long: cut at a word boundary
    out = trimLoose(out.slice(0, room + 1).replace(/\s+\S*$/, ''))
  }
  return out + (hasBrand ? BRAND : '')
}

// A description is only ever cut between full sentences, so what is left still reads as finished text. When the first sentence alone is too long,
// the hand-written one in HAND_DESCS is used; for an unknown page it is cut at a word with an ellipsis, as a search engine would do.
export function fitDescription(d, path) {
  if (!d || d.length <= MAX_DESC) return d
  if (path && KEEP_DESC.has(path)) return d
  if (path && HAND_DESCS[path]) return HAND_DESCS[path]
  const sentences = d.split(/(?<=[.!?])\s+(?=[A-Z0-9“"'‘₹])/)
  let out = ''
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s
    if (next.length <= MAX_DESC) out = next; else break
  }
  if (out.length >= 60) return out
  return trimLoose(d.slice(0, MAX_DESC - 1).replace(/\s+\S*$/, '')) + '…'
}

// Fits the title and description of a Next.js metadata object. A plain-string title gets the site's " | StratAI™" added by the layout template,
// so it is measured with it and returned without it. Titles with `absolute` or `default` keep their own brand.
export function fitMeta(meta, path) {
  if (!meta) return meta
  const out = { ...meta }
  const t = meta.title
  if (typeof t === 'string') {
    const full = BRAND_RE.test(t) ? t : t + BRAND
    // the layout template adds " | StratAI™" to every plain-string title, so the brand is always taken off here (a title saved with its own
    // "| StratAI" in the CMS used to show it twice)
    // (the home page sits in the same folder as the layout, so the template does not apply to it and it keeps its brand)
    const fitted = fitTitle(full, path)
    out.title = path === '/' ? fitted : fitted.replace(BRAND_RE, '')
  } else if (t && typeof t === 'object') {
    out.title = { ...t }
    if (t.absolute) out.title.absolute = fitTitle(t.absolute, path)
    if (t.default) out.title.default = fitTitle(t.default, path)
  }
  if (typeof meta.description === 'string') out.description = fitDescription(meta.description, path)
  return out
}
