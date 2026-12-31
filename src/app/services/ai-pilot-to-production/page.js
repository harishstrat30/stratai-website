import { withSocial } from '@/lib/seo'
import { JsonLd } from '@/components/pages/blocks'
import PilotToProductionPage from '@/components/service-pilot-to-production/PilotToProductionPage'
import { pilotToProductionSchema } from '@/components/service-pilot-to-production/schema'
import { META, PATH, HERO } from '@/components/service-pilot-to-production/content'

// A fixed page for /services/ai-pilot-to-production/. It sits next to the generic /services/[slug] page, which builds the other services from the database;
// a folder with its own page.js wins over [slug] for this one address.
// Built from "AI Pilot to Production Services for Manufacturers  StratAI.pdf" (31 Dec 2026): title = the PDF's page title (58 characters), one H1 (the keyword line),
// no meta keywords, og:title and og:description the same as the title and description, og:image 1200 x 630 (public/og/ai-pilot-to-production.png), index and follow,
// JSON-LD in schema.js. The address and the description were not visible in the PDF's notes panel: written by me, to be confirmed by the owner.
const PAGE_OG_IMAGE = { url: '/og/ai-pilot-to-production.png', width: 1200, height: 630, alt: `${HERO.h1}. StratAI` }

export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; none are wanted here
  openGraph: { title: META.title, description: META.description, images: [PAGE_OG_IMAGE] },
}, PATH)

export default function Page() {
  return (
    <>
      <JsonLd data={pilotToProductionSchema()} />
      <PilotToProductionPage />
    </>
  )
}
