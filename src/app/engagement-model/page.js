import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import EngagementPage from '@/components/engagement-model/EngagementPage'
import { META, HERO, FAQ } from '@/components/engagement-model/content'

// "How we work" page, rebuilt from "How we work — stratai.io engagement-model.pdf" (1 Dec 2026), including its SEO spec: the title and
// description aimed at "AI implementation roadmap consultant", canonical https://stratai.io/engagement-model/ (the URL stays), no meta
// keywords (the old page set them; their terms now sit in the copy), and JSON-LD (WebPage with reviewedBy and dateModified; Service with
// serviceType "AI implementation consulting" and an offer catalog of the three offers: audit, deep dive, retainer; BreadcrumbList;
// FAQPage). It replaces the old HowTo markup. The five stage anchors are used by the "How we work" menu (src/lib/nav.js).
export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; the spec says to delete them on this one
  openGraph: {
    title: META.title,
    description: META.description,
    images: [DEFAULT_OG_IMAGE],
  },
}, '/engagement-model/')

const BASE = 'https://stratai.io'
const URL = `${BASE}/engagement-model/`
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : p[0])).join('')

function serviceNode() {
  const offer = (name, description, free) => ({
    '@type': 'Offer',
    ...(free ? { price: '0', priceCurrency: 'INR' } : {}),
    itemOffered: { '@type': 'Service', name, description },
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'AI implementation roadmap consulting',
    description: META.description,
    url: URL,
    serviceType: 'AI implementation consulting',
    provider: { '@id': `${BASE}/#organization` },
    areaServed: { '@type': 'Country', name: 'India', identifier: 'IN' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'StratAI AI engagement model',
      itemListElement: [
        offer('Free AI audit', 'A free half-day audit with your leadership and operations teams. You get 3–5 AI use cases ranked by P&L impact.', true),
        offer('AI deep dive', 'A paid one-month deep dive into processes, data, systems and people, ending in a full AI implementation roadmap.', false),
        offer('AI build and retainer', 'Build, integrate and roll out the first AI system on a retainer, then measure P&L impact and plan the next system.', false),
      ],
    },
  }
}

function pageNode() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${URL}#page`,
    url: URL,
    name: META.title,
    description: META.description,
    inLanguage: 'en-IN',
    dateModified: META.updatedISO,
    isPartOf: { '@id': `${BASE}/#website` },
    mainEntity: { '@id': `${URL}#service` },
    reviewedBy: { '@type': 'Person', name: HERO.reviewer, jobTitle: 'Strategy & Growth', url: `${BASE}/about-us/` },
  }
}

export default function Page() {
  return (
    <>
      <JsonLd data={[
        pageNode(),
        serviceNode(),
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'How we work', url: '/engagement-model/' }]),
        faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
      ]} />
      <EngagementPage />
    </>
  )
}
