import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { PATH, PAGE_URL, NAME, META, HERO, HOW, FAQ, GLOSSARY, SOURCES, VIDEO } from './content'

// Structured data for the HR AI page, in the same set the Engineering Drawing AI page got from its SEO spec (the HR mockup came with no SEO spec of its own):
// WebPage (author StratAI, reviewedBy Palaniappan SN, dateModified, citation = the Sources list), Service (serviceType, provider, areaServed India, offers: the free AI audit),
// FAQPage (every question and answer as on the page), BreadcrumbList (Home > Services > page), HowTo (the 5 steps) and the glossary as a DefinedTermSet.
// A VideoObject is added for the HR trailer: the YouTube address when VIDEO.url is set, otherwise the trailer file hosted on stratai.io (VIDEO.file in content.js).
const BASE = 'https://stratai.io'
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : Array.isArray(p) ? p[0] : p.b || '')).join('')

export function hrAiSchema() {
  const url = PAGE_URL
  const out = [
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
      citation: SOURCES.list.map(name => ({ '@type': 'CreativeWork', name })),
      reviewedBy: { '@type': 'Person', name: HERO.reviewer, jobTitle: HERO.reviewerRole, url: `${BASE}/about-us/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: META.serviceName || NAME,
      description: META.description,
      url,
      serviceType: META.serviceType,
      provider: { '@id': `${BASE}/#organization` },
      audience: { '@type': 'Audience', audienceType: META.audience },
      areaServed: { '@type': 'Country', name: 'India', identifier: 'IN' },
      offers: { '@type': 'Offer', name: 'Free AI audit', description: 'A free half-day AI audit: 3 to 5 AI use cases ranked by P&L impact.', price: '0', priceCurrency: 'INR', url: `${BASE}/free-ai-audit/` },
    },
    breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services/' }, { name: NAME, url: PATH }]),
    faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: HOW.h2,
      url: `${url}#hr-how`,
      step: HOW.steps.map(([name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      '@id': `${url}#glossary`,
      name: GLOSSARY.h2,
      url: `${url}#hr-terms`,
      hasDefinedTerm: GLOSSARY.terms.map(([name, description]) => ({ '@type': 'DefinedTerm', name, description, inDefinedTermSet: { '@id': `${url}#glossary` } })),
    },
  ]
  const id = (VIDEO.url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/) || [])[1]
  if (id) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: VIDEO.title,
      description: VIDEO.description || VIDEO.caption,
      thumbnailUrl: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
      uploadDate: VIDEO.uploadDate || `${META.updatedISO}T12:00:00+05:30`,   // replace with the real YouTube upload date when the video is published
      duration: 'PT21S',
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
      contentUrl: VIDEO.url,
    })
  } else if (VIDEO.file) {
    // the trailer file hosted on stratai.io itself
    out.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: VIDEO.title,
      description: VIDEO.description || VIDEO.caption,
      thumbnailUrl: `${BASE}${VIDEO.poster}`,
      uploadDate: VIDEO.uploadDate,
      duration: 'PT21S',
      contentUrl: `${BASE}${VIDEO.file}`,
      width: VIDEO.width,
      height: VIDEO.height,
      inLanguage: 'en',
      publisher: { '@id': `${BASE}/#organization` },
    })
  }
  return out
}
