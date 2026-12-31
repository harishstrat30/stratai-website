import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import AboutPage from '@/components/about/AboutPage'
import { META, TEAM, FAQ } from '@/components/about/content'

// About page, rebuilt from "About — stratai.io about-us.pdf" (1 Dec 2026), including its SEO spec: the 55-character title and 141-character
// description (the same text goes to og: and twitter: through withSocial), canonical https://stratai.io/about-us/ (the URL stays), no meta
// keywords, no "AI company in Coimbatore" targeting (the home page owns that query), and JSON-LD: AboutPage, Organization (the same
// @id as the site-wide one, with legalName, address, geo, founder, member, memberOf, knowsAbout, sameAs and disambiguatingDescription),
// Person x3 (jobTitle, alumniOf, sameAs LinkedIn, image), FAQPage and BreadcrumbList.
// Not stated in the structured data because the PDF marks them [CONFIRM]: foundingDate, the Zoho Partner membership, Arvin's full
// name beyond his initial ("Arvin M"). (Palani's name is "Palaniappan SN", set in components/about/content.js on 2026-12-17.) Arvin is listed as a `member` (not
// `founder`) until the PDF's founders question is answered; the live site names Palaniappan and Harish as co-founders.
export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; the spec says to remove them here
  openGraph: {
    title: META.title,
    description: META.description,
    images: [DEFAULT_OG_IMAGE],
  },
}, '/about-us/')

const BASE = 'https://stratai.io'
const URL = `${BASE}/about-us/`
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : p[0])).join('')

const ALUMNI = {
  palani: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Management Bangalore' },
  harish: { '@type': 'CollegeOrUniversity', name: 'University of South Wales' },
  arvin: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Management Tiruchirappalli' },
}
const JOB = { palani: 'Co-Founder, Strategy & Growth', harish: 'Co-Founder, AI Tech Strategist', arvin: 'People operations' }

function personNode(m) {
  return {
    '@type': 'Person',
    '@id': `${URL}#${m.key}`,
    name: m.name,
    jobTitle: JOB[m.key],
    description: m.bio,
    image: `${BASE}${m.photo}`,
    url: URL,
    alumniOf: ALUMNI[m.key],
    sameAs: [m.linkedin],
    worksFor: { '@id': `${BASE}/#organization` },
  }
}

function aboutNode() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${URL}#page`,
    url: URL,
    name: META.title,
    description: META.description,
    inLanguage: 'en-IN',
    dateModified: META.updatedISO,
    isPartOf: { '@id': `${BASE}/#website` },
    mainEntity: { '@id': `${BASE}/#organization` },
  }
}

function orgNode(people) {
  const by = Object.fromEntries(people.map(p => [p['@id'].split('#')[1], p]))
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE}/#organization`,
    name: 'StratAI',
    legalName: 'Stratworks Consulting LLP',
    url: BASE,
    description: 'StratAI is an AI consulting and implementation company run by Stratworks Consulting LLP in Coimbatore. We design, build and implement AI Advantage Systems for mid-market manufacturers.',
    disambiguatingDescription: 'StratAI (stratai.io) is run by Stratworks Consulting LLP, Coimbatore, and is not affiliated with Strats360 Technolabs, StratApps Solutions, Strategi Automation Solutions or other similarly named companies.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Suite #P3A-025, Viya Workspace Phase 3, No. 4-5/2, Shri Maharishi Tech Park, Om Namasivaya Nagar, Thudiyalur Road, Saravanampatti',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      postalCode: '641035',
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 11.0786422, longitude: 76.9995455 },
    telephone: '+91 89253 13148',
    email: 'hello@stratai.io',
    founder: [{ '@id': by.palani['@id'] }, { '@id': by.harish['@id'] }],
    member: [{ '@id': by.arvin['@id'] }],
    memberOf: { '@type': 'Organization', name: 'Anthropic Claude Partner Network' },
    knowsAbout: ['AI implementation for manufacturing', 'AI change management', 'AI Advantage Systems', 'AI strategy consulting', 'Zoho CRM implementation', 'Autonomous agent systems'],
    sameAs: ['https://www.linkedin.com/company/stratai'],
  }
}

export default function Page() {
  const people = TEAM.members.map(personNode)
  return (
    <>
      <JsonLd data={[
        aboutNode(),
        orgNode(people),
        ...people.map(p => ({ '@context': 'https://schema.org', ...p })),
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'About us', url: '/about-us/' }]),
        faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
      ]} />
      <AboutPage />
    </>
  )
}
