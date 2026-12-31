import { prepareArticleHtml } from './prepareHtml'
import { polishText, polishHtml } from '@/lib/textFixes'
import { AUDIT_HREF } from '@/lib/nav'

// Turns a database post (and, for hand-built posts, an article file) into the one shape NewTemplatePost renders.

const LOCAL_AVATARS = { palani: '/palani.jpeg', arvin: '/arvin.jpeg', dyanesh: '/dyanesh.jpeg' }
function avatarFor(name = '', url) {
  if (url) return url
  const first = name.split(' ')[0].toLowerCase()
  const key = Object.keys(LOCAL_AVATARS).find(k => first.startsWith(k))
  return key ? LOCAL_AVATARS[key] : null
}
const fmtDate = d => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '')

// Closing call to action for posts whose own text has none (this replaces the old page's "WORK WITH US" bar).
export const CLOSING_CTA = {
  t: 'cta',
  h: 'Want results like these in your plant?',
  p: 'In a free half-day audit, we show you where your plant is losing the most money and which AI use cases pay back fastest. No fee, no commitment.',
  primary: { label: 'Book your free AI audit', href: AUDIT_HREF },
  secondary: { label: 'Chat on WhatsApp', href: 'https://wa.me/918925313148', external: true },
}

const SIDEBAR_CTA = { h: 'Where is your plant losing money?', p: 'Free half-day plant audit. No fee, no commitment.', button: 'Book your free AI audit', href: AUDIT_HREF }

// Hand-built article (see posts/aiDefectDetection.js): content comes from the file, the rest from the database row.
export function modelFromEntry(post, entry) {
  const { POST: P, BLOCKS, FAQS, FAQ_HEADING } = entry
  const faqInBody = BLOCKS.some(b => b.t === 'faq')
  return {
    post, slug: post.slug,
    title: P.title, intro: P.intro,
    category: post.category_name || 'Knowledge Hub', categorySlug: post.category_slug,
    hero: P.heroImage,
    author: { name: P.author.name, role: P.author.role, credentials: P.author.credentials, linkedin: P.author.linkedin, avatar: P.author.avatar, bio: P.author.bio },
    about: P.about || null,
    metaLine: `${P.author.credentials} · ${P.readMinutes} min read`,
    takeaways: P.takeaways,
    // a post can place its FAQ inside the text with a { t: 'faq' } block; then the closing FAQ section is not added a second time
    blocks: faqInBody ? BLOCKS.map(b => (b.t === 'faq' ? { ...b, heading: b.heading || FAQ_HEADING, items: FAQS } : b)) : BLOCKS,
    toc: [...BLOCKS.filter(b => (b.t === 'h2' || b.t === 'faq') && b.toc).map(b => ({ id: b.id, label: b.toc })), ...(faqInBody ? [] : [{ id: 'faqs', label: 'FAQs' }])],
    faqs: FAQS, faqHeading: FAQ_HEADING, showFaqSection: !faqInBody,
    gallery: [],
    related: P.related,
    sidebarCta: P.sidebarCta,
    schemaPost: { ...post, title: P.title, excerpt: P.intro, meta_description: P.metaDescription, updated_at: P.updatedIso || '2026-11-23T00:00:00+05:30' },
    schemaFaqs: FAQS,
  }
}

// The questions and answers of the FAQ section written inside a post's own HTML (an h2 "Frequently asked questions" followed by
// h3 question + paragraphs), in the words the visitor reads, for the FAQ schema.
function faqsFromHtml(html) {
  const strip = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()
  const start = html.search(/<h2\b[^>]*>\s*(frequently asked questions|faqs?\b)[^<]*<\/h2>/i)
  if (start < 0) return []
  const rest = html.slice(start).replace(/^<h2\b[\s\S]*?<\/h2>/i, '')
  const end = rest.search(/<h2\b/i)
  const section = end < 0 ? rest : rest.slice(0, end)
  const out = []
  for (const m of section.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3\b|$)/gi)) {
    const question = strip(m[1]), answer = strip(m[2])
    if (/\?$/.test(question) && answer) out.push({ question: polishText(question), answer })
  }
  return out
}

// Any other post: the CMS HTML is rendered inside the template.
export function modelFromPost(post, { images = [], related = [], bundledCover = null } = {}) {
  const cover = post.featured_image_public_url || bundledCover
  const firstImage = cover ? null : images[0]
  const hero = cover ? { src: cover, alt: post.title } : firstImage ? { src: firstImage.public_url, alt: firstImage.alt_text || post.title } : null
  // With the bundled cover on top, the first uploaded image (the former top image) is replaced by it, so it is not repeated
  // in the gallery; with a CMS cover the first uploaded image is ordinary content and stays.
  const gallery = post.featured_image_public_url ? images : images.slice(1)

  const prepared = prepareArticleHtml(post.content?.html || '', { intro: post.excerpt || '' })
  // the same text repairs as the body (src/lib/textFixes.js), applied to the words shown around it
  const faqs = (Array.isArray(post.faqs) ? post.faqs : []).filter(f => f && f.question && f.answer)
    .map(f => ({ ...f, question: polishText(f.question), answer: polishHtml(f.answer) }))
  const showFaqSection = faqs.length > 0 && !prepared.hasFaq
  // FAQ schema may only list questions a visitor can read on the page. When the post's own HTML carries its FAQ section, the
  // structured FAQs are not shown, so keep in the schema only the ones the HTML actually asks.
  const flat = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim()
  const htmlFlat = prepared.hasFaq ? flat(prepared.html) : ''
  const fromHtml = prepared.hasFaq ? faqsFromHtml(prepared.html) : []
  const schemaFaqs = !prepared.hasFaq ? faqs : fromHtml.length ? fromHtml : faqs.filter(f => htmlFlat.includes(flat(f.question).slice(0, 45)))

  const published = fmtDate(post.published_at)
  const takeaways = (Array.isArray(post.key_takeaways) ? post.key_takeaways.filter(Boolean) : []).map(t => (typeof t === 'string' ? polishText(t) : t))
  const relatedPolished = related.map(r => ({ ...r, title: polishText(r.title || '') }))
  const sameAsIntro = post.summary && post.excerpt && post.summary.slice(0, 60) === post.excerpt.slice(0, 60)

  return {
    post, slug: post.slug,
    title: polishText(post.title || ''), intro: polishText(post.excerpt || ''),
    category: post.category_name || 'Knowledge Hub', categorySlug: post.category_slug,
    hero,
    author: post.author_name ? {
      name: polishText(post.author_name), role: polishText(post.author_role || ''), credentials: polishText(post.author_credentials || ''),
      linkedin: post.author_linkedin_url, avatar: avatarFor(post.author_name, post.author_avatar_url), bio: polishText(post.author_bio || ''),
    } : null,
    metaLine: [polishText(post.author_credentials || ''), published && `Published ${published}`, post.read_time_minutes && `${post.read_time_minutes} min read`].filter(Boolean).join(' · '),
    overview: post.summary && !sameAsIntro ? polishText(post.summary) : '',
    takeaways,
    html: prepared.html,
    toc: [...prepared.toc.map(e => ({ ...e, label: polishText(e.label || '') })), ...(showFaqSection ? [{ id: 'faqs', label: 'FAQs' }] : [])],
    faqs, faqHeading: 'Frequently asked questions', showFaqSection,
    closingCta: !prepared.hasCta,
    gallery,
    related: relatedPolished,
    sidebarCta: SIDEBAR_CTA,
    schemaPost: post,
    schemaFaqs,
  }
}
