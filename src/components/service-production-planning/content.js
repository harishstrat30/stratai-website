// AI production planning consulting page (/services/ai-production-planning-consulting/), built 2026-12-29 from "AI production planning consulting service page.pdf"
// (7 pages: the on-page SEO notes, then the mockup). The text is the owner's, as given, except:
//  - SEO notes of the PDF: title (52 characters), description (154), URL and canonical, one H1 (the keyword line), 11 H2s, 28 H3s, 7 FAQs, Service + BreadcrumbList + FAQPage
//    schema, og image 1200 x 630, index and follow, added to the sitemap and the Services menu. The big orange headline above the H1 ("The plan was perfect at 8 a.m. ...") is a
//    paragraph, not a heading, as on every other Services page, so the heading counts of the PDF still hold;
//  - the mockup does not show what happens when the visitor presses "Add an urgent order": the urgent order's units (15, 10, 10) and the line under the table after it
//    (stitching 125%, 25 units that cannot fit) were written by me; the owner must CONFIRM or replace them;
//  - the options of the hero form's "What breaks your plan most often?" dropdown (the mockup shows only "Urgent orders") were written by me;
//  - the hero form also asks for a work email (the leads table needs one), as every other form of the site does.
// Link pieces: a string, or [label, href] for a link, or { b: 'text' } for bold (see Pieces in ../industry-page/IndustryPage.jsx).
// Outside sources (Fretron, Goldratt) are named as plain text: the site links to no other website.
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/nav'

export const PATH = '/services/ai-production-planning-consulting/'
export const PAGE_URL = 'https://stratai.io/services/ai-production-planning-consulting/'
export const NAME = 'AI production planning consulting'
export const SOURCE = 'services-ai-production-planning'
export const PAGE_LABEL = 'AI production planning consulting page'

const wa = text => `https://wa.me/918925313148?text=${encodeURIComponent(text)}`
export const WA_ORDER = wa('Hi StratAI, I would like to talk about the order that is worrying us (AI production planning).')
export const WA_DATES = wa('Hi StratAI, here is what we would promise our customers if we trusted our own delivery dates (AI production planning).')

export const META = {
  title: 'AI Production Planning Consulting in India | StratAI',
  description: 'Late orders? Find your real bottleneck and keep your plan current with AI production planning consulting. Starts with a free half-day audit at your plant.',
  updated: '29 December 2026',
  updatedISO: '2026-12-29',
  serviceName: 'AI production planning consulting',
  serviceType: 'AI production planning consulting',
  audience: 'Mid-size manufacturers in India that plan production in Excel or a basic ERP',
}

// The hero form's dropdown. Only "Urgent orders" is in the mockup; the rest were written to match.
export const FORM_LABEL = 'What breaks your plan most often?'
export const FORM_OPTIONS = ['Urgent orders', 'Machine breakdowns', 'Material delays', 'Absent workers', 'Customer changes', 'Not sure yet']

export const HERO = {
  brand: ['The plan was perfect at 8 a.m. ', 'Then the phone rang.'],
  h1: 'AI production planning consulting for mid-size manufacturers in India',
  lead: 'One urgent order, one breakdown, one missing material, and your planner is rebuilding the sheet again. We help you find the real bottleneck, then build the AI that keeps your plan current and warns you about late orders while you can still save them.',
  ticks: ['Starts with a free half-day audit', 'Your planner stays in charge', 'Works with your ERP and Excel'],
  buttons: [['See what replanning costs you', '#roi'], ['See real client numbers', '#proof']],
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Co-Founder, StratAI',
  reviewerAfter: ' (MBA, IIM Bangalore)',
  form: {
    eyebrow: 'Free · half a day · no commitment',
    heading: 'Show us the order that’s worrying you',
    button: 'Book my free AI audit',
  },
}

export const WHAT = {
  h2: 'What is AI production planning consulting?',
  answer: 'AI production planning consulting helps a manufacturer find what limits its output, then build AI tools that keep the plan updated, show the bottleneck and flag orders likely to be late.',
  p: [
    'It is part floor study, part software. We watch how your plan is really made, fix what needs no AI, and only then build. Your planner makes the final call every time. For the thinking behind it, read ',
    ['AI in production planning, reimagined', '/blog/ai-in-manufacturing-production-planning-reimagined-with-ai/'],
    '.',
  ],
  shortH: 'In short',
  short: [
    ['Who it’s for', 'mid-size plants planning in Excel or a basic ERP'],
    ['First step', 'free half-day audit at your plant'],
    ['First system live', 'usually months 4 to 5'],
    ['Full planning and simulation', 'about a year, in stages'],
    ['Main measure', 'on-time-in-full delivery, every week'],
  ],
}

