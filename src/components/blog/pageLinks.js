// Blog post -> StratAI page links (added 2026-12-28). A post listed here gets a "Related on StratAI" box after its text with a link to the page, so the
// blog and the pages link to each other (the pages' own "Guides" lists already link to these posts). It works for CMS posts and hand-built posts alike
// and edits nothing in the database. Only pages on stratai.io are linked here, never another website.
const HR = { label: 'HR AI for manufacturing', text: 'Predict absenteeism and attrition, hire faster on WhatsApp and answer workers’ HR questions in their own language.', href: '/services/hr-ai-for-manufacturing/' }
const EDA = { label: 'Engineering drawing AI', text: 'Turn 2D drawings into 3D models, BOMs and quote drafts, with your engineer checking every output.', href: '/solutions/engineering-drawing-ai/' }
const LATE = { label: 'Can AI flag a late work order in time?', text: 'A worked example you can check by hand, and a one-hour test to run on your own orders this week.', href: '/blog/can-ai-flag-late-work-order-before-promise-date/' }
const PLANNER = { label: 'Is AI planning worth it with an experienced planner?', text: 'What research says about AI versus a human planner, a 6-question check and how to start without upsetting your best person.', href: '/blog/ai-production-planning-experienced-planner/' }

const PD = { label: 'AI problem detection on the shop floor', text: 'What one shift looks like with AI watching for defects, rising rejections, machine drift and late orders, and which of four systems to start with.', href: '/blog/ai-problem-detection-shop-floor/' }
const PILOT = { label: 'AI pilot to production', text: 'Stuck AI pilot? We find the real reason, tell you straight whether to fix, restart or stop it, and make it part of the daily job.', href: '/services/ai-pilot-to-production/' }

export const PAGE_LINKS = {
  // people, culture and shop-floor work -> HR AI
  'ai-transformation-manufacturing-champion-selection': [HR],
  'ai-consulting-services-culture-manufacturing': [HR],
  'ai-lean-manufacturing-nine-wastes': [HR],
  'ai-everywhere-mindset-manufacturing-problems': [HR],
  'ai-use-cases-for-manufacturing-companies-shop-floor': [HR, PD],
  'ai-shop-floor-integration-manufacturing': [HR],
  'how-to-measure-ai-success-manufacturing': [HR],
  'production-black-box-manufacturing-visibility': [HR, LATE, PD],
  // the late work order post -> the problem detection post
  'can-ai-flag-late-work-order-before-promise-date': [PD],
  // production planning and late orders -> the late work order post
  'ai-in-manufacturing-production-planning-reimagined-with-ai': [LATE, PLANNER],
  // knowledge, ERP, quoting and drawings -> Engineering Drawing AI
  'machine-knowledge-layer-ai-manufacturing': [EDA],
  'manufacturing-knowledge-base-ai-india': [EDA],
  'ai-enabled-manufacturing-erp-india': [EDA],
  'erp-ai-integration-manufacturing': [EDA],
  'ai-use-cases-for-manufacturing-companies-revenue-side': [EDA],
  'ai-aluminium-die-casting-india': [EDA],
  'ai-in-manufacturing-oems-drive-ai-adoption-tier-suppliers': [EDA],
  // stuck AI pilots and why AI never shows in the P&L -> the AI pilot to production page
  'problems-ai-implementation-manufacturing': [PILOT],
  'ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl': [PILOT],
  'ai-implementation-roadmap-manufacturing-it-teams': [PILOT],
  // both
  'manufacturing-data-capture-ai-transformation': [HR, EDA],
}
