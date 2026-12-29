import { canonicalUrl } from '@/lib/seo'
import { ogImages } from '@/lib/og'
import { supabase, getPost, getAllPostSlugs, getContentImages } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import NewTemplatePost from '@/components/blog/NewTemplatePost'
import { NEW_TEMPLATE_POSTS, withPostOverrides, standalonePost, standaloneSlugs } from '@/components/blog/registry'
import { modelFromEntry, modelFromPost } from '@/components/blog/models'
import { polishText } from '@/lib/textFixes'
import { fitMeta } from '@/lib/seoFit'

export async function generateStaticParams() {
  const slugs = (await getAllPostSlugs()) || []
  const have = new Set(slugs.map(s => s.slug))
  return [...slugs, ...standaloneSlugs().filter(s => !have.has(s)).map(slug => ({ slug }))]
}

const BLOG_SEO = {
  'ai-implementation-manufacturing-cxo-guide': {
    title: 'AI Implementation Strategy for Manufacturing CXOs — A Complete Guide | StratAI™',
    description: 'A CXO guide to AI implementation strategy for manufacturing companies — covering roadmap, change management, pilot programs, and how to ensure AI shows up in your P&L.',
  },
  'ai-agentic-systems-sap-erp-manufacturing-shop-floor': {
    title: 'ERP AI Integration for Manufacturing Shop Floor — SAP & Agentic Systems | StratAI™',
    description: 'How AI agentic systems integrate with SAP ERP on the manufacturing shop floor — covering MES, SCADA, PLC and workflow implementation for mid-market Indian manufacturers.',
  },
  'ai-vendor-selection-manufacturing-domain-expertise': {
    title: 'How to Choose the Right AI Vendor for Manufacturing — Domain Expertise Guide | StratAI™',
    description: 'A practical guide to AI vendor selection for manufacturing companies — what to look for in an AI consulting partner, why domain expertise matters, and red flags to avoid.',
  },
  'ai-jewellery-manufacturing-catalogue-order-management': {
    title: 'AI for Jewellery Manufacturing — Catalogue & Order Management | StratAI™',
    description: 'How StratAI implemented AI for a jewellery manufacturer to automate catalogue management and order processing — a practical example of factory AI implementation in a high-SKU environment.',
  },
  'production-black-box-manufacturing-visibility': {
    title: 'The Production Black Box — How AI Performance Monitoring Gives Manufacturers Real Visibility | StratAI™',
    description: 'Most manufacturers operate blind. Learn how AI performance monitoring and analytics eliminate the production black box — giving CXOs real-time OEE, downtime and shop floor visibility.',
  },
  'stratai-anthropic-claude-partner-network-india-manufacturing': {
    title: 'StratAI Is an Anthropic Registered Partner — AI Consulting for Indian Manufacturers | StratAI™',
    description: 'StratAI is now an Anthropic Registered Partner — expanding AI consulting services and Claude-powered implementations for mid-market manufacturing companies across India.',
  },
  'ai-in-manufacturing-why-most-cxos-invest-and-never-see-it-in-the-pl': {
    title: 'Why Most Manufacturing CXOs Invest in AI and Never See It in the P&L | StratAI™',
    description: 'Most AI investments in manufacturing never show up in the P&L. StratAI explains why — and how to build AI ROI for manufacturers through outcome-focused implementation, not activity.',
  },
}

// Top image of every post page: its cover in /public/blog-covers/{slug}.webp (the same image as its Knowledge Hub card),
// unless a cover was uploaded in the CMS. The post's own uploaded images (the old top image) go to the gallery under the article.
const bundledCoverFor = slug => `/blog-covers/${slug}.webp`

// Three posts were saved with the small square logo as their share image; those fall back to the site's share image (/og) like posts with none.
const shareImage = u => (u && !/logo/i.test(u) ? u : null)

// the CMS post, or - for a post that lives only in the repo (posts/lateWorkOrder.js) - the row built from its file
const loadPost = async slug => (await getPost(slug).catch(() => null)) || standalonePost(slug)

const fix = (s) => (s ? polishText(s) : s)   // the same word repairs as the page text (partner title, spellings) for the social cards
const withBrandSuffix =(t) => `${t.replace(/(\s*\|\s*StratAI™?)+\s*$/i, '').trim()} | StratAI™`

export async function generateMetadata({ params }) {
  const p = await loadPost(params.slug)
  if (!p) return { title: 'Post not found — StratAI' }
  // Always the address with the closing slash, whatever the CMS row stores
  const url  = canonicalUrl(p.canonical_url || `/blog/${p.slug}/`)
  const nt = NEW_TEMPLATE_POSTS[params.slug]?.POST
  const seoOverride = nt ? { title: nt.title, description: nt.metaDescription } : BLOG_SEO[params.slug]
  return fitMeta({
    title:       { absolute: nt?.metaTitle || withBrandSuffix(fix(seoOverride?.title || p.meta_title || p.title)) },
    description: fix(seoOverride?.description || p.meta_description || p.excerpt || ''),
    robots:      p.robots        || 'index,follow',
    alternates:  { canonical: url },
    ...(p.author_name ? { authors: [{ name: polishText(p.author_name), url: p.author_linkedin_url || undefined }] } : {}),
    other: { 'content-language': 'en-IN' },
    openGraph: {
      title:       fix(p.og_title       || p.meta_title    || p.title),
      description: fix(p.og_description || p.meta_description || p.excerpt || ''),
      url,
      siteName: 'StratAI',
      type: 'article',
      images: ogImages(shareImage(p.og_image_url)),
    },
    twitter: {
      card:        'summary_large_image',
      title:       fix(p.og_title       || p.meta_title    || p.title),
      description: fix(p.og_description || p.meta_description || ''),
      images: [shareImage(p.og_image_url) || '/og'],
    },
  }, url.replace(/^https?:\/\/[^/]+/, ''))
}

// "Keep reading": up to three other posts from the same category, topped up with the newest posts.
async function getRelatedPosts(post) {
  const query = () => supabase
    .from('v_published_posts')
    .select('slug,title,category_name')
    .neq('slug', post.slug)
    .order('published_at', { ascending: false, nullsFirst: false })
  const list = []
  if (post.category_slug) {
    const { data } = await query().eq('category_slug', post.category_slug).limit(3)
    list.push(...(data ?? []))
  }
  if (list.length < 3) {
    const { data } = await query().limit(8)
    for (const r of data ?? []) {
      if (list.length >= 3) break
      if (!list.some(x => x.slug === r.slug)) list.push(r)
    }
  }
  return withPostOverrides(list).map(r => ({ slug: r.slug, tag: r.category_name || 'Knowledge Hub', title: r.title }))
}

export default async function BlogPostPage({ params }) {
  const post = await loadPost(params.slug)
  if (!post) notFound()

  // A hand-built article file (posts registered in components/blog/registry.js) wins over the database HTML.
  const entry = NEW_TEMPLATE_POSTS[params.slug]
  if (entry) {
    const model = modelFromEntry(post, entry)
    return <NewTemplatePost model={{ ...model, hero: { src: post.featured_image_public_url || bundledCoverFor(params.slug), alt: entry.POST.heroImage?.alt || entry.POST.title } }} />
  }

  // Top image: CMS cover > the post's bundled cover (see bundledCoverFor).
  const [images, related] = await Promise.all([
    post.id ? getContentImages('post', post.id).catch(() => []) : Promise.resolve([]),
    getRelatedPosts(post).catch(() => []),
  ])
  const bundledCover = bundledCoverFor(params.slug)
  return <NewTemplatePost model={modelFromPost(post, { images, related, bundledCover })} />
}
