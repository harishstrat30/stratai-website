// Engineering Drawing AI page (/solutions/engineering-drawing-ai/), built 2026-12-22 from "solutions engineering-drawing-ai – page mockup.pdf" (9 pages).
// The text is the owner's, written as given, except:
//  - the three "[Confirm ...]" notes in the mockup: the NDA line under the form and the "Are our customers' drawings kept confidential?" answer are now filled in
//    with the NDA / data wording the owner's own site copy used before (src/components/home/content.js: NDA before the audit, data can stay in your own environment,
//    no marketing use without written approval) and the mockup's own example sentence; the owner still has to CONFIRM them (and say where drawings are stored, who
//    can see them and whether they train models, which the site never stated). On 2026-12-22 the owner asked for both to be written out, so the answer also says
//    drawings are used only for the audit and the project. The "[Confirm supported formats]" answer was written on the same day from the usual neutral formats
//    (in: PDF, scans, photos, DXF, DWG; out: STEP, IGES, DXF, Excel, PDF) because the owner did not send a list: the owner must CONFIRM it before it goes live;
//  - the small label above the headline is left out, as on every other page of the site since 2026-12-18;
//  - the demo video slot: the owner's trailer file plays in the hero since 2026-12-24 (see VIDEO below); the audit form card shows only if VIDEO has neither a url nor a file;
//  - the options of the form's "What do you want AI to do with your drawings?" dropdown (only the first one is in the mockup), the title and the
//    description for search (the mockup has no SEO spec) were written to match the page.
// Link pieces: a string, or [label, href] for a link (see Pieces in ../industry-page/IndustryPage.jsx).

import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/nav'

const BASE = 'https://stratai.io'
export const PATH = '/solutions/engineering-drawing-ai/'
export const NAME = 'Engineering Drawing AI'
export const SOURCE = 'solutions-engineering-drawing-ai'
export const PAGE_LABEL = 'Engineering Drawing AI page'

const wa = text => `https://wa.me/918925313148?text=${encodeURIComponent(text)}`
export const WA_DRAWING = wa('Hi StratAI, I would like to send a sample drawing for engineering drawing AI.')
export const WA_ENGINEER = wa('Hi StratAI, I would like to talk to an engineer about engineering drawing AI.')
export const WA_GENERAL = wa('Hi StratAI, I would like to know more about engineering drawing AI.')

// The "2D to 3D" demo video (UC05, 20 seconds). The owner's own trailer file is on the page: public/videos/engineering-drawing-ai.mp4
// (1280x720, 2.7 MB, made from "StratAI Trailer UC05 - 2D to 3D Engineering (20s).mp4" on 2026-12-24) with a poster frame. It loads nothing until a visitor presses play.
// Once the video is on YouTube, put its link in `url`: the page then shows the YouTube player instead and the VideoObject uses the YouTube address.
// If both `url` and `file` are empty the hero shows the audit form card.
export const VIDEO = {
  url: '',
  file: '/videos/engineering-drawing-ai.mp4',
  poster: '/videos/engineering-drawing-ai-poster.jpg',
  width: 1280, height: 720,
  uploadDate: '2026-12-24T12:00:00+05:30',   // full ISO 8601 with a time zone: Google Search Console flags a bare date ("missing a timezone")
  title: 'A 2D drawing becomes a 3D model: engineering drawing AI demo',
  caption: 'Watch: a 2D drawing becomes a 3D model in 20 seconds.',
  description: 'A 20-second StratAI trailer for engineering drawing AI: a 2D heat exchanger drawing is read, understood from the front, top and section views, and rebuilt as a part-by-part 3D model that links back to the drawing.',
}

// Title (58 characters), description (153) and serviceType are from "SEO, AEO & GEO spec for this page.pdf" (22 Dec 2026).
export const META = {
  title: 'Engineering Drawing AI | 2D to 3D CAD Conversion | StratAI',
  description: 'Turn 2D engineering drawings into 3D CAD models, BOMs and quotes with AI. Built in Coimbatore for Indian manufacturers. Engineer-reviewed. Free AI audit.',
  updated: '22 December 2026',
  updatedISO: '2026-12-22',
  serviceType: '2D to 3D CAD conversion',
  audience: 'Manufacturers, foundries, pump makers, auto-component suppliers and CNC job shops',
}

