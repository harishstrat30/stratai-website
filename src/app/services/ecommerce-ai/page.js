import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { supabase } from '@/lib/supabase'
import EcommercePage from '@/components/service-ecommerce/EcommercePage'
import { META, HERO, FAQ, GUIDES } from '@/components/service-ecommerce/content'

// This folder is a fixed page that takes the place of the generic /services/[slug] page for this one address.
// Built from "Service — stratai.io services ecommerce-ai.pdf" (1 Dec 2026), including its SEO spec: the title without a doubled
// brand name, the description, canonical https://stratai.io/services/ecommerce-ai/ (the URL stays), no meta keywords (the old page
// copied the manufacturing pages' keywords), and JSON-LD (Service with serviceType "E-commerce AI", provider = the organisation,
// areaServed India; WebPage with reviewedBy and dateModified; BreadcrumbList; FAQPage).
// Links to this page, anchor "e-commerce AI for Amazon and Flipkart", come from the marketing automation page, /solutions/revenue-ai/
// (src/lib/solutionsData.js) and /industries/d2c-fmcg-manufacturing/ (src/lib/industriesData.js).
export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; the spec says to remove them here
  openGraph: {
    title: META.title,
    description: META.description,
    images: [DEFAULT_OG_IMAGE],
  },
}, '/services/ecommerce-ai/')

const BASE = 'https://stratai.io'
const URL = `${BASE}/services/ecommerce-ai/`
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : p[0])).join('')

function serviceNode() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'E-commerce AI',
    alternateName: 'E-commerce AI services for Amazon, Flipkart and Shopify sellers',
    description: META.description,
    url: URL,
    serviceType: 'E-commerce AI',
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

export default async function EcommerceAiPage() {
  const covers = await getCovers().catch(() => ({}))
  return (
    <>
      <JsonLd data={[
        serviceNode(),
        pageNode(),
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services/' }, { name: 'E-commerce AI', url: '/services/ecommerce-ai/' }]),
        faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
      ]} />
      <EcommercePage covers={covers} />
    </>
  )
}
