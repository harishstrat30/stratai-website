// Article content for "Is AI production planning worth it if you have an experienced planner?".
// Source: "Experienced planner blog mockup.pdf" (2026-12-29, 5 pages: page 1 = on-page SEO notes, the rest = the post). The cover is the picture the owner
// sent ("Keep your planner. Give them their day back."), saved as public/blog-covers/<slug>.webp (1280x720) and public/og/ai-production-planning-experienced-planner.jpg (1200x630).
//
// Like lateWorkOrder.js this post has no row in the CMS database: `POST.standalone` makes registry.js build the post row from this file.
// Inline markup inside strings: **bold** and [link text](href). Other websites' sources are named, not linked.

import { AUDIT_HREF } from '@/lib/nav'

export const SLUG = 'ai-production-planning-experienced-planner'

export const POST = {
  title: 'Is AI production planning worth it if you have an experienced planner?',
  metaTitle: 'Is AI Production Planning Worth It? | StratAI',   // 45 characters, as the PDF's SEO notes ask
  intro: 'Often yes, but not for the reason most software sellers give you. Here is what research says, when to say no, and how to start without upsetting your best person.',
  metaDescription: 'Yes, if your planner spends the day chasing updates. No, if the plan rarely changes. See what research shows, a 6-question check and how to start.',
  updated: '29 December 2026',
  updatedIso: '2026-12-29T00:00:00+05:30',
  readMinutes: 7,
  standalone: {
    categoryName: 'Shop Floor & Operations',
    categorySlug: 'shop-floor-operations',
    publishedIso: '2026-12-29T00:00:01+05:30',
    ogImage: '/og/ai-production-planning-experienced-planner.jpg',
  },
  heroImage: { src: `/blog-covers/${SLUG}.webp`, alt: 'Experienced production planner making the decision beside a live AI plan that flags an order at risk' },
  author: {
    name: 'Palaniappan SN',
    role: 'Co-Founder, StratAI',
    credentials: 'MBA, IIM Bangalore · BE (Mechanical), PSG Tech',
    linkedin: 'https://www.linkedin.com/in/palaniappan-sn-b10820108',
    avatar: '/palani.jpeg',
    bio: 'Palaniappan SN is a Business Strategy Consultant who has spent his career at the intersection of business strategy and operational reality, working across management levels from the boardroom to the shop floor to understand where organisations actually win and lose. His conviction is simple: AI should never be an experiment. It should be an advantage. That belief is the foundation of StratAI’s AI Advantage Systems methodology, built not from technology-first thinking but from the ground up, with the discipline to walk away from projects where the conditions for success don’t exist.',
  },
  takeaways: [],
  sidebarCta: { h: 'Bring your planner to the audit', p: 'Free half-day plant audit. No fee, no commitment.', button: 'Book your free AI audit', href: AUDIT_HREF },
  related: [
    { slug: 'can-ai-flag-late-work-order-before-promise-date', tag: 'Shop Floor & Operations', title: 'Can AI flag a late work order before it slips the promise date?' },
    { slug: 'ai-in-manufacturing-production-planning-reimagined-with-ai', tag: 'Shop Floor & Operations', title: 'AI in Manufacturing: Production Planning Reimagined with AI Starts Where the Spreadsheet Ends' },
    { slug: 'ai-transformation-manufacturing-champion-selection', tag: 'AI Strategy', title: 'AI Transformation for Manufacturing: 10 Qualities You Need in Your Internal Project Champion' },
  ],
}

const WA = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20bring%20our%20planner%20to%20a%20free%20audit%20(AI%20production%20planning).'