export const PROBLEM = {
  eyebrow: 'The problem',
  h2: 'Why does a good production plan fail before lunch?',
  p: 'Because the plan is fixed and the floor is not. If this sounds like your Tuesday, the planner is not the problem. The information reaches them too late.',
  day: [
    ['8:00 a.m.', 'The plan looks fine', 'Every job has a slot. The sheet is printed and on the wall.'],
    ['9:40 a.m.', 'Your best customer calls', 'They need it by Friday. Someone says yes. Nobody checks which order just moved.'],
    ['11:15 a.m.', 'A machine stops', 'Three jobs wait. The sheet still says everything is on time.'],
    ['6:30 p.m.', 'The apology call', 'You learn the order is late from the customer, not from your own system.'],
  ],
  costH: 'What does one late order really cost?',
  cost: [
    'OEM contracts typically charge 1 to 3% of invoice value for each day of delay, according to Fretron, a logistics software company. On a ₹10 lakh order that is 5 days late, that means ',
    { b: '₹50,000 to ₹1.5 lakh gone' },
    ', before overtime, express freight or a customer who quietly tries someone else.',
  ],
  stats: [
    ['70–85%', 'typical on-time-in-full rate, Indian manufacturing', ''],
    ['92–97%', 'leading manufacturers (both: Fretron)', 'good'],
  ],
}

export const BAND_LATE = { h2: 'Tired of finding out about late orders from your customers?', button: ['Let’s find out why, free', 'audit'] }

// The bottleneck table (BottleneckTable.jsx): units per day each job puts on each process, the capacity of each process, and the urgent order the visitor can add.
export const TRY = {
  eyebrow: 'Try it',
  h2: 'How does production planning AI find your bottleneck?',
  p: 'It adds up the load every job puts on every process and compares it with capacity. The process with the highest load is your likely bottleneck. Add an urgent order below and watch what happens.',
  head: 'Units per day (example data)',
  processes: ['Cutting', 'Stitching', 'Finishing'],
  capacity: [120, 100, 110],
  jobs: [['Job A', [40, 30, 25]], ['Job B', [35, 45, 30]], ['Job C', [20, 40, 35]]],
  urgent: ['Urgent order', [15, 10, 10]],
  loadLabel: 'Load against capacity',
  add: 'Add an urgent order',
  remove: 'Remove the urgent order',
  before: 'Stitching is already at 115%. Something will be late this week, even though cutting and finishing look fine.',
  after: 'With the urgent order, stitching reaches 125%. Cutting and finishing still look fine, but 25 units of stitching work cannot fit this week. Something has to move, and the AI shows which promise dates it touches.',
  quote: 'An hour lost at a bottleneck is an hour lost for the entire system.',
  quoteBy: 'Principle from Eliyahu Goldratt, ',
  quoteBook: 'The Goal',
  after2: [
    'So buying a faster cutting machine here would not ship one extra order. Easing stitching would. ',
    ['Throughput AI', '/solutions/throughput-ai/'],
    ' works on this constraint, and ',
    ['shop floor visibility', '/blog/production-black-box-manufacturing-visibility/'],
    ' feeds it real data.',
  ],
}

export const BUILD = {
  eyebrow: 'What we build',
  h2: 'Which tasks suit AI for production planning?',
  p: 'AI suits the repeated, number-heavy tasks. Customer promises, people and trade-offs stay with your planner.',
  head: ['Your problem today', 'What the AI does', 'What your planner decides'],
  rows: [
    ['The plan is old by mid-morning', ['Pulls orders, machine status, attendance and stock into one live view'], 'Which change matters today'],
    ['Late work orders surprise you', ['Flags orders at risk before the promise date, with the likely reason. See ', ['Delivery AI', '/solutions/delivery-ai/']], 'Expedite, split or call the customer early'],
    ['Urgent orders push others out', ['Shows which promised dates move if you say yes'], 'Accept, negotiate or decline'],
    ['Machines wait for material', ['Checks material arrival against the job sequence. See ', ['Procurement AI', '/solutions/procurement-ai/']], 'Resequence or chase the supplier'],
    ['It all lives in one person’s head', ['Records planning rules so the plan runs when they are on leave'], 'Which rules are right, and when to break them'],
  ],
  cards: [
    ['1. Context AI: see the floor as it is', ['Live orders, machines, people and material, ', ['connected to your ERP', '/blog/erp-ai-integration-manufacturing/'], ' and spreadsheets.']],
    ['2. Planning AI: propose the next plan', ['Load by process, the bottleneck flagged, and a suggested sequence your planner can change.']],
    ['3. Simulation: test before you promise', ['Ask “what if we take this rush order?” and see every date it touches first.']],
  ],
}

