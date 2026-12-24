import { withSocial } from '@/lib/seo'
import { JsonLd } from '@/components/pages/blocks'
import EngineeringDrawingPage from '@/components/solution-engineering-drawing/EngineeringDrawingPage'
import { engineeringDrawingSchema } from '@/components/solution-engineering-drawing/schema'
import { META, PATH, VIDEO } from '@/components/solution-engineering-drawing/content'

// A fixed page for /solutions/engineering-drawing-ai/. It sits next to the generic /solutions/[slug] page, which only builds the five AI Advantage Systems
// (SOLUTION_ORDER in src/lib/solutionsData.js), so this address is never handled by it.
// Built from "solutions engineering-drawing-ai – page mockup.pdf" (22 Dec 2026); title (58 characters), description (153), canonical (the page's own address),
// the keyword map and the JSON-LD (schema.js) follow "SEO, AEO & GEO spec for this page.pdf" (22 Dec 2026); no meta keywords.
// The spec asks for "a frame from the 2D-to-3D video" as the social image. Until the video has a link (VIDEO.url in content.js) the page's own 1200x630 image
// (public/og/engineering-drawing-ai.png, same look as the default /og card) is used; once it has a link, the video's YouTube thumbnail is used for Open Graph and Twitter.
const videoId = (VIDEO.url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/) || [])[1]
const PAGE_OG_IMAGE = { url: '/og/engineering-drawing-ai.png', width: 1200, height: 630, alt: 'Engineering drawing AI for manufacturers: 2D drawings in, 3D models, BOMs and quotes out. StratAI' }
const ogImage = videoId ? { url: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`, width: 1280, height: 720, alt: VIDEO.title } : PAGE_OG_IMAGE

export const metadata = withSocial({
  title: { absolute: META.title },
  description: META.description,
  keywords: null, // the site layout sets keywords for every page; none are wanted here
  openGraph: { title: META.title, description: META.description, images: [ogImage] },
}, PATH)

export default function Page() {
  return (
    <>
      <JsonLd data={engineeringDrawingSchema()} />
      <EngineeringDrawingPage />
    </>
  )
}