export const FORM_OPTIONS = [
  'Quote faster from customer drawings',
  'Convert 2D drawings to 3D models',
  'BOM extraction from drawings',
  'Digitise and search our old drawings',
  'Not sure yet',
]

export const HERO = {
  // The big brand headline (a paragraph with the look of the headline, as on the other Services and industry pages); the page's one H1 is the keyword line `h1` below it. Written by me 2026-12-28: the owner must confirm.
  brand: ['A drawing at 4 pm. ', 'A quote by morning.'],
  h1: 'Engineering drawing AI that turns 2D drawings into 3D models, BOMs and quotes',
  lead: 'Your OEM sends a PDF drawing at 4 pm and wants a price by morning. Our AI reads the drawing, builds the 3D model, pulls out every dimension and part, and hands your engineer a draft to check. The quote goes out the same day — not next week.',
  buttons: [['Book my free AI audit →', 'audit'], ['WhatsApp us a sample drawing', WA_DRAWING]],
  ticks: ['Engineer reviews every AI output', 'Works with your existing CAD & ERP', 'Built in Coimbatore'],
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Co-founder',
  // The short hero form (DrawingHeroForm.jsx, made like the home page's audit form): heading, a bold first part + the rest of the line under it, the button.
  form: {
    heading: 'Try it on your own drawing',
    subBold: 'Half-day · No fee · No commitment.',
    sub: 'Bring one real drawing and we show you what the AI drafts from it.',
    button: 'Book my free AI audit →',
  },
}

export const WHAT = {
  h2: 'What is engineering drawing AI?',
  p: 'Engineering drawing AI is software that reads 2D technical drawings (PDFs, scans or DXF files) and turns them into usable data: 3D CAD models, dimensions, tolerances and bills of materials (BOMs). Estimators use it to quote faster, and engineers use it to stop redrawing old parts. At StratAI, a qualified engineer always checks every AI output before it is used.',
  shortH: 'In short',
  short: [['Input', '2D drawing (PDF, scan, DXF, DWG)'], ['Output', '3D model, BOM, dimension sheet, quote draft'], ['Who checks it', 'your engineer'], ['Results', 'measurable in your P&L within 6 months']],
}

export const TAKEAWAYS = {
  h2: 'Key takeaways',
  items: [
    'Engineering drawing AI reads 2D drawings and drafts 3D models, dimension sheets, BOMs and quote inputs.',
    'AI drafts, people decide: an engineer reviews every output before it is used.',
    'The biggest payoff is usually quoting — replying to OEM RFQs in hours, not days.',
    'It is built for Coimbatore’s foundries, pump makers, auto-component suppliers and CNC job shops.',
    'You start with a free half-day audit, and results are measured in your P&L within 6 months.',
  ],
}

export const STATS = [
  ['12+', 'AI use cases running in production'],
  ['90%+', 'client retention on retainer'],
  ['6 months', 'to results you can see in the P&L'],
  ['Anthropic Registered Partner', 'building on Claude for manufacturers', 'partner'],
]

export const PROBLEM = {
  eyebrow: 'The problem',
  h2: 'Why does manual drawing work cost manufacturers time and orders?',
  p: 'Your best engineers are hired to design and solve problems. Instead, they spend hours reading drawings line by line, re-modelling parts that already exist, and typing dimensions into spreadsheets for the estimator. Researchers call building 3D models by hand “tedious, time-consuming, and requires a lot of human effort” (IEEE, 2022). And it is not just your factory:',
  stats: [
    ['51%', 'of an engineer’s time goes on actual design work. The rest is lost to searching, re-work and admin.', 'Dassault Systèmes research'],
    ['48%', 'of engineers spend at least one hour every day just searching for parts and part data.', 'Siemens'],
    ['65%', 'of quoting time is spent gathering and checking data — not on pricing.', 'Fictiv State of Manufacturing 2025'],
    ['2D', 'drawings are still the main record of manufacturing intent in many factories, even where 3D CAD is used.', 'arXiv 2602.18296 (2026)'],
  ],
  quote: { text: 'Many manufacturers take days to respond to RFQs.', by: 'Straight North,', title: 'How manufacturers can improve RFQ conversion rates', after: 'By then, the buyer is already talking to a faster supplier. Drawing work is usually what holds the quote up.' },
}

