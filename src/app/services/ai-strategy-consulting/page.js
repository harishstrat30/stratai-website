import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { supabase, getTeam } from '@/lib/supabase'
import StrategyPage from '@/components/service-ai-strategy/StrategyPage'
import { META, HERO, FAQ, GUIDES } from '@/components/service-ai-strategy/content'

// This folder is a fixed page that takes the place of the generic /services/[slug] page for this one address.
// Built from "Service — stratai.io services ai-strategy-consulting.pdf" (1 Dec 2026), including its SEO spec: the title without a
// doubled brand name, the description, canonical https://stratai.io/services/ai-strategy-consulting/, no meta keywords, and JSON-LD
// (Service with serviceType "AI strategy consulting", provider = the organisation, areaServed India; BreadcrumbList; FAQPage;
// reviewedBy; dateModified). The URL stays /services/ai-strategy-consulting/; /services/ai-transformation-strategy already 301s here.
export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; this page does not use them
  openGraph: {
    title: META.title,
    description: META.description,
    images: [DEFAULT_OG_IMAGE],
  },
}, '/services/ai-strategy-consulting/')

const BASE = 'https://stratai.io'
const URL = `${BASE}/services/ai-strategy-consulting/`
const plain = pieces => pieces.map(p => (typeof p === 'string' ? p : p[0])).join('')

function serviceNode() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'AI strategy consulting',
    alternateName: 'AI transformation strategy',
    description: META.description,
    url: URL,
    serviceType: 'AI strategy consulting',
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
    reviewedBy: { '@type': 'Person', name: HERO.reviewer, jobTitle: 'Strategy & Growth', url: `${BASE}/about-us/` },
  }
}

// A post's own cover (set in the CMS) when it has one, else the bundled /public/blog-covers file: same rule as the Knowledge Hub.
async function getCovers() {
  const slugs = GUIDES.items.map(g => g.slug)
  const { data } = await supabase.from('v_published_posts').select('slug,featured_image_public_url').in('slug', slugs)
  return Object.fromEntries((data ?? []).filter(p => p.featured_image_public_url).map(p => [p.slug, p.featured_image_public_url]))
}

export default async function AiStrategyConsultingPage() {
  const [team, covers] = await Promise.all([
    getTeam().catch(() => []),
    getCovers().catch(() => ({})),
  ])
  return (
    <>
      <JsonLd data={[
        serviceNode(),
        pageNode(),
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services/' }, { name: 'AI strategy consulting', url: '/services/ai-strategy-consulting/' }]),
        faqSchema(FAQ.items.map(f => ({ question: f.q, answer: plain(f.a) }))),
      ]} />
      <StrategyPage team={team} covers={covers} />
    </>
  )
}
