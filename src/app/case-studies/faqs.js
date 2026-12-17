// FAQs for the five client case studies, shown under "Frequently asked questions" on each case study page
// (heading h2, each question h3, each answer one paragraph) and sent to search engines as FAQPage data.
//
// Written on 2026-12-15 from the case study's own text in ./structure.js (every figure below is on that page, with the same baseline,
// and a client projection is always called one). Rules for editing:
//   - Keep to what the page already says. A result that is not measured yet says so (jewellery, B-ARM, Lakshmi Krishna).
//   - An answer is a single paragraph of plain text: it is also used as the answer text in the FAQPage data.
//   - A slug listed here wins over the `faqs` field of the CMS row. A case study that is not listed falls back to its CMS FAQs, so a new
//     case study added in the CMS still shows its own questions.

// The Symphony write-up (a blog post) ends with its own "Frequently Asked Questions" block: an h2, then one h3 question and its answer
// for each item, followed by non-FAQ closing sections ("About StratAI", the contact line, the founder's quote). The case study page now
// shows its FAQ cards above the write-up (owner request 2026-12-17), so this takes that block out of the write-up on the case study page
// only; the blog page and the database are not changed. It removes the FAQ h2 and every question h3 (a heading ending in "?") with its
// answer, and stops at the first heading that is not a question or at the end of the article.
export function withoutFaqSection(html) {
  if (typeof html !== 'string') return html
  const start = html.search(/<h2\b[^>]*>\s*(?:Frequently Asked Questions|FAQs?)\s*<\/h2>/i)
  if (start < 0) return html
  const afterH2 = html.indexOf('</h2>', start) + 5
  const article = html.lastIndexOf('</article>')
  let end = article > start ? article : html.length
  const heading = /<(h[23])\b[^>]*>([\s\S]*?)<\/\1>/gi
  heading.lastIndex = afterH2
  let m
  while ((m = heading.exec(html))) {
    const isQuestion = m[1].toLowerCase() === 'h3' && /\?\s*$/.test(m[2].replace(/<[^>]+>/g, '').trim())
    if (!isQuestion) { end = m.index; break }
  }
  return html.slice(0, start) + html.slice(end)
}

