import { withSocial } from '@/lib/seo'
import { JsonLd } from '@/components/pages/blocks'
import HrAiPage from '@/components/service-hr-ai/HrAiPage'
import { hrAiSchema } from '@/components/service-hr-ai/schema'
import { META, PATH, VIDEO } from '@/components/service-hr-ai/content'

// A fixed page for /services/hr-ai-for-manufacturing/. It sits next to the generic /services/[slug] page, which builds the other services from the database (this slug is in its
// FIXED_PAGE_SLUGS list, so the production build never prerenders the address from there).
// Built from "services hr-ai – page mockup.pdf" (22 Dec 2026), on the same template as the Engineering Drawing AI page. The mockup has no SEO spec, so the title (58 characters),
// the description (under 160) and the JSON-LD (schema.js) were written to match the page; canonical is the page's own address; no meta keywords.
// The social image is the page's own 1200x630 card (public/og/hr-ai.png, same look as the default /og card); once the HR demo video has a link (VIDEO.url in content.js),
// the video's YouTube thumbnail is used for Open Graph and Twitter instead.
const videoId = (VIDEO.url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/) || [])[1]
const PAGE_OG_IMAGE = { url: '/og/hr-ai.png', width: 1200, height: 630, alt: 'HR AI for manufacturing: know who will show up, who might leave and who to hire next. StratAI' }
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
      <JsonLd data={hrAiSchema()} />
      <HrAiPage />
    </>
  )
}
