import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { supabase, getTeam } from '@/lib/supabase'
import ServicesHub from '@/components/services-hub/ServicesHub'
import { META, HERO, SERVICES, FAQ, GUIDES } from '@/components/services-hub/content'

// Built from "Services hub — stratai.io services.pdf" (1 Dec 2026), including its SEO spec: title, description, canonical
// https://stratai.io/services/ (with the closing slash), no meta keywords, and JSON-LD (CollectionPage with an ItemList of the six
// Service items, provider = the organisation, areaServed = India, BreadcrumbList, FAQPage, reviewedBy, dateModified).
// The two old service addresses already 301 to /services/ai-strategy-consulting/ and /services/zoho-crm-ai/ (src/lib/urlRules.js).
export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the spec removes the meta keywords the site layout sets for every page
  openGraph: {
    title: META.title,
    description: META.description,
    images: [DEFAULT_OG_IMAGE],
  },
}, '/services/')

const BASE = 'https://stratai.io'
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : p[0])).join('')

function pageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}/services/#page`,
    url: `${BASE}/services/`,
    name: 'AI consulting and implementation services for manufacturers in India',
    description: META.description,
    inLanguage: 'en-IN',
    dateModified: META.updatedISO,
    isPartOf: { '@id': `${BASE}/#website` },
    reviewedBy: { '@type': 'Person', name: HERO.reviewer, jobTitle: HERO.reviewerRole, url: `${BASE}/about-us/` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: SERVICES.items.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${BASE}/services/${s.slug}/#service`,
          name: s.name,
          description: s.lead,
          url: `${BASE}/services/${s.slug}/`,
          serviceType: 'AI consulting and implementation',
          provider: { '@id': `${BASE}/#organization` },
          areaServed: { '@type': 'Country', name: 'India', identifier: 'IN' },
        },
      })),
    },
  }
}

// A post's own cover (set in the CMS) when it has one, else the bundled /public/blog-covers file: same rule as the Knowledge Hub.
async function getCovers() {
  const slugs = GUIDES.items.map(g => g.slug)
  const { data } = await supabase.from('v_published_posts').select('slug,featured_image_public_url').in('slug', slugs)
  return Object.fromEntries((data ?? []).filter(p => p.featured_image_public_url).map(p => [p.slug, p.featured_image_public_url]))
}

export default async function ServicesPage() {
  const [team, covers] = await Promise.all([
    getTeam().catch(() => []),
    getCovers().catch(() => ({})),
  ])
  return (
    <>
      <JsonLd data={[
        pageSchema(),
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services/' }]),
        faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
      ]} />
      <ServicesHub team={team} covers={covers} />
    </>
  )
}
