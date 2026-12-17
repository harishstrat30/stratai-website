// The six-part structure every case study page follows, and the content for each part.
//
//   01 Client industry · 02 Existing business problem · 03 AI solution implemented
//   04 Implementation process · 05 Measured results · 06 Business impact
//
// Everything below is taken from the case study's own published text (the case_studies row or the Symphony post).
// Nothing is invented. Rules for editing:
//   - "Measured results" holds only figures that were actually recorded. Client projections go under
//     "Business impact" and carry the tag "Client estimate"; they are never shown as results.
//   - A case that has no measured figures yet says so (results.tone = 'pending' or 'reported').
// A case study with no entry here (a new one added in the CMS) falls back to its CMS fields: see buildFallback().

export const SECTIONS = [
  { id: 'industry', n: '01', title: 'Client industry' },
  { id: 'problem',  n: '02', title: 'Existing business problem' },
  { id: 'solution', n: '03', title: 'AI solution implemented' },
  { id: 'process',  n: '04', title: 'Implementation process' },
  { id: 'results',  n: '05', title: 'Measured results' },
  { id: 'impact',   n: '06', title: 'Business impact' },
]

// What each kind of headline figure is, so a baseline or a design target is never read as a result.
export const KIND_LABEL = {
  result: 'Result', outlook: 'Outlook', baseline: 'Baseline today', target: 'Design target',
  scope: 'Scope', status: 'Status', fact: 'Fact', estimate: 'Client estimate',
}

// How a case study's results stand, shown as a chip on its card and at the top of its page.
export const BASIS = {
  measured: { label: 'Measured results' },
  progress: { label: 'In progress' },
  reported: { label: 'Outcomes reported' },
}

