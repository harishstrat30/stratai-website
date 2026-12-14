import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { supabase } from '@/lib/supabase'
import IndustryPage from '@/components/industry-page/IndustryPage'
import { industrySchema } from '@/components/industry-page/schema'
import * as d from '@/components/industry-page/meddev'

// This folder is a fixed page that takes the place of the generic /industries/[slug] page for this one address (the [slug] page leaves
// this slug out of generateStaticParams, so the production build does not prerender the old template over it).
// Built from "Industry — stratai.io industries medical-devices.pdf" (9 Dec 2026), including its SEO spec: the title, the description,
// canonical https://stratai.io/industries/medical-devices/ (the URL stays), no meta keywords, and JSON-LD (WebPage with reviewedBy
// Palaniappan SN and dateModified, Service, BreadcrumbList, FAQPage, DefinedTermSet for the glossary).
// Positioning guardrail from the spec: StratAI builds AI for the business of making and selling devices, not clinical or diagnostic AI;
// the page says so twice (the myths and the FAQ).
export const metadata = withSocial({
  title: { absolute: d.META.title },
  description: d.META.description,
  keywords: null, // the site layout sets keywords for every page; the spec says to remove them here
  openGraph: { title: d.META.title, description: d.META.description, images: [DEFAULT_OG_IMAGE] },
}, d.PATH)

// A post's own cover (set in the CMS) when it has one, else the bundled /public/blog-covers file: same rule as the Knowledge Hub.
async function getCovers() {
  const slugs = d.GUIDES.items.map(g => g.slug)
  const { data } = await supabase.from('v_published_posts').select('slug,featured_image_public_url').in('slug', slugs)
  return Object.fromEntries((data ?? []).filter(p => p.featured_image_public_url).map(p => [p.slug, p.featured_image_public_url]))
}

export default async function MedicalDevicesIndustryPage() {
  const covers = await getCovers().catch(() => ({}))
  return (
    <>
      <JsonLd data={industrySchema(d)} />
      <IndustryPage d={d} covers={covers} />
    </>
  )
}
