import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import HomePage from '@/components/homepage/HomePage'
import { HUB } from '@/components/homepage/content'
import { supabase, getTeam } from '@/lib/supabase'

// Built from "Home page — stratai.io (1).pdf" (1 Dec 2026). The earlier preview routes /home-old and /home-new were removed on 4 Dec 2026
// (the live home page is on main; the first redesign lives in src/components/home).
// Title and description are the owner's text (21 Dec 2026), written exactly as given. The description is 187 characters: seoFit.js keeps it as written (KEEP_DESC).
// Search results show about the first 160 characters, so the closing "Book a free AI audit" may be cut off there.
export const metadata = withSocial({
  title: 'AI Company for Manufacturers in Coimbatore, India | StratAI',
  description: 'StratAI is an AI company for manufacturers, based in Coimbatore. We build AI that cuts rejections, speeds up quotes and improves delivery for factories across India. Book a free AI audit.',
  keywords: [
    'ai for manufacturing companies', 'manufacturing ai solutions', 'ai implementation partner',
    'manufacturer ai partner', 'ai transformation manufacturing', 'ai-as-a-service manufacturing',
    'AI Advantage Systems', 'mid-market manufacturing AI', 'AI consulting India',
  ],
  openGraph: {
    title: 'AI Company for Manufacturers in Coimbatore, India | StratAI',
    description: 'StratAI is an AI company for manufacturers, based in Coimbatore. We build AI that cuts rejections, speeds up quotes and improves delivery for factories across India. Book a free AI audit.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/')

// A post's own cover (set in the CMS) when it has one, else the bundled /public/blog-covers file: same rule as the Knowledge Hub.
async function getHubCovers() {
  const slugs = HUB.items.map(p => p.slug)
  const { data } = await supabase.from('v_published_posts').select('slug,featured_image_public_url').in('slug', slugs)
  return Object.fromEntries((data ?? []).filter(p => p.featured_image_public_url).map(p => [p.slug, p.featured_image_public_url]))
}

export default async function Page() {
  const [team, covers] = await Promise.all([
    getTeam().catch(() => []),
    getHubCovers().catch(() => ({})),
  ])
  return <HomePage team={team} covers={covers} />
}
