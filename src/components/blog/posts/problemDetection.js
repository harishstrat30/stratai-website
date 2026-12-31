// Article content for "What does AI problem detection look like on a shop floor?".
// Source: "AI Problem Detection on the Shop Floor  StratAI.pdf" (2026-12-31, 19 pages: the first page is a notes panel for the team, the rest is the post).
// The cover is the PDF's own graphic ("Catch the drift at 7:40, not at the evening review."), saved as public/blog-covers/<slug>.webp (1280x720)
// and public/og/ai-problem-detection-shop-floor.jpg (1200x630).
//
// Like lateWorkOrder.js this post has no row in the CMS database: `POST.standalone` makes registry.js build the post row from this file.
// Inline markup inside strings: **bold** and [link text](href). Other websites' sources are named, not linked; the AI Handbook is our own site and is linked.
// The slug, the description and the title were not on the PDF's visible notes (the top of the notes panel is cut off): they are written from the page title and the post.

import { AUDIT_HREF } from '@/lib/nav'

export const SLUG = 'ai-problem-detection-shop-floor'

export const POST = {
  title: 'What does AI problem detection look like on a shop floor?',
  metaTitle: 'AI Problem Detection on the Shop Floor | StratAI',   // 48 characters, the page title of the PDF
  intro: 'Someone on your floor usually sees the problem first. The right person hears about it last. Here is how AI closes that gap in one shift, using four systems we build.',
  metaDescription: 'See how AI problem detection catches defects, rising rejections, machine drift and late orders during the shift. Four systems, real numbers and a way to start.',
  updated: '31 December 2026',
  updatedIso: '2026-12-31T00:00:00+05:30',
  readMinutes: 17,
  standalone: {
    categoryName: 'Shop Floor & Operations',
    categorySlug: 'shop-floor-operations',
    publishedIso: '2026-12-31T00:00:00+05:30',
    ogImage: '/og/ai-problem-detection-shop-floor.jpg',
  },
  heroImage: { src: `/blog-covers/${SLUG}.webp`, alt: 'Chart of a machine’s load rising away from its usual pattern, with an alert at 7:40 telling the team to check Machine 4 before it stops' },
  author: {
    name: 'Palaniappan SN',
    role: 'Co-Founder, StratAI',
    credentials: 'MBA, IIM Bangalore · BE (Mechanical), PSG Tech',
    linkedin: 'https://www.linkedin.com/in/palaniappan-sn-b10820108',
    avatar: '/palani.jpeg',
    bio: 'Palaniappan leads strategy and growth at StratAI. He has worked on AI projects in garments, furnishings, jewellery, medical devices and D2C personal care. His focus is choosing AI use cases by business impact and connecting them to daily work on the shop floor.',
  },
  takeaways: [],
  sidebarCta: { h: 'Which problem do you hear about too late?', p: 'Free half-day plant audit. No fee, no commitment.', button: 'Book your free AI audit', href: AUDIT_HREF },
  related: [
    { slug: 'can-ai-flag-late-work-order-before-promise-date', tag: 'Shop Floor & Operations', title: 'Can AI flag a late work order before it slips the promise date?' },
    { slug: 'production-black-box-manufacturing-visibility', tag: 'Shop Floor & Operations', title: 'The Production Black Box: Sales Made the Promise. The Plant Has to Keep It. And Nobody Can See Inside.' },
    { slug: 'ai-defect-detection-quality-control-manufacturing-india', tag: 'Quality', title: 'AI Defect Detection for Manufacturers: How Mid-Market Indian Factories Can Cut Rejection Rates' },
  ],
}

const WA = 'https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20would%20like%20to%20find%20the%20early%20sign%20of%20a%20problem%20that%20keeps%20coming%20back%20in%20our%20plant.'
const HB = 'https://handbook.stratai.io'

