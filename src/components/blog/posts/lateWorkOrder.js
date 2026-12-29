// Article content for "Can AI flag a late work order before it slips the promise date?".
// Source: "Late work order blog mockup.pdf" (2026-12-29, 6 pages: page 1 = on-page SEO notes, the rest = the post). The cover is the
// picture the owner sent ("Catch the late order on Monday, not Thursday."), saved as public/blog-covers/<slug>.webp (1280x720) and
// public/og/can-ai-flag-late-work-order.jpg (1200x630, the share image).
//
// This post has NO row in the CMS database. `POST.standalone` tells src/components/blog/registry.js to build the post row from this file, so the
// page, the Knowledge Hub card and the sitemap entry all work without a database write. If it is ever added in the CMS, the CMS row wins for
// the database fields and this file still supplies the text.
//
// Inline markup inside strings: **bold** and [link text](href). Everything else is plain text. Other websites' sources are named, not linked.

import { AUDIT_HREF } from '@/lib/nav'

export const SLUG = 'can-ai-flag-late-work-order-before-promise-date'

export const POST = {
  title: 'Can AI flag a late work order before it slips the promise date?',
  metaTitle: 'Can AI Flag a Late Work Order in Time? | StratAI',   // 48 characters, as the PDF's SEO notes ask
  intro: 'Yes, often days before. Here is how the warning works, where it goes wrong, and a one-hour test you can run on your own orders this week.',
  metaDescription: 'Yes. AI flags a late work order by comparing work left with capacity left before the promise date. See a worked example and a one-hour test.',
  updated: '29 December 2026',
  updatedIso: '2026-12-29T00:00:00+05:30',
  readMinutes: 7,
  standalone: {
    categoryName: 'Shop Floor & Operations',
    categorySlug: 'shop-floor-operations',
    publishedIso: '2026-12-29T00:00:00+05:30',
    ogImage: '/og/can-ai-flag-late-work-order.jpg',
  },
  heroImage: { src: `/blog-covers/${SLUG}.webp`, alt: 'Catch the late order on Monday, not Thursday: order 1042 is 6 hours short on Monday, and the customer calls on Thursday at 4:45 p.m.' },
  author: {
    name: 'Palaniappan SN',
    role: 'Co-Founder, StratAI',
    credentials: 'MBA, IIM Bangalore · BE (Mechanical), PSG Tech',
    linkedin: 'https://www.linkedin.com/in/palaniappan-sn-b10820108',
    avatar: '/palani.jpeg',
    bio: 'Palaniappan SN is a Business Strategy Consultant who has spent his career at the intersection of business strategy and operational reality, working across management levels from the boardroom to the shop floor to understand where organisations actually win and lose. His conviction is simple: AI should never be an experiment. It should be an advantage. That belief is the foundation of StratAI’s AI Advantage Systems methodology, built not from technology-first thinking but from the ground up, with the discipline to walk away from projects where the conditions for success don’t exist.',
  },
  takeaways: [],
  sidebarCta: { h: 'Which order are you worried about?', p: 'Free half-day plant audit. No fee, no commitment.', button: 'Book your free AI audit', href: AUDIT_HREF },
  related: [
    { slug: 'ai-in-manufacturing-production-planning-reimagined-with-ai', tag: 'Shop Floor & Operations', title: 'AI in Manufacturing: Production Planning Reimagined with AI Starts Where the Spreadsheet Ends' },
    { slug: 'production-black-box-manufacturing-visibility', tag: 'Shop Floor & Operations', title: 'The Production Black Box: Sales Made the Promise. The Plant Has to Keep It. And Nobody Can See Inside.' },
    { slug: 'manufacturing-ai-data-readiness-framework', tag: 'Data & ERP', title: 'Where Does Your Manufacturing Company Stand on AI Data Readiness? Two Frameworks That Tell the Truth' },
  ],
}

const WA = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20talk%20about%20a%20late%20work%20order%20(AI%20late%20order%20alerts).'

