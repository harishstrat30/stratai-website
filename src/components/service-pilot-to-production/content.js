// AI pilot to production page (/services/ai-pilot-to-production/), built 2026-12-31 from "AI Pilot to Production Services for Manufacturers  StratAI.pdf"
// (20 pages: the team's notes panel, then the mockup). The text is the owner's, as given, except:
//  - the top of the notes panel is cut off in the PDF (the slug, the meta description and the first related-pages rows are not visible), so the address
//    /services/ai-pilot-to-production/, the meta description and the form dropdown options were written by me; the title is the PDF's page title;
//  - the mockup does not show what the "Should you fix, restart or stop your AI pilot?" check says for each combination of ticks: the rule (see PilotCheck.jsx)
//    was written by me; the owner must CONFIRM or replace it;
//  - the hero form also asks for a work email (the leads table needs one), as every other form of the site does;
//  - the notes ask for "Palaniappan confirms the free audit can include a fix, restart or stop answer", "confirm you will review pilots built by other vendors" and
//    "clients named here agree to appear": all still open (see the memory note).
// Link pieces: a string, or [label, href] for a link, or { b: 'text' } for bold (see Pieces in ../industry-page/IndustryPage.jsx).
// Outside sources (Gartner, Deloitte, S&P Global, RAND) are named as plain text: the site links to no other website.
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/nav'

export const PATH = '/services/ai-pilot-to-production/'
export const PAGE_URL = 'https://stratai.io/services/ai-pilot-to-production/'
export const NAME = 'AI pilot to production'
export const SOURCE = 'services-ai-pilot-to-production'
export const PAGE_LABEL = 'AI pilot to production page'

const wa = text => `https://wa.me/918925313148?text=${encodeURIComponent(text)}`
export const WA_PILOT = wa('Hi StratAI, I would like to talk to a co-founder about our AI pilot that is stuck (AI pilot to production).')
export const WA_VALUE = wa('Hi StratAI, I would like to talk to a co-founder about what our AI pilot would be worth if people used it every day.')

export const META = {
  title: 'AI Pilot to Production Services for Manufacturers | StratAI',
  description: 'AI pilot stuck? We find why it fails on your shop floor and tell you straight: fix, restart or stop. Starts with a free half-day AI audit at your plant.',
  updated: '31 December 2026',
  updatedISO: '2026-12-31',
  serviceName: 'AI pilot to production services',
  serviceType: 'AI pilot to production services',
  audience: 'Manufacturers in India with an AI trial that is stuck, unused or unproven',
}

// The hero form's dropdown. Only "Works in demos, fails on the floor" is in the mockup; the rest were written to match.
export const FORM_LABEL = 'What is happening with it?'
export const FORM_OPTIONS = ['Works in demos, fails on the floor', 'Operators do not use it', 'Nobody knows what it saved', 'Not connected to our ERP', 'The person who ran it left', 'Not sure yet']

export const HERO = {
  brand: ['It worked in the demo. ', 'Then it met the night shift.'],
  h1: 'AI pilot to production services for manufacturers in India',
  lead: 'You paid for AI. You got a good demo, a few logins and a team that is back on Excel. We come to your plant, find the real reason it is stuck, and tell you straight: fix it, restart it or stop it. If it is worth saving, we make it part of the daily job.',
  ticks: ['Starts with a free half-day audit', 'Works with your ERP and Excel', 'A clear answer, even if it is “stop”'],
  buttons: [['Check your pilot in 1 minute', '#check'], ['See what we took live', '#proof']],
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Co-Founder, StratAI',
  reviewerAfter: ' (MBA, IIM Bangalore)',
  form: {
    eyebrow: 'Free · half a day · no commitment',
    heading: 'Tell us where your pilot is stuck',
    button: 'Book my free AI audit',
  },
}

export const WHAT = {
  h2: 'What does AI pilot to production mean?',
  answer: 'AI pilot to production is the work of turning an AI trial into a system your team uses every day: connected to live data, owned by named people, and measured against a business target.',
  p: [
    'A pilot answers one question: can the AI do this task? Production answers a harder one: does it still work on Monday morning, with real data, a new operator and nobody from the vendor in the room? That second question is where pilots get stuck.',
  ],
  shortH: 'In short',
  short: [
    ['Who it’s for', 'manufacturers with an AI trial that is stuck, unused or unproven'],
    ['First step', 'free half-day audit at your plant'],
    ['What you learn', 'fix, restart or stop, and why'],
    ['First results', 'usually from month 4'],
    ['Main measure', 'daily use, and money saved against a baseline'],
  ],
}