export const PLANNER = {
  h2: 'Is AI manufacturing planning worth it if you have an experienced planner?',
  p: 'Yes, if they spend their day updating sheets instead of making decisions. Someone with 20 years on your floor knows things no software will. AI gives them their morning back.',
  quote: 'The planner still decides. The AI makes sure the decision starts from the full picture.',
  by: 'Palaniappan SN, Co-Founder, StratAI',
  worth: { h3: 'Worth it when', items: ['The plan is redone most days', 'Everything stops when one person is on leave', 'Orders share the same few machines', 'You hear about delays from customers'] },
  notYet: { h3: 'Not yet when', items: ['You run a few steady, repeat jobs', 'You rarely deliver late', 'Nobody can own the change inside your plant', 'Orders are not recorded anywhere yet'] },
  foot: ['Not sure? Take the ', ['5-question readiness check', '/blog/ai-readiness-for-manufacturing-companies-5-questions/'], ', or read ', ['the research on AI versus an experienced planner', '/blog/ai-production-planning-experienced-planner/'], '.'],
}

// Three client cards. `tone` is the label colour: measured (green) or wip (amber). The jewellery card is a project that has only started: its numbers are targets.
export const PROOF = {
  eyebrow: 'Proof',
  h2: 'What has StratAI changed on real factory floors?',
  p: 'Two finished results from the work that surrounds a plan, and one planning project that is just starting. We label which is which.',
  items: [
    {
      tone: 'measured', tag: 'Measured · garments, Tirupur',
      big: ['3 min 45 sec', '1 min 45 sec'],
      h3: 'Two minutes saved on every piece checked',
      p: 'Inspectors at a German buying house measured 70 pieces by hand for every 500-piece order. Voice AI saved about 2.3 hours per order and cut 1.5 hours of daily data entry to zero.',
      quote: 'Most systems are designed in boardrooms. Nobody had actually asked us what slows us down.',
      by: 'Senior Merchandiser, before the project',
      link: ['Read the garment case study', '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/'],
    },
    {
      tone: 'measured', tag: 'Measured · furnishings, Coimbatore',
      big: ['1–1.5 hours', '2 seconds'],
      h3: 'Two people’s knowledge, now used by the whole team',
      p: 'Only two people at Symphony Furnishings could price an order. We captured their logic. Quotes are 50% faster and each confirmed order creates its own stitching sheet.',
      quote: 'We’ve been working with StratAI for two years and found the relationship truly successful.',
      by: 'Arun, Director, Symphony Furnishings',
      link: ['Read the Symphony case study', '/case-studies/symphony-furnishings-ai-transformation-case-study/'],
    },
    {
      tone: 'wip', tag: 'In progress · targets, not results',
      big: ['15 days', 'under 7'],
      h3: 'A jewellery maker whose customers expect 7 days',
      p: 'This is a direct production planning project. Average delivery is 15 days today. Here are the steps we have planned:',
      steps: [['About 12 days: ', 'floor study and fixes that need no AI'], ['About 9 days: ', 'small tools, one problem each'], ['Under 7 days: ', 'connected planning with simulation']],
      link: ['AI for jewellery manufacturing', '/industries/jewellery-manufacturing/'],
    },
  ],
}

export const BAND_DATES = { h2: 'What would you promise customers if you trusted your own dates?', button: ['Tell us on WhatsApp', WA_DATES] }

// The ROI calculator (RoiCalculator.jsx): replanning = hours x staff cost x working days; late orders = orders a month x 12 x cost of each.
export const ROI = {
  eyebrow: 'Your numbers',
  h2: 'What is the ROI of moving from manual scheduling to AI?',
  p: ['It depends on what manual planning costs you now, so start there. ', { b: 'ROI = (yearly savings − yearly running cost) ÷ setup cost.' }],
  p2: [
    'Change the example values to yours. The total is what the problem costs today, not a promise of what you’ll save. In the audit we work out how much of it is realistically recoverable. Compare it with ',
    ['AI consulting costs in India', '/blog/ai-consulting-cost-for-manufacturing-india/'],
    '.',
  ],
  days: 300,
  fields: [
    ['hours', 'Hours spent replanning a day', 2, 0, 24, 0.5],
    ['rate', 'Staff cost per hour (₹)', 300, 0, 100000, 10],
    ['late', 'Late orders a month', 6, 0, 1000, 1],
    ['cost', 'Cost of each late order (₹)', 10000, 0, 100000000, 500],
  ],
  resultLabel: 'Manual planning costs you about',
  button: 'Check this number with us, free',
}

