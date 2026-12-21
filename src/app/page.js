import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import HomePage from '@/components/homepage/HomePage'
import { HUB } from '@/components/homepage/content'
import { supabase, getTeam } from '@/lib/supabase'

// Built from "Home page — stratai.io (1).pdf" (1 Dec 2026). The earlier preview routes /home-old and /home-new were removed on 4 Dec 2026
// (the live home page is on main; the first redesign lives in src/components/home).
export const metadata = withSocial({
  title: 'AI for Manufacturing Companies in India | StratAI™ — AI Advantage Systems',
  description: 'StratAI builds AI Advantage Systems for mid-market manufacturing companies in India. Quality, Throughput, Delivery, Revenue & Procurement Advantage — measurable in your P&L within 6 months.',
  keywords: [
    'ai for manufacturing companies', 'manufacturing ai solutions', 'ai implementation partner',
    'manufacturer ai partner', 'ai transformation manufacturing', 'ai-as-a-service manufacturing',
    'AI Advantage Systems', 'mid-market manufacturing AI', 'AI consulting India',
  ],
  openGraph: {
    title: 'AI for Manufacturing Companies in India | StratAI™',
    description: 'StratAI builds AI Advantage Systems for mid-market manufacturing companies in India. Measurable in your P&L within 6 months.',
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