export const PROBLEM = {
  eyebrow: 'The problem',
  h2: 'Why does our AI prototype work in demos but fail in production?',
  p: 'Because the demo was tested on clean data, by the people who built it, on a good day. Your shop floor has none of those. See if this story sounds familiar.',
  day: [
    ['Week 6', 'The demo', 'It reads every document and spots every defect. The MD is pleased. Someone says “let’s roll it out”.'],
    ['Month 3', 'The real data', 'Blurred photos, missing batch numbers, three spellings of one supplier. Accuracy drops. Nobody announces it.'],
    ['Month 5', 'The quiet exit', 'Operators enter data twice, once in the AI and once in the ERP. So they stop using the AI.'],
    ['Month 8', 'The question', 'Finance asks what it saved. The room goes quiet, because nobody wrote down the number before you started.'],
  ],
  statsH: 'You are not the only one',
  stats: [
    ['48%', 'of AI projects reach production, on average', 'Gartner survey, 2024'],
    ['8 months', 'average time from AI prototype to production', 'Gartner survey, 2024'],
    ['1 in 5', 'manufacturing AI use cases scaled across sites or company-wide', 'Deloitte, 2026'],
    ['46%', 'of proofs of concept scrapped before production, on average', 'S&P Global, 2025'],
  ],
  note: 'Gartner surveyed 644 people in the US, Germany and the UK. Deloitte surveyed more than 140 manufacturers. S&P Global surveyed more than 1,000 people in North America and Europe. None of these is an India-only figure.',
}

export const BAND_QUIET = { h2: 'Has your pilot gone quiet?', button: ['Find out why, free', 'audit'] }

// The "fix, restart or stop" check (PilotCheck.jsx). The first two lines matter most (the mockup says so); the verdict rule is written in PilotCheck.jsx.
export const CHECK = {
  eyebrow: 'Try it',
  h2: 'Should you fix, restart or stop your AI pilot?',
  p: 'Tick every line that is true today. Be strict. “Almost” is a no.',
  items: [
    'We can say in one sentence which business problem it solves',
    'That problem still costs us real money every month',
    'It has been tested on our own messy, everyday data',
    'It gets data without anyone typing it twice',
    'Someone in our company owns it, by name',
    'We recorded the numbers before we started',
  ],
  noneH: 'Tick what is true to see where you stand',
  noneP: 'The first two matter most. If the problem is unclear or no longer costs you money, better technology won’t save the pilot.',
  button: 'Get a second opinion, free',
  verdicts: {
    fix: {
      title: 'Fix it',
      h: 'This looks like one to fix',
      p: 'The problem is real and most of the basics are in place. The gap is probably the connection, the owner or the training.',
      d: 'The problem is real and the AI does the task. What’s missing is the connection, the owner or the training. This is often the quickest route.',
    },
    restart: {
      title: 'Restart it',
      h: 'This looks like one to restart, smaller',
      p: 'The problem is real, but the pilot is missing too many basics. Keep the lessons and rebuild it smaller.',
      d: 'The problem is real, but the pilot was built on the wrong data or for the wrong user. Keep the lessons and rebuild smaller.',
    },
    stop: {
      title: 'Stop it',
      h: 'This may be one to stop, or to rethink',
      p: 'If the problem is unclear or no longer costs you money, better technology won’t save the pilot. A second opinion will tell you.',
      d: 'The problem is small, has gone away, or needs only a simple rule. Stopping frees money and attention for something better.',
    },
  },
}