export const PROCESS = {
  eyebrow: 'Process',
  h2: 'How does an AI production planning project work?',
  p: ['Five stages. You decide after each one whether to continue. See ', ['how we work', '/engagement-model/'], '.'],
  steps: [
    ['Half a day · free', '1. AI audit', 'We walk your floor and leave you 3 to 5 use cases ranked by P&L impact.'],
    ['1 month · paid', '2. Deep dive', 'We sit with your planner, check your data and map the real constraint.'],
    ['1 session · free', '3. Choose first', 'Your leadership picks the first system and agrees the scope.'],
    ['Months 2–5 · retainer', '4. Build and roll out', 'Pilot on your live production data, then line by line, with training.'],
    ['From month 4 · retainer', '5. Measure, improve', 'Weekly on-time-in-full tracking and a monthly management review.'],
  ],
  needH: 'What we need from you',
  need: ['Half a day of leadership time, one internal champion, and read access to your order data. It does not need to be perfect. See ', ['how to check your data', '/blog/manufacturing-ai-data-readiness-framework/'], '.'],
  industryH: 'Planning in your industry',
  industries: [['Garments', '/industries/garment-manufacturing/'], ['Textile spinning', '/industries/textile-spinning/'], ['Jewellery', '/industries/jewellery-manufacturing/'], ['D2C and FMCG', '/industries/d2c-fmcg-manufacturing/'], ['Medical devices', '/industries/medical-devices/']],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI in production planning: common questions',
  items: [
    { q: 'Can AI flag a late work order before it misses the promise date?', a: ['Yes. It compares the work left on each order with the capacity left before its promise date, and flags orders that no longer fit. It can only be as early as your data, so live floor updates matter. See ', ['a worked example and a one-hour test', '/blog/can-ai-flag-late-work-order-before-promise-date/'], '.'] },
    { q: 'Will AI replace our production planner?', a: ['No. AI prepares the options and shows the effect of each one. Your planner decides, and is involved from the first week.'] },
    { q: 'Do we need to replace our ERP or stop using Excel?', a: ['No. We build on top of what you have. Your ERP stays the record of orders and stock, and spreadsheets can feed the system at the start.'] },
    { q: 'How long does AI production planning take to build?', a: ['The first system usually goes live in months 4 to 5. A complete planning and simulation system takes about a year, and the early tools are useful along the way.'] },
    { q: 'How much does AI production planning consulting cost in India?', a: ['The first half-day audit is free. The one-month deep dive is quoted after it, once we know your plant. The build runs on a retainer.'] },
    { q: 'Should we hire a consultant or buy planning software?', a: ['Buy software if your process is standard and your data is clean. Choose consulting if your rules live in people’s heads or past tools went unused. If planning may not be your first priority, start with ', ['manufacturing AI strategy consulting', '/services/ai-strategy-consulting/'], '.'] },
    { q: 'What is on-time-in-full (OTIF)?', a: ['OTIF is the share of deliveries that arrive on the agreed date with the full quantity. 80 such deliveries out of 100 is 80% OTIF.'] },
  ],
}

export const FINAL = {
  h2: 'Tomorrow at 8 a.m., there will be another plan.',
  p: 'Give us half a day at your plant. You’ll leave with your top 3 to 5 opportunities ranked by P&L impact, whether or not you work with us.',
  button: 'Book my free AI audit',
  call: `Call ${PHONE_DISPLAY}`,
  callHref: PHONE_TEL,
  small: 'No fee. No commitment. Reply within 1 working day.',
  quote: 'Their deep understanding of business processes is unmatched.',
  by: 'Bharath, Head of Projects, Kovai Pazhamudhir Nilayam',
}

// Plain names of the outside sources the page quotes (listed in the WebPage schema as citations; no links to other websites).
export const SOURCES = ['Fretron: OEM delay penalties and on-time-in-full rates in Indian manufacturing', 'Eliyahu Goldratt, The Goal']
