// HR AI page (/services/hr-ai-for-manufacturing/), built 2026-12-22 from "services hr-ai – page mockup.pdf" (9 pages). Same template as the Engineering Drawing AI page.
// The text is the owner's, written as given, except:
//  - the four "[Confirm ...]" notes in the mockup are filled in so the page has no open tags, from what the site already says elsewhere; the owner must CONFIRM them:
//      * under the booking form: "Worker data is confidential." + "We sign your NDA before you share any attendance, payroll or hiring data." (the NDA wording the site's old
//        home copy used, adapted to worker data);
//      * the FAQ "Is our workers' personal data safe?": confidential, NDA first, designed with the DPDP Act 2023 in mind (the mockup's own words), no marketing use without
//        written approval, sensitive data can stay in your own environment, and the details (what data, who sees it, how workers are informed) are agreed in the audit.
//        It does NOT say where data is stored, how consent is collected or whether data trains models: the site has never stated that and the owner has not said;
//      * "Worker data handled with care" keeps the mockup's own DPDP sentence;
//      * the languages answer keeps "Typically Tamil, Hindi and English, with other languages your workers speak added as needed" as written (it is hedged already);
//  - SEO spec (2026-12-22, "SEO, AEO & GEO spec for this page (1).pdf"): title (60 chars), description (149), serviceType "HR analytics and automation", service name "HR AI for Manufacturing",
//    the 60-word "What is" box (trimmed from the mockup's 64 words: "automatically" and the em dash dropped, "is built for" -> "suits"), the Symphony link to the /blog/ post the spec names,
//    and "HR AI for manufacturing" spelled out in Key takeaways (the spec lists it there); everything else of the spec was already on the page;
//  - the small label above the headline ("HR AI · Attendance, attrition & hiring for factories") is left out, as on every other page of the site since 2026-12-18;
//  - the "UC06 HR Intelligence demo video (20s)" slot: the owner's trailer file plays in the hero since 2026-12-24 (see VIDEO below); the audit form card shows only if VIDEO has neither a url nor a file;
//  - the "Team photo with a factory HR team" placeholder is the three real avatars (WHY.card.photo is an empty slot for a real photo);
//  - the options of the booking form's two dropdowns (the mockup only names the fields "Number of shop-floor workers" and "Your biggest HR headache"), the title and the
//    description for search (the mockup has no SEO spec) were written to match the page.
// Link pieces: a string, or [label, href] for a link (see Pieces in ../industry-page/IndustryPage.jsx).
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/nav'

const BASE = 'https://stratai.io'
export const PATH = '/services/hr-ai-for-manufacturing/'
export const NAME = 'HR AI'
export const SOURCE = 'services-hr-ai'
export const PAGE_LABEL = 'HR AI page'

const wa = text => `https://wa.me/918925313148?text=${encodeURIComponent(text)}`
export const WA_HR = wa('Hi StratAI, I would like to talk about an HR headache in our factory (HR AI).')
export const WA_TEAM = wa('Hi StratAI, I would like to talk to your team about HR AI for our factory.')
export const WA_GENERAL = wa('Hi StratAI, I would like to know more about HR AI for manufacturing.')

// The "HR intelligence" demo video (UC06, 20 seconds). The owner's own trailer file is on the page: public/videos/hr-ai-intelligence.mp4
// (1280x720, 2.2 MB, made from "StratAI Trailer UC06 - HR Intelligence (20s).mp4" on 2026-12-24) with a poster frame. It loads nothing until a visitor presses play.
// Once the video is on YouTube, put its link in `url`: the page then shows the YouTube player instead and the VideoObject uses the YouTube address.
// If both `url` and `file` are empty the hero shows the audit form card.
export const VIDEO = {
  url: '',
  file: '/videos/hr-ai-intelligence.mp4',
  poster: '/videos/hr-ai-intelligence-poster.jpg',
  width: 1280, height: 720,
  uploadDate: '2026-12-24T12:00:00+05:30',   // full ISO 8601 with a time zone: Google Search Console flags a bare date ("missing a timezone")
  title: 'HR AI for manufacturing: HR intelligence for a factory workforce in 20 seconds',
  caption: 'Watch: HR intelligence for a factory workforce in 20 seconds.',
  description: 'A 20-second StratAI trailer for HR AI: attendance capture, policy-based leave decisions and an HR intelligence dashboard for a factory workforce. The dashboard figures in the video are illustrative.',
}