export const SOLVE = {
  eyebrow: 'What we solve',
  h2: 'What is really blocking your AI pilot?',
  p: 'What people complain about is rarely the real cause. Find your complaint on the left.',
  head: ['What you hear', 'What is usually behind it', 'What we do about it'],
  rows: [
    ['“It was accurate in the trial.”', 'It was tested on tidy samples, not on a normal Tuesday', ['Test it on your real production data, including the ugly cases. See ', ['how to check your data', '/blog/manufacturing-ai-data-readiness-framework/']]],
    ['“The operators don’t use it.”', 'It adds a step to their day and gives nothing back', ['Watch the job, remove the extra step, rebuild with the people who do it. See ', ['AI on the shop floor', '/blog/ai-shop-floor-integration-manufacturing/']]],
    ['“We still type it into SAP.”', 'The pilot was never connected to your ERP', ['Connect it, so data moves once. See ', ['ERP and AI integration', '/blog/erp-ai-integration-manufacturing/']]],
    ['“Nobody knows what it saved.”', 'No starting number was recorded', ['Set the baseline now and track one money figure. See ', ['how to measure AI success', '/blog/how-to-measure-ai-success-manufacturing/']]],
    ['“The person who ran it left.”', 'It belonged to one enthusiast, not to the business', ['Name two owners: one in management, one on the floor. See ', ['how to choose AI champions', '/blog/ai-transformation-manufacturing-champion-selection/']]],
    ['“The vendor doesn’t understand our process.”', 'They knew AI, but not your industry', ['Start on your floor, not in the software. Use the ', ['vendor domain test', '/vendor-domain-test/'], '.']],
    ['“It works, but only on one line.”', 'No plan for the second line, the other shift or training', ['Roll out one line at a time, with a go or no-go check before each']],
  ],
  rand: ['This matches what researchers hear too. When RAND interviewed AI practitioners in industry, about 84% named leadership issues, such as unclear problems and shifting priorities, as a main cause of failure. More than half named data. (Source: RAND, 2024, 50 industry interviews.) For the full picture, read ', ['the real problems with AI implementation', '/blog/problems-ai-implementation-manufacturing/'], '.'],
}

export const FLOOR = {
  eyebrow: 'On the floor',
  h2: 'What does a stuck AI pilot look like, and how do you unstick it?',
  p: 'Three typical situations, drawn from common problems and not from one client. Each has a first check you can do yourself this week.',
  cases: [
    {
      tag: 'Quality', h3: 'The camera that cried wolf',
      rows: [
        ['What happened', 'It caught defects in the trial. On the line, it also stopped good pieces. By day three, someone switched it off.'],
        ['The real cause', 'It was trained on clear photos in good light. Nobody agreed how many good pieces it was allowed to reject.'],
        ['Check this week', 'Take 100 pieces it rejected. Ask your best inspector how many were really bad.'],
        ['How we unstick it', 'Collect images from your own line and shifts, agree the limit with quality and production, and let it only flag, not stop, until people trust it.'],
      ],
      link: ['See Quality AI', '/solutions/quality-ai/'],
    },
    {
      tag: 'Orders and purchase', h3: 'The reader that made more typing',
      rows: [
        ['What happened', 'It reads purchase orders well. But the team still copies the result into the ERP, and checks every line because one was wrong once.'],
        ['The real cause', 'It stops one step before the job is done. Nobody decided which entries need checking and which don’t.'],
        ['Check this week', 'Time ten orders with the AI and ten without. Include the checking.'],
        ['How we unstick it', 'Send the entry to the ERP for approval, highlight only the doubtful fields, and measure minutes per order.'],
      ],
      link: ['See Procurement AI', '/solutions/procurement-ai/'],
    },
    {
      tag: 'Company knowledge', h3: 'The assistant nobody asks',
      rows: [
        ['What happened', 'Everyone tried it in the first week. It gave a few confident wrong answers. Now only the IT team opens it.'],
        ['The real cause', 'It was given every document and no job. It answers everything a little, and nothing reliably.'],
        ['Check this week', 'Ask five people for the one question they need answered every day. Test it on those five.'],
        ['How we unstick it', 'Limit it to a few real questions, connect it to live ERP data, and make it say when it doesn’t know.'],
      ],
      link: ['See Claude implementation', '/claude-implementation/'],
    },
  ],
  more: ['Stuck somewhere else? We also work on ', ['machine downtime', '/solutions/throughput-ai/'], ', ', ['late orders', '/solutions/delivery-ai/'], ' and ', ['engineering drawings', '/solutions/engineering-drawing-ai/'], '.'],
}