export const CASE_STRUCTURE = {
  // ───────────────────────────────────────────────────────────────────────── Tirupur buying house
  'tirupur-buying-house-ai-shop-floor-pl-impact': {
    basis: 'measured',
    basisNote: 'Measured at Month 4',
    strip: [{ value: '3:45 → 1:45', label: 'Per garment piece measured' }, { value: '1.5 hrs → 0', label: 'Daily QC data entry' }],
    kpiKinds: { 'MEASUREMENT TIME': 'result', 'POST-SHIFT ENTRY': 'result', 'MERCHANDISER TIME SAVED': 'result', 'CAPACITY OUTLOOK': 'outlook' },

    industry: {
      lead: 'Garment manufacturing. A German buying house that sources for 50+ European fashion brands and runs its India operations out of Tirupur. Two roles run the business: QC executives inside the factories, and merchandisers who coordinate every order across customers, vendors and suppliers.',
      facts: [
        ['Industry', 'Garment manufacturing'],
        ['Client', 'German buying house, Tirupur, India'],
        ['Network', '50+ European fashion brands, 25+ contracted factories'],
        ['People involved', 'QC executives in the factories, and 50 merchandisers across 3 countries'],
        ['Engagement', 'Retainer model'],
        ['Status', 'Results at Month 4'],
      ],
    },

    problem: {
      lead: 'Both roles were buried in manual work. QC data was typed in after every shift, garments were measured and recorded by hand, and digital documents were retyped into systems.',
      points: [
        { value: '1.5 hrs / day', title: 'Post-shift data entry', text: 'Every QC executive spent 1.5 hours after their shift entering QC data into the system. Rushed and incomplete, every day.' },
        { value: '3:45 / piece', title: 'Manual measurement', text: 'For every 500-piece order, 70 pieces were measured by hand. At 3 min 45 sec each, that is over 4 hours of measurement per order.' },
        { value: '1/5 of the day', title: 'Typing into systems', text: 'Merchandisers across 3 countries typed Tech Packs, POs and Packing Lists, all of them already digital, into systems by hand.' },
      ],
      quote: { text: 'Most systems are designed in boardrooms. Nobody had actually asked us what slows us down.', by: 'Senior Merchandiser, before the StratAI engagement' },
    },

    solution: {
      lead: 'StratAI did not start with "where can we use AI?". It started with "where is the real friction for your people?", and the answer came from the ground, not from management. Three systems followed.',
      items: [
        { title: 'Voice AI for QC measurement', text: 'Hands-free voice input replaces manual measurement recording on the factory floor. Faster, more accurate and less tiring.' },
        { title: 'Integrated data capture', text: 'QC data is captured in real time during the process, not after the shift, so post-shift entry is eliminated.' },
        { title: 'Document intelligence layer', text: 'Tech Packs, POs and Packing Lists are converted automatically into structured digital entries. Merchandisers review and approve instead of typing.' },
      ],
    },

    process: {
      steps: [
        { when: 'Month 1 to 3', title: 'Ground-up discovery', text: 'Endless user interviews with QC executives, merchandisers, IT managers and the MD, at every level. The team built to 60%, showed users, and rebuilt based on what it learned.', status: 'done' },
        { when: 'Month 4 to 5', title: 'Systems fitting real work', text: 'The systems went live in real workflows: voice-based QC measurement on the factory floor and document intelligence on real Tech Packs and POs. Fine-tuned on live feedback while the next use case was being built.', status: 'done' },
        { when: 'Month 6 onward', title: 'Results visible in operations', text: 'Measurable time savings confirmed across the QC and merchandising teams. The same team is now building capacity for 25% more load, and the work expands to more use cases on the retainer model.', status: 'now' },
      ],
      note: { title: 'Why the first results came at Month 4', text: 'Months 1 to 3 went on work nobody sees: user interviews, process mapping, rebuilding from real feedback and getting everyone from the MD to the QC executive aligned. That groundwork is why the first results showed at Month 4 and not Month 1.' },
    },

    results: {
      tone: 'measured',
      title: 'Measured at Month 4',
      text: 'Reported at Month 4. The per-piece measurement time was measured across live production runs.',
      mode: 'compare',
      rows: [
        { metric: 'Measurement time per garment piece', before: '3 min 45 sec', after: '1 min 45 sec', note: '2 minutes saved per piece × 70 pieces = 2.3 hours saved per 500-piece order.' },
        { metric: 'Post-shift data entry per QC executive', before: '1.5 hrs every day', after: 'Zero', note: 'Captured in real time during the process, not after it.' },
        { metric: 'Merchandiser time spent typing documents', before: 'One-fifth of the working week', after: 'About 1/5 day saved per person per week', note: 'Across 50 merchandisers in 3 countries, through document intelligence.' },
      ],
    },

    impact: {
      lead: 'The time recovered from manual work means the same QC and merchandising team can take on more, without growing headcount.',
      items: [
        { tag: 'Outlook', title: '25% more capacity for the same team', text: 'The same QC and merchandising team can take significantly more load.' },
        { title: 'Growth without headcount', text: 'The team can win better styles, build stronger client relationships and grow revenue without adding people.' },
        { title: 'A retainer that keeps compounding', text: 'The engagement continues on the retainer model and is expanding to additional use cases.' },
      ],
      quotes: [
        { text: 'StratAI started on the shop floor — and came back to the shop floor to see if it actually worked. That\'s the difference.', by: 'Mr. Vinod, Senior Merchandiser' },
        { text: 'For the first time, we are actually coordinating stakeholders — not just managing their requests.', by: 'Mr. Suresh Kumar, IT Manager' },
        { text: 'They earned something most vendors never do — our trust. Now they are part of every key decision.', by: 'Mr. Mohan, Managing Director' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────── Jewellery manufacturer
  'jewellery-manufacturer-ai-catalogue-order-intelligence': {
    basis: 'progress',
    basisNote: 'Engagement in progress · results tracking from Month 4',
    strip: [{ value: '64,000', label: 'Active designs' }, { value: '2 sec', label: 'Search time, design target' }],
    kpiKinds: { 'ACTIVE DESIGNS': 'scope', 'SALES-TO-PRODUCTION LAG': 'baseline', 'SEARCH TIME': 'target', 'MAX GOLD LOSS PER RETURN': 'baseline' },

    industry: {
      lead: 'Jewellery manufacturing. A mid-sized manufacturer supplying India\'s largest retail chains and major wholesalers. From the outside it looks like a craft business; from the inside it is one of the most variable, data-intensive manufacturing operations in any sector.',
      facts: [
        ['Industry', 'Jewellery manufacturing'],
        ['Client', 'Mid-sized jewellery manufacturer, India'],
        ['Catalogue', '64,000 active designs, each defined by 20+ variables'],
        ['Customers', '200+ wholesale buyers, 40+ repeat accounts'],
        ['Engagement', 'AA-SaaS retainer'],
        ['Status', 'Solution design complete. Build underway.'],
      ],
    },

    problem: {
      lead: 'A 64,000-design catalogue was managed through PDF printouts and WhatsApp messages. Specifications were lost at every step between a buyer\'s inquiry and production.',
      points: [
        { value: '7 days', title: 'From confirmed order to production start', text: 'For a buyer with a confirmed account and a clear requirement: 2 to 3 days for sales to filter the ERP and send a PDF, 2 to 3 days for the buyer to review it, then 1 to 2 days to raise the order.' },
        { value: '₹45,000 to ₹90,000', title: 'Gold remelting loss per returned order', text: 'Returns came from specification mismatch. At ₹15,000/g and 3% remelting loss, a returned 100-piece order can cost up to ₹90,000.' },
        { value: '20+', title: 'Variables per design', text: 'Make type, metal purity, category, collection, enamel or stone, finish, accessories and weight. The PDF a buyer received carried almost none of it.' },
        { value: '98%', title: 'Buyers not using the web app', text: 'Buyers worked from a PDF printout and a 2 to 3 day wait instead of the existing web app.' },
      ],
    },

    solution: {
      lead: 'StratAI\'s diagnosis: this is not a technology problem or a people problem. It is an information flow problem. The solution fixes information flow at three layers.',
      items: [
        { title: 'Layer 1 · Database intelligence', text: 'AI reads every design image and extracts structured data: collection, sub-collection, enamel, stone setting, finish and the component weight read directly from the weight stamp. Images are enhanced so buyers see finished gold, not wax prototypes. The result: 64,000 designs with complete metadata and buyer-ready imagery.' },
        { title: 'Layer 2 · AI-powered mobile search', text: 'A buyer types, speaks or filters, for example "2-gram peacock ladies finger ring, 22 karat", and all matching designs appear in under 2 seconds with full specifications, enhanced imagery and accessory options.' },
        { title: 'Layer 3 · Order specification capture', text: 'Every specification is captured at the point of selection through category-specific fields, then passed straight into the production software via API. The floor receives a job order with every field populated, so there are no assumption-based decisions.' },
      ],
    },

    process: {
      steps: [
        { when: 'Months 1 to 3', title: 'On-ground study', text: 'A deep study of the client\'s information architecture: systems, data, people and breakdown points. Every StratAI engagement begins this way.', status: 'done' },
        { when: '1 month', title: 'System design', text: 'Design of the three-layer information architecture. Complete.', status: 'done' },
        { when: 'Now', title: 'Build', text: 'Development scope varies by complexity. The build is underway.', status: 'now' },
        { when: 'From Month 4', title: 'Results tracking', text: 'Tracked against StratAI\'s 6-Month P&L Horizon. Full P&L impact is expected from Month 6 onward, and this page will be updated with live results at that stage.', status: 'next' },
      ],
      note: { title: 'Published while the work is in progress', text: 'StratAI publishes in-progress work deliberately, because the depth of the diagnosis and the solution design is visible before the results are.' },
    },

    results: {
      tone: 'pending',
      title: 'No results measured yet',
      text: 'The engagement is in progress. Solution design is complete and the build is underway. Results tracking begins at Month 4 and full P&L impact is expected from Month 6. These are the baselines the results will be measured against.',
      mode: 'compare',
      beforeLabel: 'Baseline today',
      afterLabel: 'Measured result',
      rows: [
        { metric: 'Sales-to-production lag, confirmed account', before: '7 days', after: 'Tracked from Month 4' },
        { metric: 'Buyer search for matching designs', before: '2 to 3 days of manual ERP filtering and PDF generation', after: 'Tracked from Month 4' },
        { metric: 'Order specification completeness', before: 'Incomplete: a WhatsApp message and a struck-off PDF', after: 'Tracked from Month 4' },
        { metric: 'Remelting loss from returns', before: '₹45,000 to ₹90,000 per returned order', after: 'Tracked from Month 4' },
      ],
    },

    impact: {
      lead: 'The figures below are the client\'s own projections, based on their knowledge of their wholesale network. They are not measured results. The use case identification, solution design and implementation are StratAI\'s.',
      items: [
        { tag: 'Client estimate', title: 'Sales cycle under 1 day', text: 'Projected: less than 1 day from inquiry to production start on a confirmed account, against 7 days today.' },
        { tag: 'Client estimate', title: 'Complete order specifications', text: 'Projected: 100% structured, with every field populated before production begins.' },
        { tag: 'Client estimate', title: 'Near-zero remelting loss', text: 'Target: specification mismatch eliminated at source, against ₹45,000 to ₹90,000 per returned order today.' },
        { tag: 'Client estimate', title: 'More wholesale orders', text: 'Projected by the client: 100 kg of additional gold orders after full wholesaler onboarding.' },
        { tag: 'Client estimate', title: 'About ₹3 Crore more gross margin a year', text: 'Per the client\'s projection: 100 kg × ₹15,000/g × 2 to 3% margin.' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────── Consumer medical devices
  'domain-first-principle-ai-transformation': {
    basis: 'progress',
    basisNote: 'Month 4 · no outcome metric yet',
    strip: [{ value: '7-8', label: 'Marketplace sources, one planning engine' }, { value: '3', label: 'Systems built or in design' }],
    kpiKinds: { 'MARKETPLACE SOURCES': 'scope', 'ENGAGEMENT STATUS': 'status', 'SYSTEMS BUILT': 'scope', 'SCOPE CHANGES': 'fact' },

    industry: {
      lead: 'Consumer medical devices. A company in India with in-house manufacturing and import operations that had just closed a funding round. The founder had seen StratAI\'s work on LinkedIn and reached out with a clear brief.',
      facts: [
        ['Industry', 'Consumer medical devices'],
        ['Client', 'Consumer medical devices company, India'],
        ['Operations', 'In-house manufacturing and import'],
        ['Stage', 'Post-funding, scaling'],
        ['Engagement', 'Retainer model'],
        ['Status', 'Month 4: procurement AI operational, OKRs being set'],
      ],
    },

    problem: {
      lead: 'The founder wanted the whole company AI-first, fast: workflows, procurement and operations. What nobody had named yet was a management architecture that could not carry the scaling the funding was raised for.',
      points: [
        { title: 'What was asked', text: 'A procurement planning system. Seven to eight marketplace data sources (Amazon, Flipkart, Meesho) feeding a planning engine that weighs ACOS, return rates, listing reviews, stock levels and competitor pricing to set stock targets.' },
        { title: 'What was actually in the way', text: 'A task-based management structure: right for the survival phase, incompatible with post-funding scale. AI layered on top of it would amplify the mismatch, not solve it.' },
      ],
      quote: { text: 'They started with our procurement logic — understood every variable, every marketplace input. But what they found next had nothing to do with the brief we gave them.', by: 'Founding team, Month 4' },
    },

    solution: {
      lead: 'Two tracks, run in parallel: the procurement system that was asked for, and the management framework that was needed.',
      items: [
        { tag: 'Operational', title: 'Procurement AI', text: '7 to 8 marketplace data sources unified into one AI planning engine. ACOS, return rates, stock levels and competitor pricing are weighted by the company\'s actual business logic, so decisions take minutes instead of spreadsheet hours.' },
        { tag: 'Being set', title: 'OKR framework', text: 'Objectives and Key Results introduced as the management operating system, with department-level goals being set. It replaces task-based management with a goals framework the company can scale on.' },
        { tag: 'In design', title: 'AI task management', text: 'An AI-enabled task management system against OKRs. Every team member tracks tasks, reflects on performance and receives AI coaching against their own objectives.' },
      ],
    },

    process: {
      steps: [
        { when: 'Week 1 to 3', title: 'Discovery: the procurement logic', text: 'A deep dive into the 7 to 8 marketplace data sources, understanding the business reasoning behind every variable: ACOS weighting, return rate thresholds, competitor pricing triggers. The AI architecture was built from operational reality, not assumptions.', status: 'done' },
        { when: 'Week 4 to 6', title: 'The observation: the management structure', text: 'As the procurement build progressed, StratAI saw a task-based structure that suited the survival phase but not post-funding scale. Building AI on top of a task-based structure adds speed, not strength.', status: 'done' },
        { when: 'Month 3 to 4', title: 'The recommendation: OKRs before scaling AI', text: 'StratAI recommended OKRs as the management framework, as an honest observation and not a scope increase or an upsell. The founder acted immediately, with no second ask.', status: 'done' },
        { when: 'Month 4 onward', title: 'Both tracks in parallel', text: 'Procurement AI is operational and OKRs are being set across departments. Next is the AI-enabled task management system against those OKRs.', status: 'now' },
      ],
      note: { title: 'The 5-Layer Domain Test, applied', text: 'Industry, business model, process and human behaviour were all understood in depth. Layer 3, strategic context, was the discovery: a survival-stage management structure pursuing scale-stage ambitions.' },
    },

    results: {
      tone: 'pending',
      title: 'No outcome metric yet',
      text: 'The engagement is at Month 4 and the OKRs are still being set, so there is no outcome metric to report. This is where the work stands.',
      mode: 'status',
      rows: [
        { metric: 'Procurement AI planning system', value: 'Operational' },
        { metric: 'OKR framework', value: 'Being set across departments' },
        { metric: 'AI task management system', value: 'In design' },
        { metric: 'Founder\'s response to the OKR recommendation', value: 'Restructuring of the management framework begun within 2 weeks' },
      ],
    },

    impact: {
      lead: 'No financial figure is reported at Month 4. The impact so far is structural.',
      items: [
        { title: 'A founder who acted within 2 weeks', text: 'Two weeks after the observation was raised, the founder had begun restructuring the management framework, before being asked twice.' },
        { title: 'A scaling architecture, not just a faster process', text: 'Procurement AI, an OKR framework and AI task management together make a complete scaling architecture.' },
        { title: 'No scope change', text: 'The OKR recommendation was raised with no change request and no upsell. The retainer model made that possible; a fixed-cost model would have made it a change request.' },
      ],
      quotes: [
        { text: 'We are only in month four. There is no outcome metric yet — the OKRs are still being set. But the proof is in the action: a visionary founder, two weeks after we raised the observation, had already begun restructuring his management framework.', by: 'Palaniappan SN, Co-Founder, StratAI' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────── Lakshmi Krishna Naturals
  // The CMS row for this case mixes two projects: its summary, key takeaways, FAQs, tags and KPIs (19 markets, 32+
  // customers, 8 hrs per analyst, 103,000 emails, 13 mailboxes) describe an email-intelligence engagement (the
  // short_answer names Precot), while its challenge, solution and story describe this client's chatbot and CRM
  // project. Those figures are not shown as this client's results: `hideKpis` drops the tiles and `override`
  // replaces the mismatched CMS fields with text taken from this project's own story. Remove `override` and
  // `hideKpis` once the CMS row has been corrected. (This case study's FAQs are written in faqs.js, which wins over the CMS ones.)
  'ai-ecommerce-customer-intelligence-automation': {
    basis: 'reported',
    basisNote: 'Outcomes reported · no figures published',
    hideKpis: true,
    strip: [{ value: '6', label: 'Connected AI components' }, { value: '1', label: 'Unified customer data system' }],
    override: {
      intro: 'A full-stack AI system that unifies website, WhatsApp and CRM customer data, qualifies leads with a chatbot and follows up automatically, moving the brand from reactive support to proactive revenue generation.',
      tags: ['E-commerce', 'AI automation', 'Customer intelligence', 'WhatsApp chatbot', 'CRM integration'],
      takeaways: [
        'Website chats, WhatsApp conversations, CRM and order history now sit in one structured system.',
        'An AI agent mines past conversations for buying intent, common objections and frequently asked questions.',
        'A real-time chatbot qualifies leads, recommends products and guides customers through the purchase.',
        'Automated follow-ups re-engage customers who dropped off, based on their behaviour and intent.',
        'Leads are scored and segmented in the CRM so sales and marketing focus on high-intent prospects.',
      ],
      faqs: [],
    },

    industry: {
      lead: 'E-commerce. Lakshmi Krishna Naturals sells across its website, marketplaces and WhatsApp, and wanted one view of every customer interaction.',
      facts: [
        ['Industry', 'E-commerce'],
        ['Client', 'Lakshmi Krishna Naturals'],
        ['Sales channels', 'Website, marketplaces and WhatsApp'],
        ['Touchpoints', 'Website chats, WhatsApp conversations, CRM and order history'],
      ],
    },

    problem: {
      lead: 'The brand sold across several channels but had no unified view of its customers, so interest was lost somewhere between an inquiry and a purchase.',
      points: [
        { title: 'Fragmented customer data', text: 'Customer data was spread across the website, marketplaces and WhatsApp.' },
        { title: 'No tracking of intent', text: 'Customer queries and buying intent were not tracked in any structured way.' },
        { title: 'Drop-offs before purchase', text: 'High drop-offs in the journey from inquiry to purchase.' },
        { title: 'Manual follow-ups', text: 'Follow-ups were manual, which meant delayed responses and lost sales.' },
        { title: 'Unused conversation history', text: 'No actionable insight was drawn from historical customer conversations.' },
      ],
    },

    solution: {
      lead: 'A full-stack AI system for customer intelligence and engagement, moving the brand from fragmented communication to one central intelligence layer.',
      items: [
        { title: 'Centralised customer data', text: 'Website chats, WhatsApp conversations, CRM and order history unified in a single structured system.' },
        { title: 'Conversation analysis agent', text: 'An AI agent analyses historical conversations to find purchase intent, common objections and frequently asked questions.' },
        { title: 'WhatsApp chatbot', text: 'A real-time conversational chatbot that qualifies leads, understands customer problems, recommends products and guides users through the purchase.' },
        { title: 'Automated follow-ups', text: 'Personalised messages, triggered by user behaviour and intent signals, re-engage customers who dropped off.' },
        { title: 'Lead scoring and segmentation', text: 'Every interaction is logged and synced with the CRM, where leads are scored and segmented automatically so sales and marketing focus on high-intent prospects.' },
        { title: 'Vector knowledge base', text: 'A vector database lets the AI learn from past interactions and answer with context, getting smarter over time.' },
      ],
    },

    process: {
      steps: [
        { when: 'Stage 1', title: 'Connect', text: 'Website chats, WhatsApp conversations, CRM and order history were unified into a single structured system.' },
        { when: 'Stage 2', title: 'Understand', text: 'An AI agent analysed the historical conversations to find purchase intent, common objections and frequently asked questions.' },
        { when: 'Stage 3', title: 'Engage', text: 'That intelligence powers a real-time chatbot that qualifies leads and recommends products, plus automated follow-ups for customers who dropped off.' },
        { when: 'Stage 4', title: 'Convert and learn', text: 'Every interaction is logged in the CRM, where leads are scored and segmented. A vector knowledge system keeps the AI learning from past interactions.' },
      ],
    },

    results: {
      tone: 'reported',
      title: 'Outcomes reported, no figures published',
      text: 'The outcomes below are described for this project. No before-and-after figures have been published for it.',
      mode: 'status',
      rows: [
        { metric: 'Response time', value: 'Faster, with near-instant engagement' },
        { metric: 'Lead-to-conversion rate', value: 'Improved' },
        { metric: 'Customer understanding', value: 'Better understanding and segmentation' },
        { metric: 'Manual workload', value: 'Reduced for support and sales teams' },
        { metric: 'Capacity', value: 'A scalable system that can handle high volumes of customer interactions' },
      ],
    },

    impact: {
      lead: 'The brand shifted from reactive customer support to proactive, AI-driven revenue generation.',
      items: [
        { title: 'Proactive revenue generation', text: 'Customers are engaged and followed up at the right moment instead of waiting to be answered.' },
        { title: 'Sales and marketing focus', text: 'High-intent prospects are identified automatically, so teams can run targeted campaigns and follow-ups where conversion is most likely.' },
        { title: 'Scale without extra workload', text: 'Manual work falls for support and sales, and the system can take a growing volume of conversations.' },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────────────────── Symphony Furnishings (blog-post backed)
  'symphony-furnishings-ai-transformation-case-study': {
    basis: 'measured',
    basisNote: 'Measured results · 2-year engagement',
    kpiKinds: { 'QUOTE TIME': 'result', 'STITCHING SHEET': 'result', 'FABRICS PER MONTH': 'result', 'ENGAGEMENT': 'scope' },

    industry: {
      lead: 'Furniture and furnishings manufacturing. Symphony Furnishings, a Coimbatore company, makes and installs custom curtains and blinds, with stores across Tamil Nadu. Every project begins with a quote.',
      facts: [
        ['Industry', 'Furniture and furnishings manufacturing'],
        ['Client', 'Symphony Furnishings, Coimbatore'],
        ['Size', 'About 60 people, 10 to 12 salespeople'],
        ['Stores', 'Coimbatore and Madurai, plus a new store in Chennai'],
        ['Engagement', 'Began as strategy consulting; now a 2-year, 5-phase AI transformation'],
        ['Status', 'Quoting system, fabric database and pipeline dashboard live; architect portal in testing'],
      ],
    },

    problem: {
      lead: 'Every quote, for every room, window and fabric combination, had to pass through two people in Coimbatore. The logic that produced a price existed nowhere in writing.',
      points: [
        { value: '2 people', title: 'Could price a quote', text: 'The founder and one senior employee. The interaction logic between fabric, pleat, repeat, height and stitching cost lived in their heads.' },
        { value: '30 min to 1.5 hrs', title: 'Per quote', text: 'A single-room quote took 30 minutes and a multi-room project up to 1.5 hours.' },
        { value: '12 salespeople', title: 'Could not quote on their own', text: 'Across two stores, nobody else was equipped to quote. A customer in the Madurai store could go home without a number.' },
        { title: 'The lost golden hour', text: 'A customer who leaves the store without a quote has time to reconsider, compare and look elsewhere. A quote delivered in the store converts differently from one delivered the next day.' },
      ],
    },

    solution: {
      lead: 'Five connected systems, each built on the one before. The first used no AI at all.',
      items: [
        { tag: 'Live', title: 'Quoting system · Zoho Creator, no AI', text: 'The founder\'s pricing logic encoded in a configured system that any salesperson can use. The same data also generates the stitching sheet for every confirmed order automatically.' },
        { tag: 'Live', title: 'Fabric intelligence · AI database', text: 'AI reads each fabric and captures 12 to 15 attributes, such as colour, pattern type, pattern size, GSM and architectural style, turning a physical catalogue into a searchable database.' },
        { tag: 'In testing', title: 'Architect portal · natural language search', text: 'Architects type a prompt such as "grey with floral pattern" and get matching fabrics back in two seconds, ranked by relevance.' },
        { title: 'Content engine · mood boards and blogs', text: 'From a fabric combination the founder selects, the system generates a mood board and a blog post, then publishes both to the website and Pinterest once the founder approves.' },
        { tag: 'In development', title: 'Closed-loop quote system', text: 'Links the fabric portal to the quoting system, so a confirmed fabric selection generates the quote automatically with no re-entry.' },
      ],
    },

    process: {
      steps: [
        { when: 'The start', title: 'Strategy consulting', text: 'The engagement began as a general strategy project for a 60-person company. The quoting bottleneck came out of that work, not out of a brief.', status: 'done' },
        { when: 'Phase 01 · 3 to 4 weeks, then build', title: 'Digitising the founder\'s knowledge', text: 'Three to four weeks of structured sessions with the founder to capture every pricing variable, interaction and exception, then built into Zoho Creator.', status: 'done' },
        { when: 'Phase 02', title: 'Fabric intelligence, scaled in three steps', text: '2A: a person photographs each fabric and AI extracts the attributes (200 fabrics a month). 2B: brand catalogue PDFs and an n8n workflow (1,500 a month). 2C: Claude models handle full catalogues (5,000 a month).', status: 'done' },
        { when: 'Phase 03', title: 'Architect portal', text: 'Natural language search over the fabric database, now in internal testing with a soft launch imminent.', status: 'now' },
        { when: 'Phase 04', title: 'Content engine', text: 'Mood boards and blog posts generated from the fabric database. The target is 300 blogs and 1,000+ Pinterest mood boards within a year.' },
        { when: 'Phase 05', title: 'The closed loop', text: 'About six months from completion at the time of writing: linking the portal and the quoting system.', status: 'next' },
      ],
      note: { title: 'Nothing after Phase 01 was planned up front', text: 'Each use case revealed the next. The stitching sheet was found because the quoting system held all the variables, and the fabric database was proposed because the quoting work showed the architect referral problem.' },
    },

    results: {
      tone: 'measured',
      title: 'Measured results',
      text: 'Phase 01 and the fabric database, as recorded in the engagement.',
      mode: 'compare',
      rows: [
        { metric: 'Quote generation time', before: '30 min to 1.5 hours', after: '15 to 45 minutes', note: 'A 50% reduction.' },
        { metric: 'Stitching sheet generation', before: '1 to 1.5 hours per order', after: '2 seconds', note: 'Generated automatically from the quote data.' },
        { metric: 'Who can quote', before: '2 people, Coimbatore only', after: 'All 10 to 12 salespeople, in all stores' },
        { metric: 'Madurai store', before: 'Dependent on Coimbatore', after: 'Fully independent' },
        { metric: 'New store onboarding', before: 'Needed retraining on tacit logic', after: 'Plug in and operate from day one', note: 'The Chennai store onboarded directly onto the system.' },
        { metric: 'Price changes', before: 'Manual update to each store', after: 'One master update reaches every store' },
        { metric: 'Fabrics catalogued per month', before: 'An unstructured physical catalogue', after: '5,000', note: 'Up from 200 a month, then 1,500 with n8n, then 5,000 with Claude.' },
      ],
    },

    impact: {
      lead: 'Knowledge, quoting capacity, fabric discovery and marketing production no longer limit growth. The constraints that remain are scaling constraints, which are good ones to have.',
      items: [
        { title: 'Experts freed from the bottleneck', text: 'The two people who held the pricing knowledge moved to higher-value work: supporting new stores, handling complex customer cases and training the team on product knowledge.' },
        { title: 'Quotes in the store', text: 'Any salesperson in any store can quote while the customer is still there, instead of the customer leaving without a number.' },
        { title: 'New stores run from day one', text: 'A new store connects to the system and operates immediately, with no retraining on tacit knowledge.' },
        { title: 'Early demand from abroad', text: 'During friends-and-family testing of the architect portal, an architect in Singapore asked for a login.' },
        { tag: 'Estimate', title: 'A market position that takes about two years to copy', text: 'In an industry where most competitors still carry physical catalogues, the estimated lead time before a competitor could replicate the database, portal and content engine is two years.' },
      ],
    },
  },
}

// Fallback for a case study added in the CMS that has no entry above: build the six parts from its CMS fields.
// Parts with no data are left out, and the remaining parts are numbered in order.
export function buildFallback(cs, kpis) {
  const paras = t => String(t || '').split(/\n{2,}/).map(s => s.trim()).filter(Boolean)
  const list = t => String(t || '').split('\n').map(s => s.trim()).filter(Boolean)
  const r = cs.results && typeof cs.results === 'object' ? cs.results : {}
  const steps = [['status', 'Status'], ['tracking', 'Results tracking'], ['outlook', 'Outlook']]
    .filter(([k]) => typeof r[k] === 'string' && r[k].trim())
    .map(([k, title]) => ({ when: title, title: r[k] }))
  const challenge = paras(cs.challenge)
  const challengeLines = challenge.length > 1 ? list(challenge.slice(1).join('\n')) : []
  return {
    basis: null,
    industry: {
      lead: [cs.industry, cs.client].filter(Boolean).join(' · '),
      facts: [['Industry', cs.industry], ['Client', cs.client]].filter(([, v]) => v),
    },
    problem: cs.challenge ? {
      lead: challenge[0],
      points: challengeLines.map(t => ({ title: t })),
    } : null,
    solution: cs.solution ? { lead: paras(cs.solution)[0], items: list(paras(cs.solution).slice(1).join('\n')).map(t => ({ title: t })) } : null,
    process: steps.length ? { steps } : null,
    results: kpis.length ? {
      tone: 'measured', title: 'Results', text: r.note || '', mode: 'status',
      rows: kpis.map(k => ({ metric: k.label, value: [k.value, k.description].filter(Boolean).join(' · ') })),
    } : null,
    impact: null, // the CMS has no business-impact field; key takeaways are shown separately above the parts
  }
}
