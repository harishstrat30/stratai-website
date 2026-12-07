import { withSocial } from '@/lib/seo'
export const metadata = withSocial({
  title: { absolute: 'Claude AI Solutions for Manufacturing | Autonomous Agents | StratAI™' },
  description: 'StratAI builds Claude-powered AI systems and autonomous agents for manufacturing companies — multi-agent orchestration, knowledge systems, workflow automation and managed AI implementation.',
  keywords: [
    'ai system implementation', 'ai model training services', 'ai managed services manufacturing',
    'autonomous agent systems', 'ai workflow implementation', 'ai integration for manufacturers',
    'claude AI manufacturing', 'claude solutions manufacturing',
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}, '/claude-solutions/')

export default function ClaudeSolutionsLayout({ children }) {
  return children
}