export const FAMILIAR = {
  eyebrow: 'Sound familiar?',
  h2: 'How many orders did you lose last month because a quote was late?',
  p: 'In a free half-day audit we measure the hours your team spends on drawings and quotes, and show you what AI can take off their desk.',
  buttons: [['Find my hidden hours →', 'audit'], ['Talk to an engineer', WA_ENGINEER]],
}

export const BUILD = {
  eyebrow: 'What we build',
  h2: 'What does engineering drawing AI do for your team?',
  p: 'Five connected capabilities. Start with the one that hurts most — most manufacturers start with quoting.',
  items: [
    ['2D to 3D CAD conversion', ['AI reads the front, top and side views of a drawing and builds a draft 3D model your designer can open, check and finish — instead of modelling from scratch.']],
    ['Drawing data extraction: dimensions, tolerances & GD&T', ['Every dimension, tolerance, surface finish and title-block field is pulled into a clean sheet. Tight tolerances are flagged so nothing is missed at quoting.']],
    ['BOM extraction from engineering drawings', ['Assembly drawings become a structured bill of materials — part numbers, quantities, materials — ready for your ERP or purchase team.']],
    ['AI quoting from drawings (RFQ automation)', ['Material, weight, machining features and past prices combine into a first quote draft. Your estimator reviews and sends it. Connects to ', ['Revenue AI', '/solutions/revenue-ai/'], '.']],
    ['Legacy drawing digitisation & search', ['Decades of paper and scanned drawings become searchable. Ask “show me every flange we made in SS304 since 2015” and get the answer in seconds.']],
  ],
  start: { h3: 'Not sure where to start?', p: 'In a free half-day audit we rank 3–5 AI use cases by their impact on your P&L.', link: 'Get my use cases ranked →' },
}

export const HOW = {
  eyebrow: 'How 2D to 3D CAD conversion works',
  h2: 'How does AI convert a 2D drawing into a 3D CAD model?',
  steps: [
    ['Upload the drawing', 'PDF, scan, photo, DXF or DWG — from email, a shared folder or WhatsApp.'],
    ['AI reads views & title block', 'It identifies views, dimensions, tolerances, material and notes.'],
    ['Drafts the 3D model & data', 'A 3D model, dimension sheet and BOM are drafted, with unclear items flagged.'],
    ['Your engineer approves', 'A human checks the flags and signs off. The AI learns from each correction.'],
    ['Sent to CAD, ERP or quote', 'The approved output flows into your CAD tool, ERP or quotation.'],
  ],
  quote: { text: '2D drawings remain the authoritative source of symbolic manufacturing semantics.', by: 'Khan et al.,', title: 'arXiv 2602.18296', year: ' (2026)', after: 'In plain words: the drawing is still the truth, and its notes depend on context. That is why our AI drafts and your engineer decides — speed without risking a wrong part.' },
}

export const SEND = {
  eyebrow: 'See it on your own part',
  h2: 'Send one drawing on WhatsApp. See the 3D model it becomes.',
  p: 'Pick any casting, machined part or assembly. We’ll show you what the AI drafts from it — dimensions, BOM and model.',
  buttons: [['WhatsApp a drawing →', WA_DRAWING], ['Book my free AI audit', 'audit']],
}

export const STORY = {
  eyebrow: 'A familiar story',
  h2: 'A Tuesday in a Coimbatore machine shop — before and after drawing AI',
  p: 'Illustrative scenario based on how RFQs typically reach job shops and foundries.',
  before: { h3: 'Before', rows: [
    ['4:10 pm', 'An OEM emails 14 PDF drawings and wants prices by Friday.'],
    ['Wednesday', 'Ramesh, the only senior engineer who can read the GD&T, is stuck on a breakdown on the shop floor. The drawings wait.'],
    ['Thursday night', 'He models six parts, guesses weights for the rest, and the estimator types it all into Excel.'],
    ['Friday', 'The quote goes out at 7 pm. A competitor in Gujarat quoted on Wednesday.'],
  ] },
  after: { h3: 'After', rows: [
    ['4:10 pm', 'The same 14 drawings land in a shared folder.'],
    ['4:30 pm', 'AI has drafted 3D models, dimension sheets and material weights for all 14, with 9 items flagged for review.'],
    ['Wednesday 10 am', 'Ramesh spends 90 minutes checking flags instead of two days modelling.'],
    ['Wednesday noon', 'The quote is with the buyer. Ramesh is back on the floor.'],
  ] },
}