export const BLOCKS = [
  { t: 'p', text: 'Every plant has one. The person who knows that Machine 4 runs slow after lunch, that one customer always calls on Friday, and which order can wait a day without anyone getting hurt.' },
  { t: 'p', text: 'Then they take a week off for a family wedding. By Tuesday, you have called them four times.' },
  { t: 'p', text: 'So when someone tells you to buy AI for planning, the question is fair: why fix the one thing that works?' },
  { t: 'answer', text: '**Direct answer.** AI production planning is worth it if your experienced planner spends most of the day collecting updates and rebuilding the plan, or if planning stops when they are away. It is not worth it yet if your orders are few and steady and you rarely deliver late. AI should take over the updating, not the deciding.' },

  { t: 'h2', id: 'what-planner-knows', toc: 'What does your planner know that AI doesn’t?', text: 'What does your planner know that AI doesn’t?' },
  { t: 'p', text: 'More than most software sellers admit. A 2024 study at Domel, a Slovenian manufacturer, compared a human plan with an AI’s predictions for 18 products on seven machines. It asked how long each job would really take.' },
  { t: 'p', text: '**The human plan was close to the real duration more often than the AI was.** The authors said they could not confirm that AI can replace a planner, and called it “a valuable assistant” for now.' },
  { t: 'p', text: 'That fits what you see every day. Your planner knows things nobody has typed into a system:' },
  { t: 'ul', items: [
    'Which operator is fast on which job',
    'Which supplier says “tomorrow” and means Thursday',
    'Which customer will accept a two-day delay if you call early',
  ] },

  { t: 'h2', id: 'planner-day', toc: 'Where does a good planner’s day go?', text: 'Where does an experienced planner’s day go?' },
  { t: 'p', text: 'Mostly into work that doesn’t need their experience. A study published by Emerson watched three schedulers at a large biomanufacturing site for six weeks. This was their average day:' },
  { t: 'bars', items: [
    { label: 'Making a schedule that works', value: '3.8 hours', pct: 100, tone: 'dark' },
    { label: 'Meetings', value: '1.9 hours', pct: 50, tone: 'grey' },
    { label: 'Collecting data', value: 'About 1 hour', pct: 26, tone: 'grey' },
    { label: 'Comparing options: “what if we do this instead?”', value: '0.8 hours', pct: 21, tone: 'orange' },
  ] },
  { t: 'p', text: 'Look at the last bar. Comparing options is where 20 years of experience pays off, and it got about 10% of the day. It is one site in one industry, and Emerson sells scheduling software, so don’t treat it as your number. Ask your planner for theirs.' },
  { t: 'cta', h: 'You pay for their judgement. How much of the day do they get to use it?', primary: { label: 'Let’s measure it, free', href: AUDIT_HREF } },

  { t: 'h2', id: 'ai-vs-planner', toc: 'Who plans better, AI or a person?', text: 'Who plans better, AI or an experienced planner?' },
  { t: 'p', text: 'Each wins on different days. A 2026 Lund University thesis tested a planning model against 39 weeks of real manual plans at an Oatly factory:' },
  { t: 'cards', cols: 2, items: [
    { h: '26 weeks', p: 'the model’s schedule was faster' },
    { h: '13 weeks', p: 'the human planner’s schedule was faster' },
  ] },
  { t: 'p', text: 'Overall, the model cut total production time by 2.9%. The planner’s winning weeks were linked to the most complex combinations. The authors recommended using both: the model makes the first plan, and the planner handles disruptions and exceptions.' },
  { t: 'p', text: 'Here is how we would divide the work:' },
  { t: 'table', head: ['Give this to AI', 'Keep this with your planner'], rows: [
    ['Collecting updates from the floor and ERP', 'Judging which update really matters'],
    ['Recalculating load after every change', 'Choosing who gets the scarce hours'],
    ['Flagging [orders likely to be late](/blog/can-ai-flag-late-work-order-before-promise-date/)', 'Calling the customer'],
    ['Showing what a rush order will delay', 'Saying yes or no to it'],
  ] },
  { t: 'p', em: true, text: '“The planner still decides. The AI makes sure the decision starts from the full picture.”' },
  { t: 'note', text: 'Palaniappan SN, Co-Founder, StratAI' },

  { t: 'h2', id: 'on-leave', toc: 'What if your planner is on leave?', text: 'What happens when your planner is on leave?' },
  { t: 'p', text: 'This is the risk owners feel but rarely write down. When the rules live in one head, every holiday, illness or resignation becomes a production problem.' },
  { t: 'h3', text: 'Case study: two people held all the answers' },
  { t: 'p', text: 'Symphony Furnishings in Coimbatore had this problem with pricing. Only two people could price a custom order, so 10 to 12 salespeople waited for them. We spent three to four weeks with the founder, writing down how he really decided. Then we built those rules into a system.' },
  { t: 'table', head: ['What changed', 'Before', 'After'], rows: [
    ['**Time to quote**', '30 minutes to 1.5 hours', '**15 to 45 minutes**'],
    ['**Stitching sheet for the floor**', '1 to 1.5 hours', '**2 seconds**'],
  ] },
  { t: 'p', text: 'The part that matters here: **the two experts were not replaced.** They moved on to new stores, difficult cases and training others.' },
  { t: 'p', em: true, text: '“We’ve been working with StratAI for two years and found the relationship truly successful.”' },
  { t: 'note', text: 'Arun, Director, Symphony Furnishings' },
  { t: 'p', text: 'This was a pricing project, not production planning. But capturing expert rules is the same first step. [Read the full case study](/case-studies/symphony-furnishings-ai-transformation-case-study/), or see how to build a [manufacturing knowledge base](/blog/manufacturing-knowledge-base-ai-india/).' },

  { t: 'h2', id: 'worth-it', toc: 'Is it worth it for your plant?', text: 'Is it worth it for your plant?' },
  { t: 'p', text: 'Tick what is true today. Better still, ask your planner to tick it with you.' },
  { t: 'planCheck' },
  { t: 'note', text: 'This is our rule of thumb, not a scientific score.' },

  { t: 'h2', id: 'start', toc: 'How do you start?', text: 'How do you start without upsetting your planner?' },
  { t: 'p', text: 'If your planner feels the system is there to replace them, it will fail, and they will be right to resist it. Start this way:' },
  { t: 'ol', items: [
    '**Ask first.** “Which part of your day would you happily never do again?” Build that first.',
    '**Write down five rules.** The ones only they know. Put their name on them.',
    '**Run both plans side by side.** Let AI suggest for a few weeks while the planner decides as usual.',
    '**Record every override.** Each “no, because…” teaches the system something new.',
    '**Measure one thing.** On-time-in-full delivery, every week.',
  ] },
  { t: 'p', text: 'Choosing the right person to lead this matters too. Here is [how to pick your AI champion](/blog/ai-transformation-manufacturing-champion-selection/). Your planner is often the best candidate.' },

  { t: 'faq', id: 'faqs', toc: 'Common questions', heading: 'Common questions' },

  { t: 'h2', id: 'week-off', toc: 'Bring your planner to the audit', text: 'The week off, one year later' },
  { t: 'p', text: 'Your planner takes the same week off. On Tuesday, an urgent order comes in. The system shows which two orders it would push back. Your supervisor picks one, using a rule your planner wrote down months ago.' },
  { t: 'p', strong: true, text: 'Nobody calls the wedding.' },
  { t: 'p', text: 'That is what you are paying for. Not a replacement for your best person, but a plant that keeps running on what they know.' },
  { t: 'cta', h: 'Bring your planner. We’ll bring the questions.', p: 'In a free half-day audit, we walk your floor and rank 3 to 5 AI use cases by P&L impact. If you don’t need AI yet, we’ll say so.', primary: { label: 'Book your free AI audit', href: AUDIT_HREF }, secondary: { label: 'Ask us on WhatsApp', href: WA, external: true } },
  { t: 'p', text: 'Want to see how it is built? Read about our [AI production planning consulting](/services/ai-production-planning-consulting/) or [production planning reimagined with AI](/blog/ai-in-manufacturing-production-planning-reimagined-with-ai/).' },
  { t: 'p', strong: true, text: 'Sources' },
  { t: 'ul', items: [
    'Roblek, Kern, Krhač Andrašec and Brezavšček, Comparative Analysis of Human and Artificial Intelligence Planning in Production Processes, Processes, 2024',
    'Lewerin and Olefjord Widding, Data-driven optimisation of production planning, Lund University master’s thesis, 2026 (abstract)',
    'Emerson, Scheduling biomanufacturing operations, white paper, February 2020',
  ] },
]

export const FAQ_HEADING = 'Common questions'
export const FAQS = [
  { question: 'Will AI replace production planners?', answer: 'Not on current evidence. In the Domel study, the human plan was close to reality more often, and the Oatly study recommended using both. AI is better suited to updating and calculating than to judgement.' },
  { question: 'How much time can AI save a planner?', answer: 'It depends on how much of the day goes into collecting data and rebuilding the plan. Ask your planner to note both for one week. That is the most you could save, and it is a better number than any vendor’s.' },
  { question: 'What if our planner doesn’t trust the AI?', answer: 'That is healthy at the start. Show the reason behind every suggestion, keep the final decision with the planner, and compare results together each week.' },
  { question: 'Can a new planner manage with AI alone?', answer: 'No. AI can give a new planner the recorded rules and a live view of the floor, so they learn faster. It can’t give them judgement about people and customers.' },
  { question: 'Is AI planning worth it for a small factory?', answer: 'Only if the plan changes often. With a few steady jobs, a clear spreadsheet and a backup person may be enough. Fix that first, and it costs very little.' },
]