export const BLOCKS = [
  { t: 'p', text: 'It is Thursday, 4:45 p.m. Your best customer calls: “Is our order leaving tomorrow?”' },
  { t: 'p', text: 'You say you’ll check. You walk to the floor. The order is sitting in front of stitching, behind two others. It was never going to leave tomorrow, and it has been in trouble since Monday.' },
  { t: 'p', strong: true, text: 'Nobody lied to you. Nobody knew.' },
  { t: 'answer', text: '**Direct answer.** Yes, AI can flag a late work order before it slips the promise date. It compares the work still left on each order with the capacity really available before that date, and warns you when the two no longer fit. How early it warns you depends on how fresh your shop floor data is.' },

  { t: 'h2', id: 'why-late', toc: 'Why do you find out so late?', text: 'Why do you find out about late orders so late?' },
  { t: 'p', text: 'Most systems check the date, not the work. An order due on Friday looks fine on Thursday, because Friday has not happened yet. By the time the report turns red, the only thing left to do is apologise.' },
  { t: 'p', text: 'Meanwhile, the plan has been changing all week. These are the usual reasons:' },
  { t: 'table', head: ['What happened', 'What it quietly did to your order'], rows: [
    ['An urgent order came in', 'Pushed your promised job down the queue'],
    ['A machine stopped', 'Took away hours the plan was counting on'],
    ['A skilled operator was absent', 'Slowed the one step only they can run'],
    ['Material came late', 'Kept the job waiting while the date stayed the same'],
  ] },
  { t: 'p', text: 'Each one gets noticed by someone. The trouble is that no one adds them up against the promise date. We call this gap the [production black box](/blog/production-black-box-manufacturing-visibility/).' },
  { t: 'h3', text: 'What does a late order cost?' },
  { t: 'p', text: 'OEM contracts typically charge 1 to 3% of invoice value for each day of delay, according to logistics software company Fretron. On a ₹10 lakh order that is five days late, that works out to ₹50,000 to ₹1.5 lakh. That is before overtime, express freight, or a customer who starts asking someone else for quotes.' },
  { t: 'cta', h: 'Do your customers know about delays before you do?', p: 'Bring one order that worries you. We will show you how the check works on it.', primary: { label: 'Find out why, free', href: AUDIT_HREF }, secondary: { label: 'Tell us on WhatsApp', href: WA, external: true } },

  { t: 'h2', id: 'how-it-works', toc: 'How does AI flag a late work order early?', text: 'How does AI flag a late work order early?' },
  { t: 'p', text: 'It asks one question about every open order, all day: can the remaining work still fit before the promise date?' },
  { t: 'ul', items: [
    '**Work left.** Which steps are still to be done, and how many hours does each need?',
    '**Capacity left.** How many hours does each machine or team really have before the date?',
    '**Queue ahead.** Which other orders will use those hours first?',
    '**The warning.** If work left plus queue is more than capacity left, the order is flagged, with the reason.',
  ] },
  { t: 'h3', text: 'An example you can check by hand' },
  { t: 'p', text: 'These numbers are made up to show the logic. It is Monday morning, and an order is promised for Thursday evening.' },
  { t: 'table', head: ['Stitching section', 'Hours'], rows: [
    ['Capacity left: 4 days × 8 hours', '32'],
    ['Orders already ahead in the queue', '14'],
    ['Work left on this order', '24'],
    ['**Total needed**', '**38**'],
    ['**Short by**', { tone: 'no', text: '6 hours' }],
  ] },
  { t: 'p', text: 'The due-date report says this order is fine. The arithmetic says it is already 6 hours late.' },
  { t: 'p', text: 'But look at when you found out. On Monday, 6 hours is two extra hours on three evenings. On Thursday, it is a phone call you don’t want to make.' },
  { t: 'h3', text: 'If it’s only arithmetic, why use AI?' },
  { t: 'p', text: 'Because the sum is easy once and exhausting 200 times a day. AI helps in three ways:' },
  { t: 'ul', items: [
    '**It keeps the inputs current.** Updates by voice, photo or your ERP replace a sheet someone fills in at night.',
    '**It learns your real speeds.** If a job marked as 5 hours usually takes 7, it plans for 7.',
    '**It shows the knock-on effect.** Say yes to a rush order, and it lists which promised dates move.',
  ] },
  { t: 'p', text: 'This is what we build in [Delivery AI](/solutions/delivery-ai/). When the same section keeps causing the warnings, the real issue is a bottleneck, and [Throughput AI](/solutions/throughput-ai/) is the better place to start.' },

  { t: 'h2', id: 'accuracy', toc: 'How accurate are the alerts?', text: 'How accurate are AI late order alerts?' },
  { t: 'p', text: 'Good enough to act on, not good enough to follow blindly. A LUT University thesis tested this at a Finnish manufacturer. In plain words, its best model showed:' },
  { t: 'cards', cols: 2, items: [
    { h: '75 of 100', p: 'orders it flagged really were late' },
    { h: '64 of 100', p: 'late orders were caught' },
  ] },
  { t: 'note', text: 'Rounded from a precision of 0.747 and a recall of 0.637.' },
  { t: 'p', text: 'The strongest clues were lead time, product type and how busy the plant was in the short term. Your planner would probably have guessed the same three.' },
  { t: 'p', text: 'How early can a warning come? For incoming supplier deliveries, one consultant told Supply Chain Management Review that risk flags can appear four to six days ahead. That is his own report, for purchased parts rather than work orders. Still, it shows the size of the window worth aiming for.' },
  { t: 'h3', text: 'When do late order alerts fail?' },
  { t: 'ul', items: [
    '**The data is a day old.** The alert can only be as early as the last update.',
    '**There are too many alerts.** If everything is red, people stop looking. Start with your 10 most important orders.',
    '**There is no reason given.** “Order 1042 at risk” is noise. “Order 1042 is 6 hours short at stitching” is a decision.',
    '**Nobody owns it.** Every alert needs one named person and a time to respond by.',
  ] },

  { t: 'h2', id: 'shop-floors', toc: 'What have we seen on real shop floors?', text: 'What have we seen on real shop floors?' },
  { t: 'h3', text: 'Garments, Tirupur: the news was always a shift late' },
  { t: 'p', text: 'At a German buying house, quality inspectors typed up their data for 1.5 hours after every shift. So whatever went wrong in the morning reached the system that night. We moved the recording into the work itself, using voice. The results, measured on live production runs:' },
  { t: 'table', head: ['What changed', 'Before', 'After'], rows: [
    ['**Data entry after each shift**', '1.5 hours a day', '**Zero**'],
    ['**Time to measure one garment**', '3 min 45 sec', '**1 min 45 sec**'],
  ] },
  { t: 'p', em: true, text: '“Most systems are designed in boardrooms. Nobody had actually asked us what slows us down.”' },
  { t: 'note', text: 'Senior Merchandiser, before the project' },
  { t: 'p', text: 'This was a quality project, not a late order system. But it solved the problem every late order system depends on: getting the truth from the floor while it is still useful. [Read the full case study](/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/).' },
  { t: 'h3', text: 'Jewellery: a planning project that is just starting' },
  { t: 'p', text: 'A jewellery maker takes 15 days on average to deliver. Its customers expect 7. Our targets are about 12 days after a floor study and fixes that need no AI, about 9 with small tools, and under 7 with connected planning.' },
  { t: 'p', text: '**These are targets, not results.** We’ll share the real numbers when we have them. The method is explained in [production planning reimagined with AI](/blog/ai-in-manufacturing-production-planning-reimagined-with-ai/).' },
  { t: 'p', em: true, text: '“A production plan is not a spreadsheet. It is a decision, remade every day under shifting context.”' },
  { t: 'note', text: 'Palaniappan SN, Co-Founder, StratAI' },

  { t: 'h2', id: 'test-this-week', toc: 'How can you test this week?', text: 'How can you test this week without buying software?' },
  { t: 'p', text: 'Take one hour with your planner and one sheet of paper.' },
  { t: 'ol', items: [
    'List your 10 most important open orders and their promise dates.',
    'For each, write the hours of work left at your busiest section.',
    'Put them in the order they will really run.',
    'Add up the hours, and compare them with the hours that section has before each date.',
    'Circle every order that doesn’t fit. Call those customers, or add capacity, today.',
    'Repeat on Thursday. Note what changed, and how long the update took.',
  ] },
  { t: 'orderCheck' },
  { t: 'p', text: 'If you circle nothing, you may not need AI yet. If you circle three orders and the update took all morning, you have found your first use case. Not sure your data is ready? Use our [data readiness framework](/blog/manufacturing-ai-data-readiness-framework/).' },

  { t: 'faq', id: 'faqs', toc: 'Common questions', heading: 'Common questions' },

  { t: 'h2', id: 'the-call', toc: 'The call you’d rather make', text: 'The call you’d rather make' },
  { t: 'p', text: 'Go back to Thursday, 4:45 p.m. This time you called the customer on Monday. You told them there was a risk, and what you were doing about it. On Thursday, the phone doesn’t ring.' },
  { t: 'p', text: 'That is all a good warning does. It gives you back the days when the problem was still small.' },
  { t: 'cta', h: 'Bring us your 10 most important orders.', p: 'In a free half-day audit, we walk your floor and rank 3 to 5 AI use cases by P&L impact.', primary: { label: 'Book your free AI audit', href: AUDIT_HREF }, secondary: { label: 'Tell us on WhatsApp', href: WA, external: true } },
  { t: 'p', text: 'Want the full picture first? See our [AI production planning consulting](/services/ai-production-planning-consulting/).' },
  { t: 'p', strong: true, text: 'Sources' },
  { t: 'ul', items: [
    'Vendela Impivaara, Machine Learning for Predicting Delivery Delays in Manufacturing, LUT University master’s thesis (abstract)',
    'Sara Hsu, Where AI is delivering value in supply chains, Supply Chain Management Review, 31 August 2026',
    'Fretron, OTIF glossary, for the 1 to 3% penalty range',
  ] },
]