export const COMPARE = {
  eyebrow: 'Side by side',
  h2: 'Manual drawing work vs engineering drawing AI',
  head: ['Task', 'Done manually', 'With engineering drawing AI'],
  rows: [
    ['Reading a new drawing', 'A senior engineer reads each view and note by hand', 'AI reads views, dimensions and notes; the engineer checks flags'],
    ['2D to 3D CAD conversion', 'Modelled from scratch in CAD', 'A draft 3D model is ready to review and finish'],
    ['BOM and dimensions', 'Typed into Excel, line by line', 'Extracted into a structured sheet, ready for ERP'],
    ['Quoting an RFQ', 'Waits for whoever can read the drawing', 'Quote inputs drafted the same day'],
    ['Finding old drawings', 'Searching folders and paper files', 'Ask in plain English and get matching drawings'],
    ['Who signs off', 'Your engineer', 'Still your engineer'],
  ],
}

export const BENEFITS = {
  eyebrow: 'What moves in your P&L',
  h2: 'Benefits of AI for engineering drawings',
  items: [
    ['↓', 'Quote turnaround time', 'From days to hours, so you answer while the buyer is still deciding.'],
    ['↑', 'RFQ win rate', 'Faster, more accurate quotes win more of the orders you bid for.'],
    ['↓', 'Engineering hours per drawing', 'Senior engineers review instead of redraw, and get time back for real design.'],
    ['↓', 'Rework from misread drawings', 'Flagged tolerances and notes mean fewer wrong parts reaching the machine.'],
  ],
  quote: { text: 'Speed commands a pricing premium.', by: 'Docket,', title: 'Why Speed-to-Quote Is the #1 Win Rate Variable in Manufacturing Sales', year: ' (2026)', after: 'Fast responders don’t just win more RFQs — they can hold their price instead of discounting to catch up.' },
}

export const WHO = {
  eyebrow: 'Who it’s for',
  h2: 'Engineering drawing AI for manufacturers in Coimbatore and across India',
  p: 'Coimbatore is called the Pump City of Asia, has around 410 small-scale foundry units, and supplies up to 30% of components to carmakers like Maruti Suzuki and Tata Motors. Every one of those businesses runs on drawings. We build for them first.',
  items: [
    ['Foundries & castings', 'Pattern and casting drawings to 3D, with weight and material for instant costing.', ['AI in aluminium die casting →', '/blog/ai-aluminium-die-casting-india/']],
    ['Pumps, motors & valves', 'Impeller, casing and shaft drawings turned into reusable models and BOMs.'],
    ['Auto components (Tier 1–3)', 'Respond to OEM RFQs faster with tolerance-aware quote drafts.', ['How OEMs drive AI in tier suppliers →', '/blog/ai-in-manufacturing-oems-drive-ai-adoption-tier-suppliers/']],
    ['CNC job shops & precision machining', 'Machining features read from the drawing to estimate cycle time and cost.'],
    ['Textile machinery & spares', 'Old spare-part drawings digitised and searchable for repeat orders.', ['AI for textile spinning →', '/industries/textile-spinning/']],
    ['Medical device manufacturers', 'Traceable drawing data for tight-tolerance, regulated parts.', ['AI for medical devices →', '/industries/medical-devices/']],
  ],
}

export const FIT = {
  h2: 'Is engineering drawing AI right for your factory?',
  good: { h3: 'A good fit if you…', items: ['quote from customer drawings every week', 'depend on one or two people who can read complex drawings', 're-model parts you have made before', 'keep years of drawings in folders or on paper'] },
  notYet: { h3: 'Not the first step if you…', items: ['receive only a handful of drawings a month', 'already work fully in 3D with model-based definition', 'need a fully automatic system with no human check'], note: 'The free audit will tell you honestly which AI use case should come first.' },
}