export const STANDARD = {
  eyebrow: 'The standard',
  h2: 'How do you know an AI system is ready for production?',
  p: 'It is ready when it works without its builders in the room. Use this as your acceptance list with any vendor, including us.',
  head: ['Check', 'A pilot', 'Ready for production'],
  rows: [
    ['Data', 'A file someone exported once', 'Arrives by itself from your ERP, machines or floor entries'],
    ['Accuracy', 'Shown on selected examples', 'Measured on everyday work, across shifts'],
    ['Mistakes', 'Explained away in the meeting', 'There is a clear step for when it is wrong or unsure'],
    ['People', 'Used by the project team', 'Used by operators who were not part of the trial'],
    ['Owner', 'The vendor', 'A named person inside your company'],
    ['Failure', 'Everyone waits', 'There is a manual fallback, and people know it'],
    ['Value', '“It looks promising”', 'One number, compared with the starting point, every month'],
  ],
}

export const RESCUE = {
  h2: 'Is it worth rescuing a stuck AI pilot?',
  p: 'Often, yes. You have already paid for the hardest lesson, which is what doesn’t work in your plant. But not every pilot deserves more money, and we will say so.',
  quote: 'All use cases came to mind only as we went deeper into the previous use case. This is how real AI transformation works.',
  by: 'Palaniappan SN, Co-Founder, StratAI',
  worth: { h3: 'Worth it when', items: ['The problem still costs you money every month', 'A few people genuinely like using it', 'The data exists, even if it is messy', 'One manager is ready to own it'] },
  notYet: { h3: 'Not worth it when', items: ['Nobody can name the problem it solves', 'A simple rule or report would do the same job', 'It was built to impress, not to be used', 'No one on the floor has time to try again'] },
  foot: ['Not sure? Take the ', ['5-question readiness check', '/blog/ai-readiness-for-manufacturing-companies-5-questions/'], ', or read ', ['why most CXOs never see AI in the P&L', '/blog/ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl/'], '.'],
}

export const TEAM = {
  eyebrow: 'Your team',
  h2: 'What does each person need before they say yes?',
  p: 'A pilot doesn’t die in one meeting. It dies because everyone has a different worry, and nobody answers them.',
  head: ['Who', 'What they are really thinking', 'What we give them'],
  rows: [
    ['Owner or MD', '“I have paid once. Why should I pay again?”', ['A straight answer on the pilot, one money target, and a decision point after every stage']],
    ['Plant head', '“This will slow my line in the busiest month.”', ['One line first, a manual fallback, and no second line until the first one works']],
    ['IT head', '“I will be left supporting something I didn’t build.”', ['A clear map of data and connections, and a say before anything touches the ERP. See the ', ['roadmap for IT teams', '/blog/ai-implementation-roadmap-manufacturing-it-teams/'], '.']],
    ['Finance', '“Show me the number, not the dashboard.”', ['A starting figure agreed before the build, and the same figure reviewed every month']],
    ['Operator', '“Is this to help me or to catch me?”', ['A chance to correct it before it is finished, and one task taken away from their day']],
  ],
}

// Three client cards. `tone` is the label colour: measured (green) or wip (amber).
export const PROOF = {
  eyebrow: 'Proof',
  h2: 'What has StratAI taken from first version to daily use?',
  p: 'These are systems we built from the start, not pilots we took over from someone else. They show how we get AI past the demo and into real work.',
  items: [
    {
      tone: 'measured', tag: 'Measured · garments, Tirupur',
      big: ['3 min 45 sec', '1 min 45 sec'],
      h3: 'Built to 60%, shown to users, then rebuilt',
      p: 'At a German buying house, we spent three months with inspectors, merchandisers, IT and the MD. Users corrected an unfinished version before it went live. Daily data entry after the shift fell from 1.5 hours to zero.',
      quote: 'StratAI started on the shop floor — and came back to the shop floor to see if it actually worked. That’s the difference.',
      by: 'Mr. Vinod, Senior Merchandiser',
      link: ['Read the garment case study', '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/'],
    },
    {
      tone: 'measured', tag: 'Measured · furnishings, Coimbatore',
      big: ['1–1.5 hours', '2 seconds'],
      h3: 'One problem finished before the next began',
      p: 'Only two people at Symphony Furnishings could price an order. We captured their logic. Quotes are about 50% faster, and each confirmed order now creates its own stitching sheet.',
      quote: 'We’ve been working with StratAI for two years and found the relationship truly successful.',
      by: 'Arun, Director, Symphony Furnishings',
      link: ['Read the Symphony case study', '/case-studies/symphony-furnishings-ai-transformation-case-study/'],
    },
    {
      tone: 'measured', tag: 'In production · textiles',
      big: ['17 SAP modules'],
      h3: 'Connected to the ERP people already use',
      p: 'At Precot, a listed cotton-spinning company, one chatbot answers questions across 17 SAP modules. We also linked shop-floor scanning directly to SAP.',
      quote: 'StratAI started with our problem statement, then connected our CRM to our email system and linked shop-floor scanning directly to SAP.',
      by: 'Vishwanathan, Head of IT, Precot',
      link: ['AI for textile spinning', '/industries/textile-spinning/'],
    },
  ],
}

