import * as aiDefectDetection from './posts/aiDefectDetection'
import * as aiPredictiveMaintenance from './posts/aiPredictiveMaintenance'
import * as lateWorkOrder from './posts/lateWorkOrder'
import * as experiencedPlanner from './posts/experiencedPlanner'
import * as problemDetection from './posts/problemDetection'

// Posts shown with a hand-built article. The key is the post slug; the database post is still used for
// its category, author and canonical data, but the article text comes from the file in ./posts.
// To give another post its own article file, add one like aiDefectDetection.js and register it here.
export const NEW_TEMPLATE_POSTS = {
  [aiDefectDetection.SLUG]: aiDefectDetection,
  [aiPredictiveMaintenance.SLUG]: aiPredictiveMaintenance,
  [lateWorkOrder.SLUG]: lateWorkOrder,
  [experiencedPlanner.SLUG]: experiencedPlanner,
  [problemDetection.SLUG]: problemDetection,
}

// Lists (Knowledge Hub, /blog, home page, "Keep reading") read titles from the database. For a post that has a
// hand-built article, show that article's title, intro and read time so the card matches the page it opens.
export function withPostOverrides(posts = []) {
  return posts.map(p => {
    const entry = NEW_TEMPLATE_POSTS[p.slug]
    if (!entry) return p
    return { ...p, title: entry.POST.title, excerpt: entry.POST.intro, read_time_minutes: entry.POST.readMinutes }
  })
}

// Posts that exist only in the repo (POST.standalone in their file), with no row in the CMS database: built from the file in the shape of a
// v_published_posts row, so the post page, the Knowledge Hub, the sitemap and the structured data work the same as for a CMS post.
// If a CMS row with the same slug exists, it wins and these helpers add nothing.
function rowFromEntry(slug, entry) {
  const P = entry.POST, S = P.standalone
  return {
    id: null, slug, status: 'published',
    title: P.title, excerpt: P.intro, summary: null, content: null,
    meta_title: P.metaTitle || P.title, meta_description: P.metaDescription,
    canonical_url: `https://stratai.io/blog/${slug}/`, robots: 'index,follow',
    og_title: null, og_description: null, og_image_url: S.ogImage || null, featured_image_public_url: null,
    category_name: S.categoryName, category_slug: S.categorySlug,
    author_name: P.author.name, author_role: P.author.role, author_credentials: P.author.credentials,
    author_linkedin_url: P.author.linkedin, author_avatar_url: null, author_bio: P.author.bio,
    read_time_minutes: P.readMinutes, published_at: S.publishedIso, updated_at: P.updatedIso || S.publishedIso,
    faqs: [], key_takeaways: [],
  }
}
const standaloneEntries = () => Object.entries(NEW_TEMPLATE_POSTS).filter(([, e]) => e.POST.standalone)
export const standaloneSlugs = () => standaloneEntries().map(([slug]) => slug)
export function standalonePost(slug) {
  const e = NEW_TEMPLATE_POSTS[slug]
  return e && e.POST.standalone ? rowFromEntry(slug, e) : null
}
// The list rows (Knowledge Hub, related cards) plus the repo-only posts that are not already in it, newest first.
export function withStandalonePosts(rows = []) {
  const have = new Set(rows.map(r => r.slug))
  const extra = standaloneEntries().filter(([slug]) => !have.has(slug)).map(([slug, e]) => rowFromEntry(slug, e))
  if (!extra.length) return rows
  return [...extra, ...rows].sort((a, b) => (b.published_at ? Date.parse(b.published_at) : 0) - (a.published_at ? Date.parse(a.published_at) : 0))
}
