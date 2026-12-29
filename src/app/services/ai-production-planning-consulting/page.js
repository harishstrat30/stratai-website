import { withSocial } from '@/lib/seo'
import { JsonLd } from '@/components/pages/blocks'
import ProductionPlanningPage from '@/components/service-production-planning/ProductionPlanningPage'
import { productionPlanningSchema } from '@/components/service-production-planning/schema'
import { META, PATH, HERO } from '@/components/service-production-planning/content'

// A fixed page for /services/ai-production-planning-consulting/. It sits next to the generic /services/[slug] page, which builds the other services from the database;
// a folder with its own page.js wins over [slug] for this one address.
// Built from "AI production planning consulting service page.pdf" (29 Dec 2026) with its SEO notes: title (52 characters), description (154), URL and canonical
// https://stratai.io/services/ai-production-planning-consulting/, one H1, no meta keywords, og:title and og:description the same as the title and description,
// og:image 1200 x 630 (public/og/ai-production-planning-consulting.png, same look as the other pages' cards), index and follow, JSON-LD in schema.js.
const PAGE_OG_IMAGE = { url: '/og/ai-production-planning-consulting.png', width: 1200, height: 630, alt: `${HERO.h1}. StratAI` }

export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; none are wanted here
  openGraph: { title: META.title, description: META.description, images: [PAGE_OG_IMAGE] },
}, PATH)

export default function Page() {
  return (
    <>
      <JsonLd data={productionPlanningSchema()} />
      <ProductionPlanningPage />
    </>
  )
}
