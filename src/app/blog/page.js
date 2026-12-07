import { withSocial } from '@/lib/seo'
import KnowledgeHubPage from '../knowledge-hub/page'

export const metadata = withSocial({
  title: { absolute: 'AI for Manufacturing Blog | StratAI™ — Insights & Guides' },
  description: "Read StratAI's blog on AI for manufacturing companies — practical insights on AI consulting, transformation, implementation and P&L impact for mid-market manufacturers in India.",
  keywords: [
    'ai consulting services', 'ai for manufacturing companies', 'manufacturing ai solutions',
    'ai transformation manufacturing', 'industrial ai services', 'manufacturing ai blog',
  ],
  openGraph: {
    title: 'AI for Manufacturing Blog | StratAI™',
    description: 'AI in manufacturing, explained plainly: practical posts for Indian mid-market manufacturers.',
  },
}, '/blog/')

// The listing page for every post under /blog/. It is the Knowledge Hub's blog view, shown under its own address
// and heading (the sheet's "Blog" page; /knowledge-hub?type=blog now redirects here).
export default function BlogPage({ searchParams }) {
  return <KnowledgeHubPage searchParams={{ type: 'blog', category: searchParams?.category }} blogPage />
}