export const CASE_FAQS = {
  // ───────────────────────────────────────────────────────────────────────── Symphony Furnishings
  'symphony-furnishings-ai-transformation-case-study': [
    {
      question: 'What problem did Symphony Furnishings have before the AI work?',
      answer: 'Every quote for Symphony Furnishings, a Coimbatore maker of custom curtains and blinds, had to pass through two people: the founder and one senior employee. The logic that turned fabric, pleat, repeat, height and stitching cost into a price lived in their heads. A single-room quote took 30 minutes and a multi-room project up to 1.5 hours, and nobody else across the two stores could quote on their own.',
    },
    {
      question: 'What did StratAI build for Symphony Furnishings?',
      answer: 'Five connected systems, each built on the one before: a quoting system in Zoho Creator that uses no AI, an AI fabric database that captures 12 to 15 attributes per fabric, an architect portal with natural language search, a content engine that turns fabric combinations into mood boards and blog posts, and a closed-loop quote system that links the portal to the quoting system. The quoting system and the fabric database are live, the architect portal is in testing and the closed-loop system is in development.',
    },
    {
      question: 'Was AI used from the start of the engagement?',
      answer: 'No. The first system, the quoting system, was built in Zoho Creator with no AI. StratAI spent three to four weeks in structured sessions with the founder, capturing every pricing variable and exception, and then built that logic into the system. AI came in with the fabric database in the second phase, once the business had structured digital records to build on.',
    },
    {
      question: 'What results did Symphony Furnishings measure?',
      answer: 'Quote time fell from 30 minutes to 1.5 hours down to 15 to 45 minutes, a 50% reduction. The stitching sheet for each confirmed order, which took 1 to 1.5 hours, is now generated in 2 seconds from the quote data. Quoting is no longer limited to two people: all 10 to 12 salespeople can do it, in all stores. Fabric cataloguing grew from 200 a month to 1,500 and then 5,000 a month, as the method moved from photographs to catalogue PDFs to Claude models.',
    },
    {
      question: 'How long did the Symphony Furnishings engagement take?',
      answer: 'It is a two-year, five-phase programme. At the time of writing it had run for about eighteen months, with about six months left to finish the closed-loop quote system. It began as a general strategy project for a 60-person company, and nothing after the first phase was planned up front: each use case revealed the next.',
    },
    {
      question: 'What changes when Symphony Furnishings opens a new store?',
      answer: 'A new store connects to the system and operates from day one, with no retraining on the pricing logic. The Chennai store was onboarded directly onto the system, and the Madurai store, which used to depend on Coimbatore for quotes, is now fully independent. A price change is one master update that reaches every store.',
    },
  ],

  // ───────────────────────────────────────────────────────────────────────── Sri Padmaraj Jewellers
  'jewellery-manufacturer-ai-catalogue-order-intelligence': [
    {
      question: 'What problem did Sri Padmaraj Jewellers have?',
      answer: 'Its 64,000-design catalogue was managed through PDF printouts and WhatsApp messages, so specifications were lost between a buyer’s inquiry and production. A confirmed order took 7 days to reach production: 2 to 3 days for sales to filter the ERP and send a PDF, 2 to 3 days for the buyer to review it, and 1 to 2 days to raise the order. Returns caused by specification mismatch cost ₹45,000 to ₹90,000 each in gold remelting loss.',
    },
    {
      question: 'What did StratAI build for the jewellery manufacturer?',
      answer: 'StratAI treated the problem as an information flow problem and fixed it at three layers. First, AI reads every design image and extracts structured data such as collection, enamel, stone setting, finish and the component weight read from the weight stamp, and the images are enhanced so buyers see finished gold, not wax prototypes. Second, buyers search the catalogue on mobile. Third, every order specification is captured at the point of selection and passed to the production software by API, so the floor receives a job order with every field populated.',
    },
    {
      question: 'How does the AI mobile search work?',
      answer: 'A buyer types, speaks or filters a requirement, for example “2-gram peacock ladies finger ring, 22 karat”. Matching designs appear with full specifications, enhanced imagery and accessory options, and the design target is under 2 seconds. This replaces the 2 to 3 days of manual ERP filtering and PDF generation that a buyer waited through before.',
    },
    {
      question: 'Are the results final?',
      answer: 'No. The engagement is in progress: solution design is complete and the build is underway. Results tracking begins at Month 4 against StratAI’s 6-month P&L horizon, and full P&L impact is expected from Month 6 onward. The page will be updated with live results at that stage, and the figures shown today are baselines, not results.',
    },
    {
      question: 'What improvement does the client expect?',
      answer: 'These are the client’s own projections, not measured results. It expects the sales cycle to fall from 7 days to under 1 day, order specifications to be 100% structured, and remelting loss from specification mismatch to fall to near zero. After full wholesaler onboarding it also projects 100 kg of additional gold orders, worth about ₹3 crore a year in extra gross margin (100 kg × ₹15,000/g × 2 to 3% margin).',
    },
  ],

  // ───────────────────────────────────────────────────────────────────────── Compass Tex (Tirupur buying house)
  'tirupur-buying-house-ai-shop-floor-pl-impact': [
    {
      question: 'What problem did Compass Tex have?',
      answer: 'Compass Tex, a German buying house in Tirupur, had two roles buried in manual work. QC executives spent 1.5 hours after every shift typing QC data into the system, and for each 500-piece order, 70 pieces were measured by hand at 3 minutes 45 seconds each, which is over 4 hours of measurement per order. Meanwhile 50 merchandisers across 3 countries spent about one-fifth of their week typing Tech Packs, POs and Packing Lists that were already digital.',
    },
    {
      question: 'What did StratAI build for Compass Tex?',
      answer: 'Three systems. Voice AI replaces manual measurement recording on the factory floor with hands-free input. Integrated data capture records QC data in real time during the process, not after the shift. A document intelligence layer converts Tech Packs, POs and Packing Lists into structured digital entries, so merchandisers review and approve instead of typing.',
    },
    {
      question: 'What results did Compass Tex measure?',
      answer: 'At Month 4, measurement time fell from 3 minutes 45 seconds to 1 minute 45 seconds per garment piece, which saves 2.3 hours on a 500-piece order. Post-shift data entry for each QC executive fell from 1.5 hours a day to zero. Document intelligence saves each of the 50 merchandisers about one-fifth of a day a week.',
    },
    {
      question: 'Why did the first results come at Month 4 and not Month 1?',
      answer: 'The first three months went on work nobody sees: interviews with QC executives, merchandisers, IT managers and the MD, process mapping, and rebuilding from feedback. StratAI built to 60%, showed users and rebuilt based on what it learned. That groundwork is why the systems went live in real workflows in Months 4 and 5, and why the first results showed at Month 4.',
    },
    {
      question: 'What does Compass Tex gain from the time saved?',
      answer: 'The same QC and merchandising team can take on more work without growing headcount. The outlook is 25% more capacity for the same team, which is not yet a measured result, and the team is building capacity for that extra load. The engagement continues on a retainer model and is expanding to more use cases.',
    },
    {
      question: 'Does this approach apply to other manufacturers?',
      answer: 'Yes. Any manufacturing business has a highest-friction point, and StratAI finds it through ground-level discovery with the people who do the work, builds around it and tracks it to the P&L. At Compass Tex that point was manual measurement and data entry on the shop floor.',
    },
  ],

  // ───────────────────────────────────────────────────────────────────────── B-ARM Technologies (consumer medical devices)
  'domain-first-principle-ai-transformation': [
    {
      question: 'What did B-ARM Technologies ask StratAI to build?',
      answer: 'B-ARM Technologies, a consumer medical devices company in India with in-house manufacturing and import operations, had just closed a funding round. The founder wanted the whole company to become AI-first, and the brief started with a procurement planning system that brings 7 to 8 marketplace data sources, including Amazon, Flipkart and Meesho, into one planning engine that sets stock targets.',
    },
    {
      question: 'What does the procurement AI do?',
      answer: 'It weighs ACOS, return rates, listing reviews, stock levels and competitor pricing from the marketplace sources, using B-ARM’s own business logic, to set stock targets. Decisions that took spreadsheet hours now take minutes, and the system is operational.',
    },
    {
      question: 'What did StratAI find that was not in the brief?',
      answer: 'A task-based management structure that suited the company’s survival phase but could not carry the scale the funding was raised for. Building AI on top of it would have added speed, not strength. StratAI recommended OKRs (Objectives and Key Results) as the management framework, as an honest observation and not a scope increase or an upsell, and the founder acted on it immediately.',
    },
    {
      question: 'What is the Domain-First Principle?',
      answer: 'It is StratAI’s approach of starting with deep domain understanding, which sees the organisation as a whole and not only the function StratAI was hired for. The 5-Layer Domain Test covers industry, business model, strategic context, process and human behaviour. At B-ARM, industry, business model, process and human behaviour were understood in depth, and strategic context was the key discovery: a survival-stage management structure pursuing scale-stage ambitions.',
    },
    {
      question: 'Did the scope change when StratAI raised the OKR recommendation?',
      answer: 'No. The recommendation was raised with no change request and no upsell. The retainer model made that possible, where a fixed-cost model would have made it a change request. The founder began restructuring the management framework within two weeks.',
    },
    {
      question: 'What is the status of the B-ARM engagement?',
      answer: 'At Month 4 there is no outcome metric to report yet. Procurement AI is operational, the OKR framework is being set across departments, and an AI-enabled task management system against those OKRs is in design. No financial figure is reported at this stage, and the impact so far is structural.',
    },
  ],

  // ───────────────────────────────────────────────────────────────────────── Lakshmi Krishna Naturals
  // (The CMS FAQs on this row describe a different project, an email-intelligence engagement, so they are not used: see `override` in structure.js.)
  'ai-ecommerce-customer-intelligence-automation': [
    {
      question: 'What problem did Lakshmi Krishna Naturals have?',
      answer: 'Lakshmi Krishna Naturals, a D2C personal care brand in India, sold across its website, marketplaces and WhatsApp but had no unified view of its customers. Customer data was fragmented, queries and buying intent were not tracked in a structured way, many customers dropped off between inquiry and purchase, and manual follow-ups led to delayed responses and lost sales. Historical customer conversations were not used for any insight.',
    },
    {
      question: 'What did StratAI build for Lakshmi Krishna Naturals?',
      answer: 'A full-stack AI system for customer intelligence and engagement, made of six connected components: centralised customer data, a conversation analysis agent, a WhatsApp chatbot, automated follow-ups, lead scoring and segmentation in the CRM, and a vector knowledge base. It moves the brand from fragmented communication to one central intelligence layer.',
    },
    {
      question: 'How does the WhatsApp chatbot work?',
      answer: 'It is a real-time conversational chatbot that qualifies leads, understands the customer’s problem, recommends products and guides the user through the purchase. It draws on what the system has learned from past conversations, such as purchase intent, common objections and frequently asked questions.',
    },
    {
      question: 'How does the system bring back customers who drop off?',
      answer: 'Personalised messages, triggered by user behaviour and intent signals, re-engage customers who dropped off. Every interaction is logged and synced with the CRM, where leads are scored and segmented automatically, so sales and marketing focus on high-intent prospects. A vector database lets the AI learn from past interactions and answer with context, getting smarter over time.',
    },
    {
      question: 'What results were reported?',
      answer: 'The reported outcomes are a faster response with near-instant engagement, an improved lead-to-conversion rate, a better understanding and segmentation of customers, less manual work for support and sales teams, and a scalable system that can handle high volumes of customer interactions. No before-and-after figures have been published for this project.',
    },
  ],
}