export const BLOCKS = [
  { t: 'p', text: 'You may know this meeting. It is 6:30 in the evening. Someone reads out the day’s rejections. Someone else says the machine “was giving trouble since morning”.' },
  { t: 'p', text: 'Since morning. The operator had a feeling. The numbers were on a screen. Work carried on.' },
  { t: 'p', strong: true, text: 'Nobody was careless. The news just reached the right person ten hours late.' },
  { t: 'answer', text: '**Direct answer.** AI problem detection on a shop floor means software watches your line, machines, rejections and orders during the shift, and alerts the right person when something moves away from normal. It finds four things early: a defect on the line, a rising rejection rate, a machine behaving oddly, and an order about to run late. Your people still decide what to do.' },

  { t: 'h2', id: 'one-shift', toc: 'What does one shift look like?', text: 'What does one shift look like with AI watching?' },
  { t: 'p', text: 'This is an imagined shift at a mid-sized plant, so treat the details as examples. The four systems in it are real, and each one is marked live in our [handbook](' + HB + '/).' },
  { t: 'timeline', items: [
    { time: '7:40 am', h: 'Machine 4’s load is climbing away from its usual pattern', p: 'It is still running, so nobody has noticed. **Screen watcher** alerts the maintenance engineer, who checks it before it stops.' },
    { time: '9:20 am', h: 'A surface defect appears on one piece', p: '**Camera defect detection** flags it on the line. The line supervisor corrects the cause before a whole batch goes through.' },
    { time: '11:05 am', h: 'A promised order has not moved for 90 minutes', p: '**The live production board** marks it at risk. The planner moves it ahead, and sales hears before the customer does.' },
    { time: '12:30 pm', h: 'Rejections on one product are higher than in the last shift', p: '**The quality module** flags the rise. The quality head looks at the shift, machine and batch the same day, not at month end.' },
  ] },
  { t: 'p', text: 'Go back to 7:40 am. Nothing had failed. A report would have said “running”, and it would have been right. The engineer who checks then loses a few minutes. The one who finds out at 10:40 loses the shift.' },

  { t: 'h2', id: 'numbers', toc: 'What do the numbers say?', text: 'What do the numbers say about finding problems late?' },
  { t: 'p', text: 'If unplanned stops feel normal in your plant, you are not alone. An ABB survey found that 88% of Indian industrial businesses face an unplanned outage at least once a month:' },
  { t: 'bars', items: [
    { label: 'India', value: '88%', pct: 88, tone: 'orange' },
    { label: 'World', value: '69%', pct: 69, tone: 'grey' },
  ] },
  { t: 'note', text: 'Businesses with an unplanned outage at least once a month. Source: ABB Value of Reliability survey, 2023.' },
  { t: 'cards', cols: 2, items: [
    { h: '19%', p: 'of Indian businesses in the same survey still run machines until they fail (ABB, 2023)' },
    { h: '81 min', p: 'average time to recover from a stop at large plants, up from 49 minutes in earlier results (Siemens, 2024)' },
    { h: 'About 15%', p: 'of sales is the average cost of poor quality in manufacturing, with a range of 5% to 35% (IISE)' },
  ] },
  { t: 'p', text: 'Look at the 15% again. On ₹50 crore of sales, that would be ₹7.5 crore. Your plant may be far better than average, but do you know your own number?' },

  { t: 'h2', id: 'acting-early', toc: 'Does acting early help?', text: 'Does acting early make a difference?' },
  { t: 'p', text: 'A US survey compared plants that mostly repair after failure with plants that do so less often. Here is how much planned production time each group lost to unplanned stops:' },
  { t: 'bars', items: [
    { label: 'Plants that mostly wait for failure', value: '10.38%', pct: 100, tone: 'dark' },
    { label: 'Plants that act earlier', value: '4.91%', pct: 47, tone: 'orange' },
  ] },
  { t: 'note', text: 'Planned production time lost to unplanned downtime. Source: Thomas and Weiss, NIST.' },
  { t: 'p', text: 'That is 52.7% less downtime. The same group also had 78.5% fewer defects. Please read this with care: it used only 71 responses, and the authors themselves call it anecdotal. It points in a direction. It doesn’t promise you the same result.' },
  { t: 'p', text: 'Others have already started. About 34% of manufacturing operations are supported by AI today, according to a 2026 Rockwell Automation survey of more than 1,500 manufacturers in 17 countries.' },

  { t: 'h2', id: 'which-system', toc: 'Which system catches which problem?', text: 'Which problems can AI catch, and which system does it?' },
  { t: 'p', text: 'Find the row that sounds like your plant.' },
  { t: 'table', head: ['What you hear on the floor', 'What watches for it', 'Where it looks', 'Who is told'], rows: [
    ['“The customer found it, not us.”', '**Camera defect detection**', 'Line cameras, compared with good and defect samples', 'Line supervisor, quality head'],
    ['“We saw the rejections at month end.”', '**Quality module**', 'Inspections on a tablet, by product, shift and machine', 'Quality head, plant head'],
    ['“It was giving trouble since morning.”', '**Screen watcher**', 'The machine and SCADA screens you already have', 'Maintenance, shift supervisor'],
    ['“Let me check and call you back.”', '**Live production board**', 'Work orders, station scans and the dispatch plan', 'Planner, plant head, sales'],
  ] },
  { t: 'p', text: 'Now let’s look at each one properly: what goes wrong, how the system works, and what you need before it can help.' },

  { t: 'h2', id: 'defects', toc: 'How do you catch defects early?', text: 'How do you catch defects before the customer does?' },
  { t: 'p', text: 'Most plants check a sample. The defect that reaches the customer is usually in a piece nobody picked up. And by the sixth hour of a shift, even a good inspector is tired. That is not a criticism. In complex visual inspection, error rates of 20% to 30% are typical, and missed defects are more common than false alarms (Sandia National Laboratories and co-authors).' },
  { t: 'p', text: '[Camera defect detection](' + HB + '/quality/camera-defect-detection/) looks at every piece as it passes. It compares each one with samples you have marked as good and bad. When it sees a defect, it flags the piece or stops the line, whichever you choose. It also keeps the image, so the quality team can look at real pictures later and not argue from memory.' },
  { t: 'p', text: '**What it needs from you.** A camera position with steady light, and a set of images of your good pieces and your real defects.' },
  { t: 'p', text: '**Where it fits.** Textile, packaging, engineering and food lines, where the defect can be seen from outside.' },
  { t: 'p', text: '**Where it struggles.** Hidden faults, changing light, and jobs where every piece is different.' },
  { t: 'p', text: '**A small first step.** Start collecting photos of every rejected piece this week. You will need them, and you may learn something before any AI is involved.' },
  { t: 'p', text: 'Your inspector doesn’t disappear. The camera handles the endless looking, and your inspector handles the doubtful pieces, where judgement matters. This is part of our [Quality AI](/solutions/quality-ai/) work. For a deeper look, read our [guide to AI defect detection](/blog/ai-defect-detection-quality-control-manufacturing-india/).' },

  { t: 'h2', id: 'rejections', toc: 'How do you see rejections rising?', text: 'How do you see rejections rising before month end?' },
  { t: 'p', text: 'In many plants, rejections are written on paper, typed into Excel later and discussed in the first week of the next month. By then, nobody remembers what was different on that Tuesday night.' },
  { t: 'p', text: 'The [quality module](' + HB + '/quality/quality-module/) moves the recording to a tablet at the inspection point. It groups rejections by product, shift, machine and reason as they happen. When one of them starts climbing, it tells the quality head the same day.' },
  { t: 'p', text: 'Think about what that changes. “Rejections were 4% last month” is a number to feel bad about. “Rejections on this product doubled after lunch, only on Machine 6” is something you can go and fix.' },
  { t: 'p', text: '**What it needs from you.** A tablet, a short and honest list of rejection reasons, and inspectors who record during the shift.' },
  { t: 'p', text: '**Where it fits.** Small plants as well as large ones, because it needs no cameras or sensors.' },
  { t: 'p', text: '**What goes wrong.** A list with 60 rejection reasons. People pick “Other” and the trend disappears.' },
  { t: 'p', text: '**A small first step.** Cut your rejection reasons to the ten that matter. Do that even if you never call us.' },

  { t: 'h2', id: 'machines', toc: 'How do you know a machine is in trouble?', text: 'How do you know a machine is in trouble before it stops?' },
  { t: 'p', text: 'Large plants lose about 27 hours a month to unplanned stops (Siemens, 2024). Those are big global companies, so your figure will differ. But ask your maintenance team a simple question: how many of last month’s stops gave a sign first?' },
  { t: 'p', text: 'The sign is often on a screen already. Load, temperature, speed and pressure sit on the machine display all day. The problem is that nobody can watch every screen every minute, least of all at 3 am.' },
  { t: 'p', text: '[Screen watcher](' + HB + '/maintenance/screen-watcher/) does exactly that. It watches the machine and SCADA screens you already have, learns what normal looks like for each machine, and flags a reading that moves away from it. It also suggests a likely cause and what to check first.' },
  { t: 'p', text: '**What it needs from you.** Machines with a live display or dashboard, and someone on each shift who can respond.' },
  { t: 'p', text: '**Where it fits.** Mid-sized and large plants with many screens and few people to watch them.' },
  { t: 'p', text: '**Where it struggles.** Old machines that show nothing. Those need a sensor first.' },
  { t: 'p', text: '**A small first step.** List your last ten breakdowns. Mark the ones where a screen showed something odd beforehand.' },
  { t: 'p', text: 'This is part of [Throughput AI](/solutions/throughput-ai/). If breakdowns are your biggest pain, also read [predictive maintenance, explained](/blog/ai-predictive-maintenance-in-manufacturing-explained/).' },

  { t: 'h2', id: 'late-orders', toc: 'How do you spot a late order?', text: 'How do you spot a late order while you can still save it?' },
  { t: 'p', text: 'A customer calls and asks where the order is. Sales calls planning. Planning calls the supervisor. The supervisor walks to the floor. Twenty minutes later, someone says “it will go tomorrow”, and everyone hopes it is true.' },
  { t: 'p', text: 'The [live production board](' + HB + '/production/live-production-kanban/) replaces that chain. This is real-time production monitoring with a purpose: every work order sits on one board, by station, and moves as the work moves. Orders at risk stand out, and sales can see the same board as the plant.' },
  { t: 'p', text: 'An order due on Friday looks fine on Thursday if you only check the date. It looks very different if you can see that it hasn’t moved since Tuesday. We explain the arithmetic behind the warning in [Can AI flag a late work order before it slips the promise date?](/blog/can-ai-flag-late-work-order-before-promise-date/)' },
  { t: 'p', text: '**What it needs from you.** Work orders with their routing steps, and a scan or tablet update when work moves to the next station.' },
  { t: 'p', text: '**Where it fits.** Engineering, fabrication, furniture and textile plants running many orders at once.' },
  { t: 'p', text: '**What goes wrong.** Updates done at the end of the shift. The board is then only a neater version of yesterday.' },
  { t: 'p', text: '**A small first step.** Pick your ten most important open orders. Check where each one really is, twice a day, for a week.' },
  { t: 'p', text: 'This is part of [Delivery AI](/solutions/delivery-ai/).' },

  { t: 'h2', id: 'alert', toc: 'What should the alert say?', text: 'What should the alert say?' },
  { t: 'p', text: 'Picture the person reading it. There is noise, one hand is busy, and there are five seconds to spare. Which of these would help?' },
  { t: 'table', head: ['Weak alert', 'Useful alert'], rows: [
    [{ tone: 'no', text: '“Anomaly detected: Machine 4.”' }, { tone: 'yes', text: '“Machine 4, load rising since 7:10. Still running. Check the bearing before the next batch. Owner: Ravi.”' }],
  ] },
  { t: 'p', text: 'The second one sounds like a colleague talking. That is the standard to hold any AI system to, including ours.' },

  { t: 'h2', id: 'why-fails', toc: 'Why does it fail in so many plants?', text: 'Why does it fail in so many plants?' },
  { t: 'p', text: 'Usually because the data arrives after the shift. No AI can warn you at 7:40 am about something typed in at 7:40 pm.' },
  { t: 'p', em: true, text: '“The ERP is not the capture system. It is the destination of a manual relay chain. And the relay chain is where most of the data value is destroyed — before any AI ever sees it.”' },
  { t: 'note', text: 'Palaniappan SN, Co-Founder, StratAI' },
  { t: 'h3', text: 'Garments, Tirupur: the day we asked what slows people down' },
  { t: 'p', text: 'Compass Tex is a German buying house in Tirupur that works with more than 25 factories. Its quality executives measured garments by hand all day. Then, after the shift, they sat down and typed for another hour and a half.' },
  { t: 'p', em: true, text: '“Most systems are designed in boardrooms. Nobody had actually asked us what slows us down.”' },
  { t: 'note', text: 'Senior Merchandiser, before the project' },
  { t: 'p', text: 'So we asked. The first three months went on interviews with quality executives, merchandisers, IT and the MD. We built to 60%, showed people, and rebuilt from what they told us. What came out was simple: speak the measurement, and it is recorded. By month four:' },
  { t: 'table', head: ['What changed', 'Before', 'After'], rows: [
    ['**Time to measure one garment**', '3 min 45 sec', '**1 min 45 sec**'],
    ['**Data entry after each shift**', '1.5 hours a day', '**Zero**'],
  ] },
  { t: 'p', em: true, text: '“StratAI started on the shop floor — and came back to the shop floor to see if it actually worked. That’s the difference.”' },
  { t: 'note', text: 'Mr. Vinod, Senior Merchandiser, Compass Tex' },
  { t: 'p', text: 'To be clear, this project captured data. It did not send automatic alerts. It is the step that makes alerts possible. [Read the full case study](/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/).' },
  { t: 'h3', text: 'Textiles: scanning straight into SAP' },
  { t: 'p', text: 'At Precot, a listed cotton-spinning company, the gap was between the shop floor and SAP. Their Head of IT describes the work this way:' },
  { t: 'p', em: true, text: '“StratAI started with our problem statement, then connected our CRM to our email system and linked shop-floor scanning directly to SAP. Our MD can now pull data in any format he needs.”' },
  { t: 'note', text: 'Vishwanathan, Head of IT, Precot' },
  { t: 'p', text: 'If this is where you are stuck, start with [how to capture shop-floor data](/blog/manufacturing-data-capture-ai-transformation/).' },

  { t: 'h2', id: 'mill-factory', toc: 'Spinning mill or garment factory?', text: 'What does this look like in a spinning mill or a garment factory?' },
  { t: 'p', text: 'The four problems are the same everywhere. What changes is where the early sign hides. These examples are typical situations, not one client’s story.' },
  { t: 'h3', text: 'In a spinning mill' },
  { t: 'p', text: 'The mill already records almost everything: Uster reports, ring frame logs, the EB meter, SAP. The trouble is timing. A supervisor starting at 6 am often reads a report about yesterday. If a ring frame has been breaking ends all night, the first person to notice may be the doffer.' },
  { t: 'p', text: 'With problem detection, the supervisor starts the shift with a short list: which frames moved away from normal overnight, and which one to visit first. See [AI for textile spinning mills](/industries/textile-spinning/).' },
  { t: 'h3', text: 'In a garment factory' },
  { t: 'p', text: 'Here, the early sign is usually a pile. Work builds up before one operation, and the supervisor notices when it is already high. Or an order sits at cutting while everyone assumes it is in stitching, until the buyer writes in.' },
  { t: 'p', text: 'With problem detection, the stuck order and the growing pile are visible by mid-morning, when moving two operators can still save the day. See [AI for garment manufacturers](/industries/garment-manufacturing/).' },

  { t: 'h2', id: 'cost', toc: 'What is one late discovery costing you?', text: 'What is one late discovery costing you?' },
  { t: 'p', text: 'You will see frightening figures online. ABB’s survey puts an hour of unplanned downtime at close to ₹70 lakh for a typical Indian business. But it covers sectors such as metals, oil and gas, and power, so it is probably not your number.' },
  { t: 'p', text: 'Don’t take our word, or anyone’s percentage. Pick one problem that keeps coming back and do the sum:' },
  { t: 'answer', text: '**Yearly cost** = (rejected pieces × cost per piece + lost hours × hourly cost of the line) × incidents per year' },
  { t: 'costCheck' },
  { t: 'note', text: 'The starting numbers are made up. They show a line drifting for three hours at 60 pieces an hour, with 20% rejected.' },
  { t: 'p', text: 'If the number is small, leave that problem alone. If it makes you sit up, you have found where to start.' },
  { t: 'cta', h: 'Do you hear about problems only at the evening review?', p: 'Bring us one problem that keeps coming back. We will look for its earliest sign with you.', primary: { label: 'Find the early sign, free', href: AUDIT_HREF }, secondary: { label: 'Tell us on WhatsApp', href: WA, external: true } },

  { t: 'h2', id: 'start', toc: 'Where should you start?', text: 'Where should you start?' },
  { t: 'p', text: 'Not with all four. We would rather see one system used every day than four that nobody opens. If you are unsure which, use this:' },
  { t: 'table', head: ['If this is your biggest pain', 'Start with', 'Because'], rows: [
    ['Customer complaints and returns', '**Camera defect detection**', 'Every escaped defect costs you twice: once in money, once in trust'],
    ['Rejections nobody can explain', '**Quality module**', 'It is the lightest to start, and it shows where a camera would help'],
    ['Breakdowns and night-shift surprises', '**Screen watcher**', 'The readings are often on your screens already'],
    ['Missed dates and status calls', '**Live production board**', 'Planning, sales and the plant stop working from three versions of the truth'],
  ] },
  { t: 'p', text: 'Then keep it small. One problem, one line, one owner:' },
  { t: 'ol', items: [
    '**Pick the problem that costs the most.** Use the sum above, not the loudest voice in the meeting.',
    '**Look back at the last ten times it happened.** What changed first? Who could have seen it?',
    '**Check whether that sign is recorded during the shift.** If it isn’t, fix that before you buy any AI.',
    '**Name one person who gets the alert.** Agree how quickly they respond.',
    '**Run it for four weeks and count.** How many alerts were useful? What did it miss? Expand only if people are acting on it.',
  ] },
  { t: 'p', text: 'Step 2 needs no software, only tea and an honest conversation with your operators.' },
  { t: 'h3', text: 'What to measure in those four weeks' },
  { t: 'table', head: ['Measure', 'How to work it out', 'What it tells you'], rows: [
    ['**Useful alerts**', 'Alerts that led to action ÷ all alerts', 'Whether people can trust it'],
    ['**Missed problems**', 'Problems people found that the system didn’t', 'Where data is missing'],
    ['**Response time**', 'From alert to first action', 'Whether the owner is the right one'],
    ['**Money saved**', 'Incidents avoided × cost of one incident', 'Whether to expand'],
  ] },
  { t: 'p', text: 'Record the same problem for four weeks before you start as well. It is boring, and it is the only way to prove that anything improved. Here is more on [how to measure AI success](/blog/how-to-measure-ai-success-manufacturing/).' },
  { t: 'h3', text: 'When we would tell you to wait' },
  { t: 'ul', items: [
    '**Nothing is recorded during the shift.** Fix capture first. It is cheaper, and useful even without AI.',
    '**A simple rule would do.** “Tell me if an order waits more than 60 minutes” doesn’t need AI.',
    '**Nobody will own the alert.** An alert without an owner is just more noise.',
  ] },
  { t: 'p', text: 'Not sure where you stand? Try our [five AI readiness questions](/blog/ai-readiness-for-manufacturing-companies-5-questions/).' },

  { t: 'h2', id: 'trust', toc: 'How do you get people to trust it?', text: 'How do you get your people to trust it?' },
  { t: 'p', text: 'This is where good systems die. Not in the software, but in the first week, when an alert is wrong and someone says “I told you so”.' },
  { t: 'ul', items: [
    '**Choose two champions.** One in management who protects the time, and one on the floor whom others listen to.',
    '**Let operators shape it.** Show it half-finished. At Compass Tex, we built to 60%, showed it to users and rebuilt it.',
    '**Go one line at a time.** A line that works is the best advertisement for the next one.',
    '**Admit the wrong alerts.** When one is wrong, say so, fix the limit and tell the person who reported it.',
    '**Never use it to blame.** The first time an alert is used against an operator is the last time operators help you.',
  ] },

  { t: 'h2', id: 'with-stratai', toc: 'What happens if you ask StratAI?', text: 'What happens if you ask StratAI to help?' },
  { t: 'p', text: 'There are five stages. Two are free, and you see the result of each one before you commit to the next.' },
  { t: 'table', head: ['Stage', 'How long', 'Fee', 'What you get'], rows: [
    ['**1. AI audit**', 'Half a day', 'Free', '3 to 5 AI use cases ranked by P&L impact'],
    ['**2. Deep dive**', '1 month', 'Paid', 'A full roadmap, after we study your processes, data and people'],
    ['**3. Prioritisation**', 'One leadership session', 'Free', 'Agreement on what to build first, and the targets'],
    ['**4. Build and roll out**', 'Months 2 to 5', 'Retainer', 'A working system, tested on your real production data'],
    ['**5. Measure and expand**', 'Month 4 onward', 'Retainer', 'Results tracked against the targets we agreed'],
  ] },
  { t: 'p', text: 'Expect first results from around month four, and a visible effect on your P&L in about six months. Anyone who promises it in three weeks hasn’t met your night shift. You can read the full process in [how we work](/engagement-model/).' },
  { t: 'p', text: 'There is no obligation to go past the audit. If the honest answer is “you don’t need AI for this yet”, the audit is the cheapest place to hear it.' },

  { t: 'faq', id: 'faqs', toc: 'Common questions', heading: 'Common questions' },

  { t: 'h2', id: 'evening', toc: 'The same meeting, a different evening', text: 'The same meeting, a different evening' },
  { t: 'p', text: 'It is 6:30 again. Someone reads out the day. Machine 4 was checked at 7:40 and never stopped. The late order left on time. There isn’t much to discuss.' },
  { t: 'p', strong: true, text: 'That is what good problem detection feels like. The best evening review is a short one.' },
  { t: 'cta', h: 'Find the first problem worth catching in your plant.', p: 'In a free half-day audit, we walk your floor, check the data you already have and rank 3 to 5 AI use cases by P&L impact. No fee, no commitment.', primary: { label: 'Book your free AI audit', href: AUDIT_HREF }, secondary: { label: 'Tell us on WhatsApp', href: WA, external: true } },
  { t: 'p', strong: true, text: 'Sources' },
  { t: 'ul', items: [
    'Siemens, The True Cost of Downtime 2024',
    'See, Drury, Speed and others, The Role of Visual Inspection in the 21st Century',
    'ABB, Value of Reliability survey, India findings, October 2023: 3,215 maintenance decision-makers worldwide, self-reported',
    'Thomas and Weiss, NIST, Maintenance costs and advanced maintenance techniques: 71 usable responses',
    'Crandall and Julien, IISE, Measuring the cost of quality',
    'Rockwell Automation, State of Smart Manufacturing 2026',
    'StratAI, Compass Tex case study, client testimonials and StratAI Handbook',
  ] },
]

