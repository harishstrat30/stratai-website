// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD Schema Markup Generator
// Generates structured data for Google, Bing, and AI engines
// ─────────────────────────────────────────────────────────────────────────────

import { canonicalUrl } from './seo'
import { partnerTitle } from './textFixes'

const BASE_URL = 'https://stratai.io'
const ORG_NAME = 'StratAI'

// ── Organization (sitewide) ───────────────────────────────────────────────────
export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: ORG_NAME,
    url: BASE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${BASE_URL}/stratai-logo-full.png`,
      width: 1200,
      height: 306,
    },
    legalName: 'Stratworks Consulting LLP',
    description: 'Building AI Advantage Systems for mid-market manufacturing companies. Quality, Throughput, Delivery, Revenue, and Procurement Advantage — measurable in your P&L within 6 months.',
    // same phone, email and address as the footer and the local-business data below
    telephone: '+91 89253 13148',
    email: 'hello@stratai.io',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Suite #P3A-025, Viya Workspace Phase 3, No. 4-5/2, Shri Maharishi Tech Park, Om Namasivaya Nagar, Thudiyalur Road, Saravanampatti',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      postalCode: '641035',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+91 89253 13148',
      email: 'hello@stratai.io',
    },
    sameAs: [
      'https://www.linkedin.com/company/stratai',
    ],
  }
}

// ── Website ───────────────────────────────────────────────────────────────────
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: BASE_URL,
    name: ORG_NAME,
    publisher: { '@id': `${BASE_URL}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${BASE_URL}/knowledge-hub/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  }
}

// ── Breadcrumb ────────────────────────────────────────────────────────────────
export function breadcrumbSchema(items) {
  // items = [{name, url}]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`,
    })),
  }
}

// ── Plain page (WebPage / CollectionPage / ContactPage) ───────────────────────
// For pages that have no richer schema of their own: names the page, says who publishes it and where it sits on the site.
// dateModified is passed only where the page's last real content edit is known (from the git history).
export function webPageSchema({ path, name, description, type = 'WebPage', dateModified }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${BASE_URL}${path}#page`,
    url: `${BASE_URL}${path}`,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${BASE_URL}/#website` },
    publisher: { '@id': `${BASE_URL}/#organization` },
    ...(dateModified ? { dateModified } : {}),
  }
}

// ── Blog Post (Article) ───────────────────────────────────────────────────────
export function blogPostSchema(post) {
  // Build full Person schema when author fields are available (from v_published_posts view)
  const authorSchema = post.author_name
    ? {
        '@type': 'Person',
        name: post.author_name,
        ...(post.author_linkedin_url ? { url: post.author_linkedin_url } : { url: `${BASE_URL}/about-us/` }),
        ...(post.author_role ? { jobTitle: post.author_role } : {}),
        worksFor: { '@type': 'Organization', name: ORG_NAME, url: BASE_URL },
        ...(post.author_credentials ? {
          // Parse "MBA, IIM Bangalore · BE (Mechanical), PSG Tech" into alumniOf array
          alumniOf: post.author_credentials.split('·').map(c => ({
            '@type': 'EducationalOrganization',
            name: c.replace(/^.*?,\s*/, '').trim(), // extract institution name after the degree
          })).filter(a => a.name),
        } : {}),
      }
    : { '@id': `${BASE_URL}/#organization` }

  // Build keywords array from focus_keyword + entity_mentions
  const keywordsArr = [
    post.focus_keyword,
    ...(post.entity_mentions || []),
  ].filter(Boolean)

  // Word count from HTML
  const wordCount = post.content?.html
    ? post.content.html.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length
    : undefined

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${BASE_URL}/blog/${post.slug}/#article`,
    headline: post.title,
    description: post.meta_description || post.excerpt || '',
    url: canonicalUrl(post.canonical_url || `/blog/${post.slug}/`),
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.published_at,
    author: authorSchema,
    publisher: { '@id': `${BASE_URL}/#organization` },
    ...(post.og_image_url || post.featured_image_public_url ? {
      image: {
        '@type': 'ImageObject',
        url: post.og_image_url || post.featured_image_public_url,
        width: 1200,
        height: 630,
      },
    } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl(post.canonical_url || `/blog/${post.slug}/`) },
    keywords: keywordsArr,
    ...(post.category_name ? { articleSection: post.category_name } : {}),
    ...(wordCount ? { wordCount } : {}),
    timeRequired: post.read_time_minutes ? `PT${post.read_time_minutes}M` : undefined,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${BASE_URL}/#website` },
  }
}