export const VISIT = {
  eyebrow: 'Coimbatore manufacturers',
  h2: 'Making castings, pumps or machined parts? We’ll come to your plant.',
  p: 'Our team is in Saravanampatti. We spend the audit on your shop floor, with your drawings and your estimator — not in a meeting room.',
  buttons: [['Book a plant visit →', 'audit'], [`Call ${PHONE_DISPLAY}`, PHONE_TEL]],   // as in the mockup: two buttons, like the HR AI page
}

export const WHY = {
  eyebrow: 'Why StratAI',
  h2: 'Why manufacturers choose StratAI for CAD and drawing automation',
  items: [
    ['We work on the factory floor, not just in slides', ['Our team is in Coimbatore and visits plants across Tamil Nadu, Kerala and Karnataka.']],
    ['Engineer-in-the-loop by design', ['AI drafts; your engineer approves. No part goes to the machine unchecked.']],
    ['Built around the tools you already use', ['We connect to your existing CAD, ERP and quoting process — see ', ['ERP and AI integration', '/blog/erp-ai-integration-manufacturing/'], '.']],
    ['We stay until it shows in your P&L', ['We stay on retainer until results appear — typically within 6 months — not a pilot and a hand-over.']],
  ],
  card: {
    quote: 'All use cases came to mind only as we went deeper into the previous use case.',
    by: ['Palaniappan SN, Co-founder, StratAI, on the ', ['Symphony Furnishings project', '/blog/symphony-furnishings-ai-transformation-case-study/']],
    after: 'That is why we start drawing AI with one workflow — usually quoting — and grow from there.',
    // Since 2026-12-24 the card shows the picture the owner supplied (public/team/engineering-drawing-team.webp, cropped to 3:2 from a 1152x864 file): four people at a table
    // in front of a mill floor. It looks like a generated picture, not a photograph of StratAI's own team, so the alt text describes the scene without naming anyone and a small
    // "Illustrative image." note sits under it. If it is a real photo of real people who agreed to appear, set a true alt and remove `note`. The earlier drawn illustration
    // (public/illustrations/engineering-drawing-team.svg) is kept as a fallback.
    photo: { src: '/team/engineering-drawing-team.webp', alt: 'Engineers and an estimator discussing drawings and quotes at a table, with a manufacturing floor behind them', width: 1200, height: 800, note: 'Illustrative image.' },
    team: [['Palaniappan SN', '/team/palani-avatar.webp'], ['Harish Kumaar Anandaraj', '/team/harish-avatar.webp'], ['Arvin M', '/team/arvin-avatar.webp']],
    teamLink: ['meet the team', '/about-us/#team'],
  },
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'Engineering drawing AI is new. Our results in Coimbatore factories are not.',
  p: 'Engineering drawing AI is our newest system, so we don’t have a published case study for it yet — and we won’t invent one. Here is what the same team has already delivered for manufacturers in Coimbatore and Tirupur.',
  items: [
    ['50%', 'less time per quote at Symphony Furnishings, Coimbatore: 30–90 minutes down to 15–45', ['Read the case study →', '/blog/symphony-furnishings-ai-transformation-case-study/']],
    ['1.5 hrs → 2 sec', 'to produce a stitching sheet per order, now generated automatically at Symphony Furnishings', ['See how →', '/blog/symphony-furnishings-ai-transformation-case-study/']],
    ['3:45 → 1:45', 'minutes of QC time per garment at a Tirupur buying house', ['Read the case study →', '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/']],
    ['4 months', 'to take procurement AI live for a manufacturer', ['See Procurement AI →', '/solutions/procurement-ai/']],
  ],
  more: ['See more in our ', ['case studies', '/case-studies/'], ' and ', ['client stories', '/testimonials/'], '.'],
  measure: { h3: 'How we will measure your drawing AI results', p: 'In the deep dive we record your starting point, then track the same numbers every month:', items: ['Engineering hours per drawing', 'RFQ-to-quote turnaround time', 'Share of AI drafts needing correction', 'Quote win rate on drawing-based RFQs'] },
  pilot: { h3: 'Become an early pilot partner', p: 'We are working with a small number of manufacturers to roll out engineering drawing AI on real drawings. Your results could be the first case study on this page.', link: 'Apply through the free AI audit →' },
}

