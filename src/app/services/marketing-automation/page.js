import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { supabase } from '@/lib/supabase'
import MarketingPage from '@/components/service-marketing/MarketingPage'
import { META, HERO, FAQ, GUIDES } from '@/components/service-marketing/content'

// This folder is a fixed page that takes the place of the generic /services/[slug] page for this one address.
// Built from "Service — stratai.io services marketing-automation.pdf" (1 Dec 2026), including its SEO spec: the title without a
// doubled brand name, the description, canonical https://stratai.io/services/marketing-automation/ (the URL stays), no meta keywords
// (the old page copied the manufacturing pages' keywords), and JSON-LD (Service with serviceType "Marketing automation", provider = the
// organisation, areaServed India; WebPage with reviewedBy and dateModified; BreadcrumbList; FAQPage).
// Links to this page from /solutions/revenue-ai/ and /industries/d2c-fmcg-manufacturing/ come from src/lib/solutionsData.js and industriesData.js.
export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; the spec says to remove them here
  openGraph: {
    title: META.title,
    description: META.description,
    images: [DEFAULT_OG_IMAGE],
  },
}, '/services/marketing-automation/')

const BASE = 'https://stratai.io'
const URL = `${BASE}/services/marketing-automation/`
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : p[0])).join('')

function serviceNode() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'AI marketing automation',
    alternateName: 'Marketing automation services',
    description: META.description,
    url: URL,
    serviceType: 'Marketing automation',
    provider: { '@id': `${BASE}/#organization` },
    areaServed: { '@type': 'Country', name: 'India', identifier: 'IN' },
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
    reviewedBy: { '@type': 'Person', name: HERO.reviewer, jobTitle: HERO.reviewerRole, url: `${BASE}/about-us/` },
  }
}

// A post's own cover (set in the CMS) when it has one, else the bundled /public/blog-covers file: same rule as the Knowledge Hub.
async function getCovers() {
  const slugs = GUIDES.items.map(g => g.slug)
  const { data } = await supabase.from('v_published_posts').select('slug,featured_image_public_url').in('slug', slugs)
  return Object.fromEntries((data ?? []).filter(p => p.featured_image_public_url).map(p => [p.slug, p.featured_image_public_url]))
}

export default async function MarketingAutomationPage() {
  const covers = await getCovers().catch(() => ({}))
  return (
    <>
      <JsonLd data={[
        serviceNode(),
        pageNode(),
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services/' }, { name: 'Marketing automation', url: '/services/marketing-automation/' }]),
        faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
      ]} />
      <MarketingPage covers={covers} />
    </>
  )
}
