import { breadcrumbSchema, faqSchema } from '@/lib/schema'

// Structured data for /industries/, from the PDF's SEO spec: CollectionPage + ItemList (the five industry pages, in order) + BreadcrumbList +
// FAQPage + DefinedTermSet (the five AI Advantage Systems), the organisation by reference (#organization, defined once in the site layout),
// reviewedBy and dateModified.
const BASE = 'https://stratai.io'
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : Array.isArray(p) ? p[0] : p.b || '')).join('')

export function hubSchema(c) {
  const url = `${BASE}${c.PATH}`
  const sectors = [...c.SECTORS.chainCards, ...c.SECTORS.ownCards].sort((a, b) => a.n.localeCompare(b.n))
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#page`,
      url,
      name: c.META.title,
      description: c.META.description,
      inLanguage: 'en-IN',
      dateModified: c.META.updatedISO,
      isPartOf: { '@id': `${BASE}/#website` },
      publisher: { '@id': `${BASE}/#organization` },
      mainEntity: { '@id': `${url}#industries` },
      reviewedBy: { '@type': 'Person', name: c.HERO.reviewer, jobTitle: c.HERO.reviewerRole, url: `${BASE}/about-us/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${url}#industries`,
      name: 'Manufacturing industries StratAI builds AI for',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: sectors.length,
      itemListElement: sectors.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.h3, url: `${BASE}/industries/${s.slug}/` })),
    },
    breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Industries', url: c.PATH }]),
    faqSchema(c.FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
    {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      '@id': `${url}#systems`,
      name: 'AI Advantage Systems',
      url: `${url}#systems-h`,
      hasDefinedTerm: c.SYSTEMS.items.map(([name, slug, description]) => ({ '@type': 'DefinedTerm', name, description, url: `${BASE}/solutions/${slug}/`, inDefinedTermSet: { '@id': `${url}#systems` } })),
    },
  ]
}