export const TURN = {
  eyebrow: 'Your turn',
  h2: 'Your drawings. Your numbers. Measured from day one.',
  p: 'Book the free audit and we will baseline your hours per drawing and quote turnaround, so you know exactly what AI changes.',
  buttons: [['Book my free AI audit →', 'audit'], ['WhatsApp us', WA_GENERAL]],
}

export const PROCESS = {
  eyebrow: 'How we work',
  h2: 'How an engineering drawing AI project with StratAI works',
  steps: [
    ['Step 1 · Free · Half a day', 'Free AI audit', 'We look at your drawings, quoting process and systems, and rank 3–5 AI use cases by P&L impact. No fee, no commitment.'],
    ['Step 2 · 1 month', 'Deep dive on your own drawings', 'We test the AI on a sample of your real drawings and measure accuracy and time saved before you commit to a build.'],
    ['Step 3 · Ongoing', 'Build & retainer', 'We build, connect it to your CAD and ERP, train your team, and stay until results show in the P&L.'],
  ],
  link: ['See our full engagement model →', '/engagement-model/'],
}

export const TRY = {
  eyebrow: 'Try it on your drawing',
  h2: 'Send us one drawing. See what AI pulls out of it.',
  p: 'Book your free AI audit and bring one real drawing — a casting, a machined part or an assembly. We’ll show you the 3D model, dimension sheet and BOM the AI can draft from it.',
  visit: 'Saravanampatti, Coimbatore, Tamil Nadu',
  nda: 'We sign your NDA before you share any customer drawing.',
  form: { label: 'What do you want AI to do with your drawings?', button: 'Book my free AI audit' },
  whatsapp: ['Or send a drawing on WhatsApp', WA_DRAWING],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Engineering drawing AI: common questions',
  items: [
    { q: 'Can AI convert a 2D PDF drawing into a 3D CAD model?', a: ['Yes. AI can read the orthographic views of a clean drawing and draft a 3D model. Simple and medium-complexity parts convert well; complex assemblies need more engineer review. Your engineer always checks the model before it is used.'] },
    { q: 'How accurate is AI at reading engineering drawings?', a: ['It depends on drawing quality and part type. That is why our deep dive measures accuracy on your own drawings before you invest, and why every unclear dimension is flagged for a human.'] },
    { q: 'Will it work with scanned or hand-drawn legacy drawings?', a: ['Yes, scanned and photographed drawings can be read, though older and faded drawings produce more flags for review. Digitising your legacy drawings is often the first quick win.'] },
    { q: 'Which CAD and ERP systems does it work with?', a: ['We read 2D drawings as PDF, scanned or photographed images, DXF and DWG. We deliver 3D models as STEP or IGES, 2D drawings as DXF, and BOMs and dimension sheets as Excel or PDF. STEP and IGES open in all major CAD tools, including SolidWorks, Autodesk Inventor, Creo, CATIA and Siemens NX, and the BOM data can be loaded into your ERP. We confirm the exact setup for your plant during the audit.'] },
    { q: 'How much does engineering drawing AI cost in India?', a: ['The audit is free. The cost of a build depends on drawing volume and integrations. Read our guide to ', ['AI consulting cost for manufacturing in India', '/blog/ai-consulting-cost-for-manufacturing-india/'], '.'] },
    { q: 'Are our customers’ drawings kept confidential?', a: ['Yes. We sign your NDA before you share any customer drawing, and we use your drawings only for your audit and your project. Your data, drawings and results never appear in our marketing without your written approval. Sensitive data can stay in your own environment, and we build on enterprise-grade AI as an Anthropic Claude partner. If you have specific confidentiality requirements, we agree them with you in the NDA before the audit starts.'] },
    { q: 'Do you have a case study for engineering drawing AI?', a: ['Not yet — it is our newest system. We share results from our other systems in Coimbatore and Tirupur factories, and the deep dive measures accuracy and time saved on your own drawings before you commit.'] },
    { q: 'Will AI replace our design engineers?', a: ['No. AI takes the repetitive part — reading, re-modelling and typing dimensions. Your engineers review, decide and sign off, and get time back for real design work.'] },
    { q: 'How long before we see results?', a: ['Most clients see measurable results in their P&L within 6 months of the build starting. The free audit takes half a day.'] },
  ],
}