export const FAQ_HEADING = 'Common questions'
export const FAQS = [
  { question: 'Can AI predict late orders if we plan in Excel?', answer: 'Yes, as a starting point. Order dates, process steps and hours can come from Excel. Warnings get earlier and more reliable once progress is updated during the shift instead of after it.' },
  { question: 'Isn’t this what our ERP already does?', answer: 'Usually only in part. Many ERPs show an order as late when its date passes or its planned end date moves. An early warning also needs real progress, real speeds and the queue ahead. AI can work on top of your ERP rather than replace it.', answerMd: 'Usually only in part. Many ERPs show an order as late when its date passes or its planned end date moves. An early warning also needs real progress, real speeds and the queue ahead. AI can work [on top of your ERP](/blog/erp-ai-integration-manufacturing/) rather than replace it.' },
  { question: 'How many days ahead can AI flag a late work order?', answer: 'It depends on your lead time and your data. An order with ten days of work left can be flagged many days ahead. A one-day job can only be flagged hours ahead.' },
  { question: 'Will AI decide which order to delay?', answer: 'It shouldn’t. AI shows which orders are at risk and what each choice affects. Your planner knows which customer will understand and which one won’t.', answerMd: 'It shouldn’t. AI shows which orders are at risk and what each choice affects. Your planner knows which customer will understand and which one won’t. See [what AI should and should not take over from an experienced planner](/blog/ai-production-planning-experienced-planner/).' },
  { question: 'What should we do when an order is flagged?', answer: 'Check the reason first, then choose: add hours at the short section, split the batch, change the sequence, or call the customer early with a new date you can keep.' },
]
