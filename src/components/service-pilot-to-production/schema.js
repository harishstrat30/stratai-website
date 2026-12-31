import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { PATH, PAGE_URL, NAME, META, HERO, FAQ, SOURCES } from './content'

// Structured data for the AI pilot to production page: WebPage (author StratAI, reviewedBy Palaniappan SN, dateModified, the quoted sources as citations),
// Service, BreadcrumbList and FAQPage, as on the HR AI and AI production planning pages.
const BASE = 'https://stratai.io'
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : Array.isArray(p) ? p[0] : p.b || '')).join('')

export function pilotToProductionSchema() {
  const url = PAGE_URL
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: META.title,
      description: META.description,
      inLanguage: 'en-IN',
      dateModified: META.updatedISO,
      isPartOf: { '@id': `${BASE}/#website` },
      mainEntity: { '@id': `${url}#service` },
      author: { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'StratAI' },
      citation: SOURCES.map(name => ({ '@type': 'CreativeWork', name })),
      reviewedBy: { '@type': 'Person', name: HERO.reviewer, jobTitle: 'Co-Founder', url: `${BASE}/about-us/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: META.serviceName,
      description: META.description,
      url,
      serviceType: META.serviceType,
      provider: { '@id': `${BASE}/#organization` },
      audience: { '@type': 'Audience', audienceType: META.audience },
      areaServed: { '@type': 'Country', name: 'India', identifier: 'IN' },
      offers: { '@type': 'Offer', name: 'Free AI audit', description: 'A free half-day AI audit at your plant: a straight answer on your AI pilot (fix, restart or stop) and 3 to 5 AI use cases ranked by P&L impact.', price: '0', priceCurrency: 'INR', url: `${BASE}/free-ai-audit/` },
    },
    breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services/' }, { name: NAME, url: PATH }]),
    faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
  ]
}