export const GLOSSARY = {
  h2: 'Engineering drawing terms, explained',
  terms: [
    ['2D engineering drawing', 'A flat technical drawing showing a part from several views, with dimensions, tolerances and notes.'],
    ['3D CAD model', 'A digital solid model of the part, used for design, machining, simulation and costing.'],
    ['GD&T', 'Geometric dimensioning and tolerancing: symbols that define how much a feature may vary in shape and position.'],
    ['BOM (bill of materials)', 'The list of every part, quantity and material needed to make an assembly.'],
    ['RFQ (request for quotation)', 'A buyer’s request for a price, usually sent with drawings and quantities.'],
    ['STEP, IGES and DXF', 'Neutral CAD file formats: STEP and IGES for 3D models, DXF for 2D drawings. They open in most CAD tools.'],
  ],
}

export const GUIDES = {
  h2: 'Guides on drawings, ERP and quoting',
  links: [
    ['The machine knowledge layer in AI manufacturing', '/blog/machine-knowledge-layer-ai-manufacturing/'],
    ['Building a manufacturing knowledge base with AI', '/blog/manufacturing-knowledge-base-ai-india/'],
    ['AI-enabled manufacturing ERP in India', '/blog/ai-enabled-manufacturing-erp-india/'],
    ['AI use cases on the revenue side of manufacturing', '/blog/ai-use-cases-for-manufacturing-companies-revenue-side/'],
    ['Manufacturing data capture for AI transformation', '/blog/manufacturing-data-capture-ai-transformation/'],
  ],
}

export const RELATED = {
  h2: 'Related AI solutions',
  links: [['Revenue AI →', '/solutions/revenue-ai/'], ['Quality AI →', '/solutions/quality-ai/'], ['Procurement AI →', '/solutions/procurement-ai/'], ['Throughput AI →', '/solutions/throughput-ai/']],
}

export const FINAL = {
  h2: 'Your competitor is building AI advantage right now.',
  p: 'Find out in half a day which drawing workflows AI should take over first.',
  button: 'Book my free AI audit →',
}

export const SOURCES = {
  h: 'Sources',
  // the same sources as the text below, one by one, for the page's `citation` in schema.js
  list: [
    'Dassault Systèmes research via Wevolver, The engineering productivity crisis',
    'Siemens, How much time do you spend searching for parts?',
    'Fictiv, 2025 State of Manufacturing Report',
    'Khan et al., Context-Aware Mapping of 2D Drawing Annotations to 3D CAD Features, arXiv 2602.18296 (2026)',
    'Bureau of Energy Efficiency, Coimbatore Foundry Cluster study',
    'Wikipedia, Economy of Coimbatore',
    'IEEE, 2D Orthographic Drawings to 3D Conversion using Machine Learning (2022)',
    'Straight North, How manufacturers can improve RFQ conversion rates',
    'Docket, Why Speed-to-Quote Is the #1 Win Rate Variable in Manufacturing Sales (2026)',
    'StratAI, Symphony Furnishings case study',
  ],
  text: 'Dassault Systèmes research via Wevolver, “The engineering productivity crisis” · Siemens, “How much time do you spend searching for parts?” · Fictiv 2025 State of Manufacturing Report (via Rapid Automation) · Khan et al., “Context-Aware Mapping of 2D Drawing Annotations to 3D CAD Features”, arXiv 2602.18296 (2026) · Bureau of Energy Efficiency, Coimbatore Foundry Cluster study · Wikipedia, Economy of Coimbatore · IEEE, “2D Orthographic Drawings to 3D Conversion using Machine Learning” (2022) · Straight North, “How manufacturers can improve RFQ conversion rates” · Docket, “Why Speed-to-Quote Is the #1 Win Rate Variable in Manufacturing Sales” (2026) · StratAI, Symphony Furnishings case study. Last updated: 22 December 2026.',
}

export const PAGE_URL = `${BASE}${PATH}`
