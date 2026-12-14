import { breadcrumbSchema, faqSchema } from '@/lib/schema'

// Structured data for the garment and jewellery industry pages, from the PDFs' SEO spec: WebPage + Service (serviceType, audience, areaServed IN),
// BreadcrumbList, FAQPage, DefinedTermSet (the glossary), reviewedBy and dateModified.
const BASE = 'https://stratai.io'
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : Array.isArray(p) ? p[0] : p.b || '')).join('')

export function industrySchema(d) {
  const url = `${BASE}${d.PATH}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: d.META.title,
      description: d.META.description,
      inLanguage: 'en-IN',
      dateModified: d.META.updatedISO,
      isPartOf: { '@id': `${BASE}/#website` },
      mainEntity: { '@id': `${url}#service` },
      reviewedBy: { '@type': 'Person', name: d.HERO.reviewer, jobTitle: d.HERO.reviewerRole, url: `${BASE}/about-us/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: d.META.serviceType,
      description: d.META.description,
      url,
      serviceType: d.META.serviceType,
      provider: { '@id': `${BASE}/#organization` },
      audience: { '@type': 'Audience', audienceType: d.META.audience },
      areaServed: { '@type': 'Country', name: 'India', identifier: 'IN' },
    },
    breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Industries', url: '/industries/' }, { name: d.NAME, url: d.PATH }]),
    faqSchema(d.FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
    {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      '@id': `${url}#glossary`,
      name: d.GLOSSARY.h2,
      url: `${url}#ip-glossary`,
      hasDefinedTerm: d.GLOSSARY.terms.map(([name, description]) => ({ '@type': 'DefinedTerm', name, description, inDefinedTermSet: { '@id': `${url}#glossary` } })),
    },
  ]
}