export const BAND_VALUE = { h2: 'What would your pilot be worth if people used it every day?', button: ['Talk to a co-founder', WA_VALUE] }

// The stuck-pilot cost calculator (StuckCost.jsx): cost so far = months stuck x (fees + team time + the saving you are missing).
export const COST = {
  eyebrow: 'Your numbers',
  h2: 'What is a stuck AI pilot costing you?',
  p: ['More than the vendor’s bill. ', { b: 'Cost so far = months stuck × (fees + team time + the saving you are missing).' }],
  p2: [
    'The starting values are examples. Change them to yours. The last box is the hardest to fill honestly, and the one your finance head will ask about. If you can’t fill it, that may be why the pilot is stuck. Compare the total with ',
    ['AI consulting costs in India', '/blog/ai-consulting-cost-for-manufacturing-india/'],
    '.',
  ],
  fields: [
    ['months', 'Months since the demo', 6, 0, 120, 1],
    ['fees', 'Fees and licences a month (₹)', 50000, 0, 100000000, 1000],
    ['team', 'Team time a month (₹)', 30000, 0, 100000000, 1000],
    ['saving', 'Expected saving a month (₹)', 100000, 0, 1000000000, 5000],
  ],
  resultLabel: 'Your stuck pilot has cost you about',
  button: 'Check this number with us, free',
}

export const PROCESS = {
  eyebrow: 'Process',
  h2: 'How do we move your AI pilot into production?',
  p: ['Five stages. You decide after each one whether to continue. See ', ['how we work', '/engagement-model/'], '.'],
  steps: [
    ['Half a day · free', '1. AI audit', 'We see the pilot, meet the people who should be using it, and tell you: fix, restart or stop.'],
    ['1 month · paid', '2. Deep dive', 'We study the process, data and systems, record the starting numbers and write the plan.'],
    ['1 session · free', '3. Decide', 'Your leadership picks one system, one owner and one target. Everything else waits.'],
    ['Months 2–5 · retainer', '4. Build and roll out', 'We connect it, test it on live data, and move line by line with training on each shift.'],
    ['From month 4 · retainer', '5. Measure, improve', 'Monthly review of use and savings. The next system starts when this one delivers.'],
  ],
  needH: 'Keep these ready for the audit',
  need: ['Access to the pilot, one person who uses it, one who stopped using it, and any numbers from before it started. The person who stopped is often the most useful one in the room.'],
  industryH: 'AI for your industry',
  industries: [['Garments', '/industries/garment-manufacturing/'], ['Textile spinning', '/industries/textile-spinning/'], ['Jewellery', '/industries/jewellery-manufacturing/'], ['D2C and FMCG', '/industries/d2c-fmcg-manufacturing/'], ['Medical devices', '/industries/medical-devices/']],
  weeksH: 'What happens in the one-month deep dive?',
  weeks: [
    ['Week 1', 'Watch the work', 'We stand where the pilot should be used and see what people do in its place.'],
    ['Week 2', 'Check the data', 'ERP, spreadsheets and floor entries: what exists, what is late and what is missing.'],
    ['Week 3', 'Talk to people', 'Management and the floor, separately. The two stories are often different.'],
    ['Week 4', 'Show you the plan', 'What to build, in what order, with the money each step should bring. You decide.'],
  ],
}