// ── Case Study (Article) ──────────────────────────────────────────────────────
export function caseStudySchema(cs) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${BASE_URL}/case-studies/${cs.slug}/#article`,
    headline: cs.title,
    description: cs.meta_description || cs.challenge?.slice(0, 200) || '',
    url: `${BASE_URL}/case-studies/${cs.slug}/`,
    datePublished: cs.published_at || cs.created_at,
    dateModified: cs.updated_at || cs.published_at,
    publisher: { '@id': `${BASE_URL}/#organization` },
    author: { '@id': `${BASE_URL}/#organization` },
    about: cs.client ? { '@type': 'Organization', name: cs.client } : undefined,
    keywords: cs.tags?.join(', ') || '',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/case-studies/${cs.slug}/` },
    inLanguage: 'en-IN',
  }
  if (cs.og_image_url) {
    schema.image = { '@type': 'ImageObject', url: cs.og_image_url, width: 1200, height: 630 }
  }
  return schema
}

// ── Service ───────────────────────────────────────────────────────────────────
export function serviceSchema(svc) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/services/${svc.slug}/#service`,
    name: svc.title,
    description: svc.short_description || svc.meta_description || '',
    url: `${BASE_URL}/services/${svc.slug}/`,
    provider: { '@id': `${BASE_URL}/#organization` },
    areaServed: { '@type': 'Country', name: 'India' },
    serviceType: 'AI Consulting',
    image: svc.og_image_url
      ? { '@type': 'ImageObject', url: svc.og_image_url, width: 1200, height: 630 }
      : undefined,
  }
}

// ── Service for a page that is not a database row (solutions, industries, new services) ──
export function pageServiceSchema({ name, description, serviceType, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}${path}#service`,
    name,
    description,
    url: `${BASE_URL}${path}`,
    serviceType,
    provider: { '@id': `${BASE_URL}/#organization` },
    areaServed: { '@type': 'Country', name: 'India' },
  }
}

// ── Local business (same name, address and phone as the footer and contact page) ──
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${BASE_URL}/#localbusiness`,
    name: 'StratAI (Stratworks Consulting LLP)',
    url: BASE_URL,
    telephone: '+91 89253 13148',
    email: 'hello@stratai.io',
    image: `${BASE_URL}/stratai-logo-full.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Suite #P3A-025, Viya Workspace Phase 3, No. 4-5/2, Shri Maharishi Tech Park, Om Namasivaya Nagar, Thudiyalur Road, Saravanampatti',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      postalCode: '641035',
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 11.0786422, longitude: 76.9995455 },
    parentOrganization: { '@id': `${BASE_URL}/#organization` },
  }
}

// ── FAQ Page ──────────────────────────────────────────────────────────────────
export function faqSchema(faqs) {
  if (!faqs || faqs.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// ── Knowledge Hub (DigitalDocument / VideoObject / PodcastEpisode) ────────────
export function hubItemSchema(item) {
  const base = {
    '@context': 'https://schema.org',
    url: `${BASE_URL}/knowledge-hub/${item.slug}/`,
    name: item.title,
    description: item.excerpt || item.meta_description || '',
    publisher: { '@id': `${BASE_URL}/#organization` },
    inLanguage: 'en-IN',
    datePublished: item.published_at || item.created_at,
    dateModified: item.updated_at || item.published_at,
  }
  const typeMap = {
    blog:       'BlogPosting',
    ebook:      'Book',
    whitepaper: 'ScholarlyArticle',
    checklist:  'HowTo',
    template:   'DigitalDocument',
    video:      'VideoObject',
    podcast:    'PodcastEpisode',
    webinar:    'Event',
  }
  base['@type'] = typeMap[item.type] || 'Article'
  if (item.type === 'video' && item.video_url) base.embedUrl = item.video_url
  if (item.type === 'podcast' && item.podcast_url) base.associatedMedia = { '@type': 'AudioObject', contentUrl: item.podcast_url }
  if (item.cover_image) base.image = { '@type': 'ImageObject', url: item.cover_image }
  return base
}

// ── Testimonial (Review) ───────────────────────────────────────────────────────
export function testimonialSchema(t) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: { '@id': `${BASE_URL}/#organization` },
    author: {
      '@type': 'Person',
      name: t.client_name,
      ...(t.company ? { worksFor: { '@type': 'Organization', name: t.company } } : {}),
    },
    reviewRating: { '@type': 'Rating', ratingValue: t.rating || 5, bestRating: 5, worstRating: 1 },
    reviewBody: t.quote || t.transcript || '',
    datePublished: t.created_at,
  }
}

// ── Helper: serialize schema to script tag content ────────────────────────────
export function serializeSchema(schema) {
  // the partner title in the structured data matches the page text (stored posts still carry the older wordings)
  return JSON.stringify(schema, (k, v) => (typeof v === 'string' ? partnerTitle(v) : v), 0)
}