export const META = {
  title: 'HR AI for Manufacturing: Attendance & Attrition AI | StratAI',
  description: 'HR AI for manufacturers: predict absenteeism and attrition, hire faster and answer HR queries on WhatsApp. Built in Coimbatore. Book a free AI audit.',
  updated: '22 December 2026',
  updatedISO: '2026-12-22',
  serviceName: 'HR AI for Manufacturing',
  serviceType: 'HR analytics and automation',
  audience: 'Spinning mills, garment units, foundries and engineering plants with large shift-based workforces',
}

export const FORM_OPTIONS = [
  'Absenteeism around festivals and paydays',
  'Losing trained workers',
  'Slow shop-floor hiring',
  'Workers’ HR queries and paperwork',
  'Not sure yet',
]
export const FORM_SIZES = ['Under 200', '200 to 500', '500 to 1,000', 'More than 1,000']

export const HERO = {
  // The big brand headline (a paragraph with the look of the headline, as on the other Services and industry pages); the page's one H1 is the keyword line `h1` below it. Written by me 2026-12-28: the owner must confirm.
  brand: ['Know on Saturday who will show up ', 'on Monday.'],
  h1: 'HR AI for manufacturing: know who will show up, who might leave, and who to hire next',
  lead: 'It’s 6 am on the Monday after a festival and your supervisor is counting heads at the gate. Our HR AI tells you on Saturday which lines will be short, flags workers who may be about to leave, and answers payslip and leave questions on WhatsApp in your workers’ own language.',
  buttons: [['Book my free AI audit →', 'audit'], ['WhatsApp us your HR headache', WA_HR]],
  ticks: ['People make every HR decision', 'Works on WhatsApp, in local languages', 'Built in Coimbatore'],
  reviewer: 'Palaniappan SN',
  reviewerRole: 'Co-founder',
  // The short hero form (HrHeroForm.jsx, made like the home page's audit form): heading, a bold first part + the rest of the line under it, the button.
  form: {
    heading: 'See it on your own attendance data',
    subBold: 'Half-day · No fee · No commitment.',
    sub: 'Bring a few months of attendance and we show you what the AI finds in it.',
    button: 'Book my free AI audit →',
  },
}

export const WHAT = {
  h2: 'What is HR AI for manufacturing?',
  p: 'HR AI for manufacturing is software that uses your attendance, shift, payroll and hiring data to predict absenteeism and attrition, speed up blue-collar hiring, plan shifts by skill, and answer workers’ HR questions. It suits factories with large, shift-based, often contract or migrant workforces. At StratAI, the AI only recommends: your HR team and supervisors make every decision about people.',
  shortH: 'In short',
  short: [['Input', 'attendance, shifts, payroll, hiring records'], ['Output', 'alerts, forecasts, shortlists, WhatsApp answers'], ['Who decides', 'your HR team'], ['Results', 'measurable in your P&L within 6 months']],
}

