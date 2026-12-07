import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { supabase, getTeam } from '@/lib/supabase'
import SolutionsHub from '@/components/solutions/SolutionsHub'
import { META, HERO, SYSTEMS, FAQ, GUIDES } from '@/components/solutions/content'

// Built from "Solutions hub — stratai.io solutions.pdf" (1 Dec 2026), including its SEO spec: title, description, canonical
// https://stratai.io/solutions/, and JSON-LD (CollectionPage with an ItemList of the five Service items, BreadcrumbList, FAQPage,
// reviewedBy Person, dateModified). The old /advantage-systems address 301-redirects here (src/lib/urlRules.js); each system
// section has the id the old #qas #tas #das #ras #pas links used.
export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: ['manufacturing ai solutions', 'ai advantage systems', 'ai defect detection', 'ai predictive maintenance', 'ai supply chain services', 'ai demand forecasting manufacturing'],
  openGraph: {
    title: META.title,
    description: META.description,
    images: [DEFAULT_OG_IMAGE],
  },
}, '/solutions/')

const BASE = 'https://stratai.io'
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : p[0])).join('')

function pageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${BASE}/solutions/#page`,
    url: `${BASE}/solutions/`,
    name: 'Manufacturing AI solutions: five AI Advantage Systems',
    description: META.description,
    inLanguage: 'en-IN',
    dateModified: META.updatedISO,
    isPartOf: { '@id': `${BASE}/#website` },
    reviewedBy: { '@type': 'Person', name: HERO.reviewer, jobTitle: HERO.reviewerRole, url: `${BASE}/about-us/` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: SYSTEMS.items.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${BASE}/solutions/${s.slug}/#service`,
          name: s.name,
          alternateName: s.system,
          description: s.lead,
          url: `${BASE}/solutions/${s.slug}/`,
          serviceType: 'Manufacturing AI solution',
          provider: { '@id': `${BASE}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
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

export default async function SolutionsPage() {
  const [team, covers] = await Promise.all([
    getTeam().catch(() => []),
    getCovers().catch(() => ({})),
  ])
  return (
    <>
      <JsonLd data={[
        pageSchema(),
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Solutions', url: '/solutions/' }]),
        faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
      ]} />
      <SolutionsHub team={team} covers={covers} />
    </>
  )
}