export const VENDOR = {
  eyebrow: 'Before you pay again',
  h2: 'What should you ask any AI vendor before you pay again?',
  p: 'Take these seven questions into your next vendor meeting. Ask us the same ones.',
  items: [
    ['Which number will this change, and what is it today?', 'If they can’t answer, there will be nothing to show finance later.'],
    ['Can we test it on last week’s data, not yours?', 'Bring the worst day, not the best one.'],
    ['What happens when it is wrong?', '“It is very accurate” is not an answer. Ask who notices, and what they do next.'],
    ['Which step does it remove from my operator’s day?', 'If it only adds one, it will be ignored by the second month.'],
    ['How does the result get into our ERP?', '“Export to Excel” means someone will be typing.'],
    ['If we stop working together, what do we keep?', 'Get the data, documents and access rights in writing before you start.'],
    ['What would make you advise us to stop?', 'A partner has an answer ready. A salesperson doesn’t.'],
  ],
}

export const BAND_ASK = { h2: 'Want to put these seven questions to us?', button: ['Ask us at your plant, free', 'audit'] }

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'AI pilot to production: common questions',
  items: [
    { q: 'How long does it take to move an AI pilot into production?', a: ['With StratAI, plan for about four to five months to a working, adopted system, with a visible effect on your P&L in about six. Gartner’s survey found an average of eight months from prototype to production.'] },
    { q: 'Which AI consulting companies in India help move from pilot stage to production?', a: ['StratAI does this for mid-market manufacturers, from its base in Coimbatore. Whoever you choose, ask three things: what have you taken live in my industry, who will be on my shop floor, and which number will you be measured on?'] },
    { q: 'Can you work on a pilot that another vendor built?', a: ['We can review it in the free audit. Whether we fix it or rebuild it depends on whether you have access to the system, its data and its documents. Check those rights in your vendor contract first.'] },
    { q: 'Do we need to replace our ERP?', a: ['No. We build on top of what you have. Your ERP stays the main record, and the AI reads from it and writes to it.'] },
    { q: 'What does it cost?', a: ['The half-day audit is free. The one-month deep dive is quoted after it, once we have seen the pilot. The build runs on a monthly retainer. See ', ['typical AI consulting costs', '/blog/ai-consulting-cost-for-manufacturing-india/'], '.'] },
    { q: 'Why a retainer and not a fixed price?', a: ['A fixed-price project ends when the software is handed over, and that is exactly where many pilots get stuck. With a retainer, we stay through adoption and are reviewed every month on the target you agreed. See ', ['how the retainer works', '/engagement-model/'], '.'] },
    { q: 'Will this disturb production?', a: ['We start with one line and keep the manual way running beside it. Nothing moves to the next line until your team says the first one works.'] },
    { q: 'What if our data is not good enough?', a: ['It doesn’t have to be perfect everywhere. It has to be right and on time for one problem. If it isn’t, we fix how it is captured first. See ', ['manufacturing data capture', '/blog/manufacturing-data-capture-ai-transformation/'], '.'] },
    { q: 'How do we get operators to use it?', a: ['Let them correct it before it is finished, remove a task for every task you add, and never use it to blame anyone. People use tools that make their own day easier.'] },
    { q: 'What is the difference between an AI pilot and a proof of concept?', a: ['A proof of concept shows that the AI can do the task. A pilot tries it with real users for a limited time. Production means it is part of the daily job.'] },
    { q: 'We don’t have a pilot yet. Where should we start?', a: ['Start by choosing the right problem, so you don’t end up needing this page. See ', ['AI strategy consulting', '/services/ai-strategy-consulting/'], '.'] },
  ],
}

export const FINAL = {
  h2: 'You have already paid for the pilot. Let’s find out if it can pay you back.',
  p: 'Give us half a day at your plant. Bring the pilot, one person who uses it and one who gave up on it. You’ll leave with a straight answer and your top 3 to 5 AI opportunities ranked by P&L impact, whether or not you work with us.',
  button: 'Book my free AI audit',
  call: `Call ${PHONE_DISPLAY}`,
  callHref: PHONE_TEL,
  small: 'No fee. No commitment. Reply within 1 working day.',
  quote: 'They earned something most vendors never do — our trust.',
  by: 'Mr. Mohan, Managing Director, Tirupur buying house',
}

// Plain names of the outside sources the page quotes (listed in the WebPage schema as citations; no links to other websites).
export const SOURCES = [
  'Gartner press release, 7 May 2024: 48% of AI projects reach production, eight months from prototype to production',
  'Deloitte, AI in Manufacturing 2026: about 20% of use cases scaled',
  'S&P Global Market Intelligence, 2025: 46% of proofs of concept scrapped',
  'RAND, RRA2680-1, August 2024: causes of AI project failure',
]
