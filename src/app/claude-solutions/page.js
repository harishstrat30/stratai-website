import { withSocial } from '@/lib/seo'
import { supabase } from '@/lib/supabase'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import ClaudeSolutionsView from './ClaudeSolutionsView'

export const metadata = withSocial({
  title: { absolute: 'Claude Solutions: Ready-to-Deploy Claude Agents for Business | StratAI™ Claude Zone' },
  description: 'Ready-to-deploy Claude solutions for manufacturing, sales, marketing, finance and e-commerce teams, built on the Claude API and live in 28 days. By an official Anthropic Claude Partner Network member.',
  openGraph: {
    title: 'Claude Solutions: Ready-to-Deploy Claude Agents | StratAI™',
    description: 'Ready-to-deploy Claude solutions, live in 28 days.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/claude-solutions/')

// Server-load the published catalogue so the page HTML lists the solutions (the list used to load in the browser only).
async function getCatalogue() {
  try {
    const { data } = await supabase
      .from('claude_solutions')
      .select('*, authors(name,slug,role,credentials,bio,linkedin_url,avatar_url)')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
    return (data || []).map(s => {
      const a = s.authors
      return a ? { ...s, author_name: a.name, author_slug: a.slug, author_role: a.role, author_credentials: a.credentials, author_bio: a.bio, author_linkedin_url: a.linkedin_url, author_avatar_url: a.avatar_url } : s
    })
  } catch {
    return []
  }
}

export default async function ClaudeSolutionsPage() {
  const initial = await getCatalogue()
  return <ClaudeSolutionsView initial={initial} />
}
