import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { JsonLd } from '@/components/pages/blocks'
import { supabase } from '@/lib/supabase'
import IndustriesHub from '@/components/industries-hub/IndustriesHub'
import { hubSchema } from '@/components/industries-hub/schema'
import * as c from '@/components/industries-hub/content'

// The Industries hub, built from "Industries hub (version B) — stratai.io industries-2.pdf" (10 Dec 2026), including its SEO spec: the title
// (50 characters), the description, canonical https://stratai.io/industries/ (the URL stays), no meta keywords, and JSON-LD (CollectionPage +
// ItemList of the five industry pages, BreadcrumbList, FAQPage, DefinedTermSet for the five AI Advantage Systems, reviewedBy and dateModified).
export const metadata = withSocial({
  title: { absolute: c.META.title },
  description: c.META.description,
  keywords: null, // the site layout sets keywords for every page; the industry page specs remove them, so this page does too
  openGraph: { title: c.META.title, description: c.META.description, images: [DEFAULT_OG_IMAGE] },
}, c.PATH)

// A post's own cover (set in the CMS) when it has one, else the bundled /public/blog-covers file: same rule as the Knowledge Hub.
async function getCovers() {
  const slugs = c.GUIDES.items.map(g => g.slug)
  const { data } = await supabase.from('v_published_posts').select('slug,featured_image_public_url').in('slug', slugs)
  return Object.fromEntries((data ?? []).filter(p => p.featured_image_public_url).map(p => [p.slug, p.featured_image_public_url]))
}

export default async function IndustriesPage() {
  const covers = await getCovers().catch(() => ({}))
  return (
    <>
      <JsonLd data={hubSchema(c)} />
      <IndustriesHub c={c} covers={covers} />
    </>
  )
}
