import { supabase } from '@/lib/supabase'
import { INDUSTRIES, HIDDEN_SERVICES, SHOW_TEMPLATES } from '@/lib/nav'
import { SOLUTION_ORDER } from '@/lib/solutionsData'
import { servicePublicSlug } from '@/lib/serviceSlugs'
import { canonicalUrl } from '@/lib/seo'
import { standaloneSlugs, standalonePost } from '@/components/blog/registry'

// Every address is listed in its final form (https, no www, closing slash), as the 301 Redirect Sheet asks.

async function published(table, columns = 'slug,updated_at') {
  const { data } = await supabase.from(table).select(columns).eq('status', 'published')
  return data ?? []
}

const entry = (path, row, changeFrequency, priority) => ({
  url: canonicalUrl(path || '/'),
  ...(row?.updated_at ? { lastModified: new Date(row.updated_at) } : {}),
  changeFrequency,
  priority,
})

export default async function sitemap() {
  const [posts, caseStudies, services, resources] = await Promise.all([
    published('posts'),
    published('case_studies'),
    published('services'),
    published('resources', 'slug,updated_at,content,resource_type'),
  ])

  const staticPages = [
    ['', 'weekly', 1.0],
    ['/solutions', 'monthly', 0.95],
    ...SOLUTION_ORDER.map(s => [`/solutions/${s}`, 'monthly', 0.9]),
    ['/solutions/engineering-drawing-ai', 'monthly', 0.9],   // fixed page (added 2026-12-22), not one of the five systems in SOLUTION_ORDER
    ['/industries', 'monthly', 0.9],
    ...INDUSTRIES.map(i => [`/industries/${i.slug}`, 'monthly', 0.85]),
    ['/free-ai-audit', 'monthly', 0.95],
    ['/services', 'monthly', 0.9],
    ['/services/hr-ai-for-manufacturing', 'monthly', 0.8],   // fixed page (added 2026-12-22), not a row in the `services` table, so it is listed by hand
    ['/services/ai-pilot-to-production', 'monthly', 0.8],   // fixed page (added 2026-12-31), listed by hand like hr-ai
    ['/services/ai-production-planning-consulting', 'monthly', 0.8],   // fixed page (added 2026-12-29), listed by hand like hr-ai
    ['/engagement-model', 'monthly', 0.9],
    ['/claude-partner', 'monthly', 0.9],
    ['/claude-implementation', 'monthly', 0.85],
    ['/claude-training', 'monthly', 0.85],
    ['/claude-solutions', 'monthly', 0.8],
    ['/case-studies', 'weekly', 0.85],
    ['/blog', 'weekly', 0.85],
    ['/knowledge-hub', 'weekly', 0.8],
    ['/testimonials', 'monthly', 0.75],
    ['/vendor-domain-test', 'monthly', 0.6],
    ['/about-us', 'monthly', 0.8],
    ['/contact', 'yearly', 0.7],
  ].map(([path, freq, priority]) => entry(path, null, freq, priority))

  return [
    ...staticPages,
    ...posts.map(r => entry(`/blog/${r.slug}`, r, 'monthly', 0.75)),
    // posts that live only in the repo (no CMS row), see components/blog/registry.js
    ...standaloneSlugs().filter(slug => !posts.some(r => r.slug === slug)).map(slug => entry(`/blog/${slug}`, standalonePost(slug), 'monthly', 0.75)),
    ...caseStudies.map(r => entry(`/case-studies/${r.slug}`, r, 'monthly', 0.8)),
    // Every service page, under its final slug. (The individual Claude Zone solution addresses are not pages: they redirect to /claude-solutions/.)
    // Services taken off the site (HIDDEN_SERVICES) redirect to /services/, so they are not listed.
    ...services.filter(r => !HIDDEN_SERVICES.includes(servicePublicSlug(r.slug))).map(r => entry(`/services/${servicePublicSlug(r.slug)}`, r, 'monthly', 0.8)),
    // Resource pages are placeholders until they have body content; listing empty pages would invite thin-content signals.
    // Template pages are left out while Templates are hidden (SHOW_TEMPLATES in nav.js).
    ...resources.filter(r => r.content && (SHOW_TEMPLATES || r.resource_type !== 'template')).map(r => entry(`/knowledge-hub/${r.slug}`, r, 'monthly', 0.6)),
  ]
}