export const FAQ_HEADING = 'Common questions'
export const FAQS = [
  { question: 'How can AI improve shop floor management?', answer: 'By shortening the gap between a problem starting and the right person knowing. Supervisors spend less time collecting updates and more time fixing the one or two things that need them today.' },
  { question: 'Do we need new machines or sensors?', answer: 'Often not to begin with. Screen watcher reads the screens you already have, and the quality module needs only a tablet. Camera defect detection needs cameras on the line.' },
  { question: 'Will it work with our SAP or ERP?', answer: 'Yes, in most cases. We work with your existing ERP and don’t ask you to replace it. The bigger question is how quickly shop-floor updates reach it.', answerMd: 'Yes, in most cases. We work with your existing ERP and don’t ask you to replace it. The bigger question is how quickly shop-floor updates reach it. Here is [why ERP struggles on the shop floor](/blog/ai-agentic-systems-sap-erp-manufacturing-shop-floor/).' },
  { question: 'Is this the same as a shop floor monitoring system?', answer: 'Not quite. Monitoring shows what is happening and waits for someone to look. Problem detection uses the same data to tell one person what is going wrong.' },
  { question: 'Will AI stop our line by itself?', answer: 'Only if you want it to. Camera defect detection can flag a defect or stop the line. We suggest starting with alerts, until your team trusts it.' },
  { question: 'How much does it cost?', answer: 'It depends on the problem, the number of lines and the data you already have. Our published consulting retainers for mid-market manufacturers run from ₹1.5 lakh to ₹5 lakh a month. See the full cost breakdown.', answerMd: 'It depends on the problem, the number of lines and the data you already have. Our published consulting retainers for mid-market manufacturers run from ₹1.5 lakh to ₹5 lakh a month. See the [full cost breakdown](/blog/ai-consulting-cost-for-manufacturing-india/).' },
  { question: 'Is our plant too small for this?', answer: 'Probably not for all of it. The quality module and the live production board suit small plants, because they run on tablets and simple updates. Camera defect detection and screen watcher make more sense for mid-sized and large plants.' },
  { question: 'How long before we see results?', answer: 'Plan for first results around month four and a visible P&L effect in about six months. The first months go into understanding the floor, fixing data capture and building with your team. At Compass Tex, the first measured results came in month four.' },
  { question: 'What if our data is messy?', answer: 'Most plants’ data is. You don’t need all of it to be clean. You need the data for one problem to be right, and recorded on time. Start there, and use our data readiness framework to see where you stand.', answerMd: 'Most plants’ data is. You don’t need all of it to be clean. You need the data for one problem to be right, and recorded on time. Start there, and use our [data readiness framework](/blog/manufacturing-ai-data-readiness-framework/) to see where you stand.' },
  { question: 'Who should join the free audit?', answer: 'Your leadership team and your operations team, together. The owner knows what hurts the business. The supervisor knows why it happens. We need both in the room.' },
  { question: 'Will operators feel they are being watched?', answer: 'Some will, and it’s a fair worry. Use alerts to fix processes, never to score individuals. Then ask which problem they would like to be warned about first. That one question changes the mood.' },
]
