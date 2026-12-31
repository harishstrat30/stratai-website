// Content for the five solution pages (/solutions/{slug}). Taken from the former single /advantage-systems page
// (names, purposes, P&L outcomes and what each system includes). Nothing here is a new claim.

export const SOLUTION_PAGES = {
  'quality-ai': {
    abbr: 'QAS', system: 'Quality Advantage System', name: 'Quality AI',
    heading: 'AI Defect Detection & Quality Control for Manufacturers',
    purpose: 'Lower rejection rates. Higher first-pass yield. Margin recovery through AI-driven scrap reduction.',
    outcomes: ['↓ Rejection rate', '↑ First-pass yield'],
    outcomeNote: 'Margin recovery through AI-driven scrap reduction. Measurable within 6 months of the build starting.',
    detail: [
      'AI defect detection integrated into production line inspection',
      'AI vision inspection services: real-time camera-based quality checks',
      'Root cause analysis linking defect patterns to process variables',
      'Real-time alerts to shift supervisors and plant heads',
    ],
    serviceType: 'AI Quality Control Services',
    seoTitle: 'AI Defect Detection & Quality Control for Manufacturers | Quality AI (QAS)',
    seoDesc: 'Quality AI (QAS): AI defect detection, AI vision inspection and AI quality control for manufacturers. Lower rejection rates and protect margins, measurable in your P&L within 6 months.',
    keywords: ['ai defect detection', 'ai quality control services', 'ai vision inspection services', 'ai scrap reduction'],
    cases: ['tirupur-buying-house-ai-shop-floor-pl-impact'],
    blog: { href: '/blog/ai-defect-detection-quality-control-manufacturing-india/', title: 'AI defect detection in manufacturing: a practical guide' },
    moreBlogs: [{ href: '/blog/ai-problem-detection-shop-floor/', title: 'AI problem detection on the shop floor' }],
  },
  'throughput-ai': {
    abbr: 'TAS', system: 'Throughput Advantage System', name: 'Throughput AI',
    heading: 'AI Predictive Maintenance & OEE Improvement',
    purpose: 'Increase production output with AI predictive maintenance and OEE optimisation, without proportional cost increase.',
    outcomes: ['↑ Output per shift', '↓ Unplanned downtime'],
    outcomeNote: 'OEE improvement without capex. Maintenance before breakdown. Measurable within 6 months.',
    detail: [
      'AI predictive maintenance: detect equipment failure before it causes downtime',
      'AI OEE improvement: scheduling engine for maximum machine utilisation',
      'Real-time bottleneck identification across production stages',
      'Performance monitoring dashboard: actionable gaps surfaced every shift',
    ],
    serviceType: 'AI Predictive Maintenance Services',
    seoTitle: 'AI Predictive Maintenance & OEE Improvement for Manufacturers | Throughput AI (TAS)',
    seoDesc: 'Throughput AI (TAS): AI predictive maintenance, OEE improvement and downtime reduction for manufacturing plants. More output without proportional cost, measurable in your P&L.',
    keywords: ['ai predictive maintenance', 'ai oee improvement', 'ai downtime reduction'],
    cases: [],
    blog: { href: '/blog/ai-predictive-maintenance-in-manufacturing-explained/', title: 'AI predictive maintenance in manufacturing, explained' },
    moreBlogs: [{ href: '/blog/can-ai-flag-late-work-order-before-promise-date/', title: 'Can AI flag a late work order in time?' }, { href: '/blog/ai-problem-detection-shop-floor/', title: 'AI problem detection on the shop floor' }],   // further posts under the main one (solutions/[slug]/page.js)
  },
  'delivery-ai': {
    abbr: 'DAS', system: 'Delivery Advantage System', name: 'Delivery AI',
    heading: 'AI-Powered Demand Sensing & Delivery Planning',
    purpose: 'Reduce delays and improve on-time delivery reliability across your customer base.',
    outcomes: ['↑ On-time delivery', '↓ Customer escalations'],
    outcomeNote: 'Stronger repeat order rates. Fewer delays. Better customer relationships.',
    detail: [
      'Demand sensing across customer orders, historical patterns, and market signals',
      'AI-generated production plans aligned to delivery commitments',
      'Early-warning system for orders at risk of missing delivery dates',
      'Customer communication intelligence: proactive updates, not reactive fire-fighting',
    ],
    serviceType: 'AI Demand Planning Services',
    seoTitle: 'AI Demand Sensing & Delivery Planning for Manufacturers | Delivery AI (DAS)',
    seoDesc: 'Delivery AI (DAS): AI demand sensing and production planning that reduce delays and improve on-time delivery for manufacturers, measurable in your P&L within 6 months.',
    keywords: ['ai demand forecasting manufacturing', 'ai production planning', 'on-time delivery ai'],
    cases: ['jewellery-manufacturer-ai-catalogue-order-intelligence'],
    blog: { href: '/blog/can-ai-flag-late-work-order-before-promise-date/', title: 'Can AI flag a late work order in time?' },
    moreBlogs: [{ href: '/blog/ai-problem-detection-shop-floor/', title: 'AI problem detection on the shop floor' }],
  },
  'revenue-ai': {
    abbr: 'RAS', system: 'Revenue Advantage System', name: 'Revenue AI',
    heading: 'AI-Driven B2B Sales & Marketing for Manufacturers',
    purpose: 'Increase leads, conversion rates, and revenue through AI-powered sales intelligence.',
    outcomes: ['↑ Qualified leads', '↑ Conversion rate'],
    outcomeNote: 'Sales team time freed for closing, not admin. More deals. Better pipeline visibility.',
    detail: [
      'AI-powered lead identification from market signals and buyer behaviour',
      'Automated outreach sequences personalised to each prospect',
      'CRM intelligence: pipeline scoring, follow-up triggers, deal risk alerts',
    ],
    serviceType: 'AI Sales and Marketing Services',
    seoTitle: 'AI-Driven B2B Sales & Marketing for Manufacturers | Revenue AI (RAS)',
    seoDesc: 'Revenue AI (RAS): AI lead identification, automated outreach and CRM intelligence that grow qualified leads and conversion for manufacturers.',
    keywords: ['ai b2b sales manufacturing', 'ai lead scoring', 'crm ai'],
    // Services that deliver part of this system: [label, href]. Shown under "What we build".
    services: [['AI marketing automation', '/services/marketing-automation/'], ['E-commerce AI for Amazon and Flipkart', '/services/ecommerce-ai/'], ['Zoho CRM implementation', '/services/zoho-crm-ai/']],
    cases: ['ai-ecommerce-customer-intelligence-automation'],
  },
  'procurement-ai': {
    abbr: 'PAS', system: 'Procurement Advantage System', name: 'Procurement AI',
    heading: 'AI Supply Chain Services & Vendor Intelligence',
    purpose: 'Reduce purchase cost with AI demand forecasting, AI MRP integration, and AI-powered supplier analysis. Better sourcing decisions. Fewer supply disruptions.',
    outcomes: ['↓ Procurement cost', '↑ Supplier quality'],
    outcomeNote: 'Better vendor selection. Fewer supply disruptions. Lower inventory carrying cost.',
    detail: [
      'AI analysis of vendor quotes, historical pricing, and market benchmarks',
      'Supplier performance scoring: quality, delivery reliability, responsiveness',
      'Demand-linked procurement planning to reduce excess inventory',
    ],
    serviceType: 'AI Supply Chain Services',
    seoTitle: 'AI Supply Chain & Vendor Intelligence for Manufacturers | Procurement AI (PAS)',
    seoDesc: 'Procurement AI (PAS): AI supply chain services, demand forecasting and supplier analysis that lower purchase cost and improve sourcing for manufacturers.',
    keywords: ['ai supply chain services', 'ai demand forecasting manufacturing', 'ai mrp integration'],
    cases: ['domain-first-principle-ai-transformation'],
  },
}

export const SOLUTION_ORDER = ['quality-ai', 'throughput-ai', 'delivery-ai', 'revenue-ai', 'procurement-ai']

export const WHAT_IS_AAS =
  'An AI Advantage System is not a software tool, automation script, or pilot project. It is a fully designed, implemented, and measured AI system built to create competitive advantage measurable in your P&L. Every system is built around a specific operational lever (quality, throughput, delivery, revenue, or procurement) and is designed to compound over time.'