export const TAKEAWAYS = {
  h2: 'Key takeaways',
  items: [
    'HR AI predicts absenteeism and attrition so supervisors can act before a line runs short.',
    'It speeds up blue-collar hiring and onboarding, and answers HR queries on WhatsApp in Tamil, Hindi and other languages.',
    'AI recommends, people decide: no worker is hired, warned or let go by an algorithm.',
    'HR AI for manufacturing is built for spinning mills, garment units, foundries and engineering plants in Coimbatore, Tirupur and across India.',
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
  h2: 'Why is managing a factory workforce so hard for HR teams in India?',
  p: 'Your production plan assumes people will turn up. But shop-floor workforces move fast — workers go home for harvest and festivals, contract staff switch employers for a small raise, and your HR team spends its week on registers and spreadsheets instead of people. The numbers behind it:',
  stats: [
    ['69%', 'of blue-collar hires in India are temporary, with an average tenure of just 21 months.', 'Deloitte, Blue Collar Workforce Trends 2025'],
    ['55%', 'annual turnover is possible among blue-collar workers, with monthly attrition of 8–24% across industries.', 'BetterPlace & TeamLease, via Horizon Industrial Parks'],
    ['50%+', 'of the roughly 2 lakh workers in Coimbatore’s spinning mills come from other districts and states.', 'The News Minute'],
    ['51%', 'of HR professionals spend at least half their week on repetitive admin tasks.', 'Eagle Hill Consulting'],
  ],
  quote: { text: 'Production in the industrial units has been hit drastically due to lack of workers.', by: 'C. Siva Kumar,', title: 'President, Coimbatore Tirupur District Micro and Cottage Entrepreneur Association (COTMA), to DT Next', after: 'In April 2026, more than three lakh migrant workers in Coimbatore and Tiruppur mills had not returned after Holi and Ram Navami (ThePrint). Most factories found out at the gate.' },
}

export const FAMILIAR = {
  eyebrow: 'Sound familiar?',
  h2: 'How many shifts ran short last month because people didn’t turn up?',
  p: 'In a free half-day audit we look at your attendance and attrition data and show you what AI could have warned you about.',
  buttons: [['Find my absentee pattern →', 'audit'], ['Talk to our team', WA_TEAM]],
}

export const BUILD = {
  eyebrow: 'What we build',
  h2: 'What does HR AI do for a manufacturing company?',
  p: 'Six connected capabilities. Most factories start with attendance or the WhatsApp helpdesk, because both pay back fastest.',
  items: [
    ['AI attendance management & absenteeism prediction', ['Reads your biometric and shift data, spots patterns around festivals, harvests and paydays, and warns supervisors days ahead which lines may run short.']],
    ['Employee attrition prediction', ['Flags early signs that a worker may leave — falling attendance, overtime changes, a new supervisor — so HR can have a conversation before the resignation.']],
    ['Blue-collar hiring & onboarding automation', ['Candidates apply on WhatsApp, share documents by photo, and get screened and scheduled automatically. HR sees a ready shortlist, not a pile of calls.']],
    ['WhatsApp HR helpdesk in local languages', ['Workers ask about payslips, leave balance, PF or shift timings by text or voice note, in Tamil, Hindi or their own language, and get an answer in seconds.']],
    ['Skill matrix & workforce planning AI', ['Knows who can run which machine. When someone is absent, it suggests the best replacement so the line keeps moving. Connects to ', ['Throughput AI', '/solutions/throughput-ai/'], '.']],
    ['Contract labour records & payroll inputs', ['Prepares attendance, overtime and contractor records for payroll, PF and ESI in one place. Your HR team and auditor review and sign off.']],
  ],
  start: null,   // the mockup has no "Not sure where to start?" card on this page, so the six capabilities fill two rows
}

export const HOW = {
  eyebrow: 'How HR AI works',
  h2: 'How does HR AI predict absenteeism and attrition in a factory?',
  steps: [
    ['Connect your data', 'Biometric attendance, shift rosters, payroll and hiring records — even Excel.'],
    ['AI learns your patterns', 'Festivals, harvests, paydays, shifts, departments and supervisors.'],
    ['Alerts reach supervisors', 'A short WhatsApp or dashboard alert: who may be absent, which line is at risk.'],
    ['People decide', 'HR talks to the worker, plans cover or adjusts shifts. The AI never acts alone.'],
    ['It gets sharper', 'Every outcome feeds back, so next month’s forecast is more accurate.'],
  ],
  quote: { text: 'Blue-collar hiring can no longer be treated as a volume exercise.', by: 'Taggd,', title: 'How Automotive Companies Can Build a Skilled Blue-Collar Workforce', year: '', after: 'Hiring more people faster doesn’t fix a leaking bucket. HR AI helps you see who stays, why they leave, and where to hire from next.' },
}

export const SEND = {
  eyebrow: 'See it with your own data',
  h2: 'Send us 3 months of attendance. See which days AI would have flagged.',
  p: 'An Excel export from your biometric system is enough. We’ll show you the patterns hiding in it.',
  buttons: [['Book my free AI audit →', 'audit'], ['WhatsApp us', WA_GENERAL]],
}

export const STORY = {
  eyebrow: 'A familiar story',
  h2: 'The Monday after Pongal at a Coimbatore spinning mill — before and after HR AI',
  p: 'Illustrative scenario based on how festival absenteeism typically hits mills in western Tamil Nadu.',
  before: { h3: 'Before', rows: [
    ['6:00 am Monday', 'Selvi, the HR executive, counts 41 empty spots in the morning shift. Nobody knew.'],
    ['7:30 am', 'Supervisors call contractors and move people between frames. Two ring frames stop.'],
    ['Afternoon', '30 workers queue at the HR office asking about festival advance deductions on their payslips.'],
    ['Friday', 'Three experienced doffers resign. HR finds out at the full-and-final settlement.'],
  ] },
  after: { h3: 'After', rows: [
    ['Thursday before', 'AI flags 38 workers likely to extend their leave, based on past festivals and travel patterns.'],
    ['Saturday', 'Selvi books contract cover for two lines, and the skill matrix suggests who can run frame 7.'],
    ['Monday', 'Payslip questions go to WhatsApp and are answered in Tamil and Hindi. The HR office queue is gone.'],
    ['Two weeks earlier', 'The three doffers had shown up on the attrition watchlist. HR talked to them; two stayed.'],
  ] },
}

export const COMPARE = {
  eyebrow: 'Side by side',
  h2: 'Manual HR vs HR AI in a factory',
  head: ['Task', 'Done manually', 'With HR AI'],
  rows: [
    ['Knowing who will be absent', 'Found out at the gate on the day', 'Forecast days ahead, by line and shift'],
    ['Spotting who may leave', 'Learned at the resignation', 'Early-warning watchlist for HR to act on'],
    ['Hiring shop-floor workers', 'Calls, walk-ins and paper forms', 'WhatsApp applications, auto-screening, a ready shortlist'],
    ['Answering HR questions', 'Queues at the HR office', 'Instant WhatsApp answers in local languages'],
    ['Covering an absent operator', 'Supervisor’s memory', 'Skill matrix suggests the best replacement'],
    ['Who decides about people', 'Your HR team', 'Still your HR team'],
  ],
}

export const BENEFITS = {
  eyebrow: 'What moves in your P&L',
  h2: 'Benefits of AI in HR for manufacturers',
  items: [
    ['↓', 'Unplanned absenteeism', 'Fewer surprise gaps, because cover is planned before the shift.'],
    ['↓', 'Attrition of trained workers', 'Keep the operators you spent months training.'],
    ['↓', 'Time to hire', 'From scattered calls to a ready shortlist, so open positions fill faster.'],
    ['↑', 'Line output', 'Fewer stopped machines when someone doesn’t turn up.'],
  ],
  quote: { text: 'India’s blue-collar workforce stands at the crossroads of technological evolution and policy reform.', by: 'Deloitte India,', title: 'Blue Collar Workforce Trends 2025 press release', year: '', after: 'The factories that use data to plan their workforce will be the ones that keep their best people.' },
}

export const WHO = {
  eyebrow: 'Who it’s for',
  h2: 'HR AI for manufacturers in Coimbatore, Tirupur and across India',
  p: 'Coimbatore has around 1,000 spinning mills, and Tiruppur district has 2.1 lakh registered migrant workers — the most in Tamil Nadu. Workforces this large and mobile are exactly where HR AI earns its keep.',
  items: [
    ['Spinning mills', 'Three-shift rosters, hostel workers and festival absenteeism.', ['AI for textile spinning →', '/industries/textile-spinning/']],
    ['Garment & knitwear units', 'Seasonal hiring peaks, piece-rate tailors and contractor teams.', ['AI for garment manufacturing →', '/industries/garment-manufacturing/']],
    ['Foundries & engineering plants', 'Skilled operators who are hard to replace and easy to lose to a bigger firm.'],
    ['Auto component suppliers', 'Shop-floor attrition hits smaller suppliers hardest.', ['How OEMs drive AI in tier suppliers →', '/blog/ai-in-manufacturing-oems-drive-ai-adoption-tier-suppliers/']],
    ['D2C & FMCG manufacturing', 'Packing and dispatch teams that swell and shrink with demand.', ['AI for D2C & FMCG →', '/industries/d2c-fmcg-manufacturing/']],
    ['Jewellery & medical device makers', 'Small teams of highly skilled craftspeople and technicians.', ['AI for jewellery manufacturing →', '/industries/jewellery-manufacturing/']],
  ],
}

export const FIT = {
  h2: 'Is HR AI right for your factory?',
  good: { h3: 'A good fit if you…', items: ['employ 200 or more shop-floor workers, permanent or contract', 'lose production to absenteeism around festivals or paydays', 'replace trained operators every few months', 'have an HR team buried in registers and repeated questions'] },
  notYet: { h3: 'Not the first step if you…', items: ['have a small, stable team with very low turnover', 'don’t yet record attendance digitally (we’d fix that first)', 'want an AI that hires or dismisses people on its own — we don’t build that'], note: 'The free audit will tell you honestly which AI use case should come first.' },
}

export const VISIT = {
  eyebrow: 'Coimbatore & Tirupur manufacturers',
  h2: 'Running a mill or garment unit nearby? We’ll sit with your HR team.',
  p: 'Our team is in Saravanampatti. We spend the audit with your HR executive and supervisors — on your floor, with your registers.',
  buttons: [['Book a plant visit →', 'audit'], [`Call ${PHONE_DISPLAY}`, PHONE_TEL]],
}

export const WHY = {
  eyebrow: 'Responsible HR AI',
  h2: 'How we use AI in HR responsibly — and why manufacturers trust StratAI',
  items: [
    ['AI recommends, people decide', ['No worker is hired, warned or dismissed by an algorithm. Predictions start a conversation — they never end one.']],
    ['Worker data handled with care', ['Systems are designed with India’s Digital Personal Data Protection Act, 2023 in mind.']],
    ['Fair by design', ['We check that alerts don’t unfairly single out groups of workers by gender, language or home state.']],
    ['We stay until it shows in your P&L', ['We stay on retainer until results appear — typically within 6 months — not a pilot and a hand-over. See ', ['how culture shapes AI adoption', '/blog/ai-consulting-services-culture-manufacturing/'], '.']],
  ],
  card: {
    quote: 'Indeed our work is affected but for me my workers are more important.',
    by: ['Chandra Kumar K.L., owner of a small textile unit in Tiruppur, to IANS (2022)'],
    after: 'That is the spirit we build HR AI in: technology that helps owners look after their people, not replace the relationship.',
    // The mockup's "Team photo with a factory HR team" slot. Since 2026-12-24 it shows the image the owner supplied (public/team/hr-team-factory.webp, cropped to 3:2 from
    // the owner's 1448x1086 file): five people at a table in front of a mill floor. It looks like a generated picture, not a photograph of StratAI's own team, so the alt text
    // describes the scene without naming anyone and a small "Illustrative image" note sits under it. If it is a real photo of real people who agreed to appear, set a true alt
    // (for example 'The StratAI team with a factory HR team') and remove `note`.
    photo: { src: '/team/hr-team-factory.webp', alt: 'An HR team and supervisors discussing shift cover at a table, with a textile mill floor behind them', width: 1200, height: 800, note: 'Illustrative image.' },
    team: [['Palaniappan SN', '/team/palani-avatar.webp'], ['Harish Kumaar Anandaraj', '/team/harish-avatar.webp'], ['Arvin M', '/team/arvin-avatar.webp']],
    teamLink: ['meet the team', '/about-us/#team'],
  },
}

export const PROOF = {
  eyebrow: 'Proof',
  h2: 'HR AI is our newest service. Our results in Coimbatore and Tirupur factories are not.',
  p: 'We don’t have a published HR AI case study yet — and we won’t invent one. Here is what the same team has already delivered for manufacturers in the region.',
  items: [
    ['3:45 → 1:45', 'minutes of QC time per garment at a Tirupur buying house', ['Read the case study →', '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/']],
    ['1.5 hrs → 0', 'daily QC data entry at the same Tirupur buying house', ['See Quality AI →', '/solutions/quality-ai/']],
    ['50%', 'less time per quote at Symphony Furnishings, Coimbatore', ['Read the case study →', '/blog/symphony-furnishings-ai-transformation-case-study/']],
    ['4 months', 'to take procurement AI live for a manufacturer', ['See Procurement AI →', '/solutions/procurement-ai/']],
  ],
  more: null,
  measure: { h3: 'How we will measure your HR AI results', p: 'In the deep dive we record your starting point, then track the same numbers every month:', items: ['Unplanned absenteeism rate by line and shift', 'Monthly attrition of trained workers', 'Days to fill an open shop-floor position', 'HR hours spent on repeated queries and records'] },
  pilot: { h3: 'Become an early pilot partner', p: 'We are working with a small number of manufacturers to roll out HR AI on real workforce data. Your results could be the first case study on this page.', link: 'Apply through the free AI audit →' },
}

export const TURN = {
  eyebrow: 'Your turn',
  h2: 'Your workforce. Your numbers. Measured from day one.',
  p: 'Book the free audit and we’ll baseline your absenteeism, attrition and time to hire, so you know exactly what AI changes.',
  buttons: [['Book my free AI audit →', 'audit'], ['WhatsApp us', WA_GENERAL]],
}

export const PROCESS = {
  eyebrow: 'How we work',
  h2: 'How an HR AI project with StratAI works',
  steps: [
    ['Step 1 · Free · Half a day', 'Free AI audit', 'We look at your attendance, hiring and HR processes, and rank 3–5 AI use cases by P&L impact. No fee, no commitment.'],
    ['Step 2 · 1 month', 'Deep dive on your workforce data', 'We test the AI on your past attendance and attrition, and measure how well it would have predicted what actually happened.'],
    ['Step 3 · Ongoing', 'Build & retainer', 'We build, connect it to your attendance and payroll systems, train your HR team and supervisors, and stay until results show in the P&L.'],
  ],
  link: ['See our full engagement model →', '/engagement-model/'],
}

export const TRY = {
  eyebrow: 'Start with your data',
  h2: 'Tell us your biggest workforce headache. We’ll show you what AI can do about it.',
  p: 'Book your free AI audit. Bring a few months of attendance or attrition data, and we’ll show you the patterns AI finds in it.',
  visit: 'Saravanampatti, Coimbatore, Tamil Nadu',
  nda: 'Worker data is confidential. We sign your NDA before you share any attendance, payroll or hiring data.',
  form: { label: 'Your biggest HR headache', label2: 'Number of shop-floor workers', button: 'Book my free AI audit' },
  whatsapp: ['Or message us on WhatsApp', WA_HR],
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'HR AI for manufacturing: common questions',
  items: [
    { q: 'Can AI really predict absenteeism and attrition among factory workers?', a: ['It can spot patterns people miss — festivals, harvest seasons, paydays, shift changes, supervisor changes. Predictions are never perfect, which is why we test them on your past data during the deep dive before you rely on them.'] },
    { q: 'Does it work for contract and migrant workers who don’t use apps?', a: ['Yes. Workers use WhatsApp, which most already have, and can send voice notes instead of typing. Nothing new to download.'] },
    { q: 'Which languages does the WhatsApp HR helpdesk support?', a: ['Typically Tamil, Hindi and English, with other languages your workers speak added as needed.'] },
    { q: 'Does it work with our biometric attendance and payroll software?', a: ['In most cases, yes — through an export, a connection to the system, or even a daily Excel file to start. We confirm the exact setup in the audit.'] },
    { q: 'Will AI replace our HR team?', a: ['No. It takes away the registers, repeated questions and spreadsheet work, so your HR team has time to talk to workers and supervisors. Every decision about people stays with them.'] },
    { q: 'Is our workers’ personal data safe?', a: ['We treat worker data as confidential. We sign your NDA before you share any attendance, payroll or hiring data, and we design our systems with India’s Digital Personal Data Protection Act, 2023 in mind. Your data and results never appear in our marketing without your written approval, and sensitive data can stay in your own environment. Before any build starts, we agree with you in the audit what data we need, who can see it and how your workers are informed.'] },
    { q: 'How much does HR AI cost in India?', a: ['The audit is free. The cost of a build depends on workforce size and the systems we connect. Read our guide to ', ['AI consulting cost for manufacturing in India', '/blog/ai-consulting-cost-for-manufacturing-india/'], '.'] },
    { q: 'Do you have a case study for HR AI?', a: ['Not yet — it is our newest service. We share results from our other systems in Coimbatore and Tirupur factories, and the deep dive tests the AI on your own workforce data before you commit.'] },
    { q: 'How long before we see results?', a: ['Most clients see measurable results in their P&L within 6 months of the build starting. The free audit takes half a day.'] },
  ],
}

export const GLOSSARY = {
  h2: 'Factory HR terms, explained',
  terms: [
    ['Attrition rate', 'The share of workers who leave in a month or year, out of your average headcount.'],
    ['Absenteeism rate', 'Scheduled working days lost to unplanned absence, as a share of all scheduled days.'],
    ['Contract labour', 'Workers employed through a contractor or staffing agency rather than directly by the factory.'],
    ['PF and ESI', 'Provident Fund (retirement savings) and Employees’ State Insurance (health cover) — statutory benefits for eligible workers.'],
    ['Skill matrix', 'A record of which worker can operate which machine or process, and how well.'],
    ['DPDP Act 2023', 'India’s Digital Personal Data Protection Act, which sets rules for collecting and using people’s personal data.'],
  ],
}

export const GUIDES = {
  h2: 'Guides on people, culture and AI in factories',
  links: [
    ['Choosing the right AI champion in your factory', '/blog/ai-transformation-manufacturing-champion-selection/'],
    ['How culture shapes AI adoption in manufacturing', '/blog/ai-consulting-services-culture-manufacturing/'],
    ['AI and the nine wastes of lean manufacturing', '/blog/ai-lean-manufacturing-nine-wastes/'],
    ['Manufacturing data capture for AI transformation', '/blog/manufacturing-data-capture-ai-transformation/'],
    ['How to measure AI success in manufacturing', '/blog/how-to-measure-ai-success-manufacturing/'],
  ],
}

export const RELATED = {
  h2: 'Related AI services and solutions',
  links: [['Throughput AI →', '/solutions/throughput-ai/'], ['Quality AI →', '/solutions/quality-ai/'], ['AI Strategy Consulting →', '/services/ai-strategy-consulting/'], ['Zoho CRM AI →', '/services/zoho-crm-ai/']],
}

export const FINAL = {
  h2: 'Your competitor is building AI advantage right now.',
  p: 'Find out in half a day where AI can take the pressure off your HR team first.',
  button: 'Book my free AI audit →',
}

export const SOURCES = {
  h: 'Sources',
  // the same sources as the text below, one by one, for the page's `citation` in schema.js
  list: [
    'Deloitte India, Blue Collar Workforce Trends 2025 and press release (May 2025)',
    'BetterPlace & TeamLease data via Horizon Industrial Parks (PR Newswire, Aug 2024)',
    'The News Minute, Tamil Nadu textile hubs and migrant workers',
    'ThePrint, Tiruppur migrant workers (Nov 2026) and Tamil Nadu’s missing migrant workers (Apr 2026)',
    'DT Next, Labour crunch hits MSMEs as migrants extend leave',
    'Eagle Hill Consulting HR survey, via HR Dive',
    'Taggd, blue-collar hiring in automotive',
    'IANS via Lokmat, Tiruppur and Coimbatore industries (Oct 2022)',
  ],
  text: 'Deloitte India, Blue Collar Workforce Trends 2025 and press release (May 2025) · BetterPlace & TeamLease data via Horizon Industrial Parks (PR Newswire, Aug 2024) · The News Minute, Tamil Nadu textile hubs and migrant workers · ThePrint, Tiruppur migrant workers (Nov 2026) and Tamil Nadu’s missing migrant workers (Apr 2026) · DT Next, “Labour crunch hits MSMEs as migrants extend leave” · Eagle Hill Consulting HR survey, via HR Dive · Taggd, blue-collar hiring in automotive · IANS via Lokmat, Tiruppur and Coimbatore industries (Oct 2022). Last updated: 22 December 2026.',
}

export const PAGE_URL = `${BASE}${PATH}`
