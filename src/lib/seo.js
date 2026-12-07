import { DEFAULT_OG_IMAGE } from './og'
import { finalInternalHref } from './urlRules'
import { fitMeta } from './seoFit'

// Page tags that follow the "StratAI 301 Redirect Sheet" rules: every page has a canonical address with the closing slash,
// https and no www, and its own Open Graph / Twitter title, description and url (never the site-wide defaults).

export const SITE = 'https://stratai.io'

// The one final address of a page. Takes a path (/blog/my-post) or a stratai.io address (as stored in the CMS);
// an address on another site is returned as it is.
export function canonicalUrl(pathOrUrl) {
  if (!pathOrUrl) return SITE + '/'
  if (pathOrUrl.startsWith('/')) return SITE + finalInternalHref(pathOrUrl)
  return finalInternalHref(pathOrUrl)
}

const BRAND = /StratAI™?\s*$/i

function titleText(title) {
  if (!title) return ''
  if (typeof title === 'string') return BRAND.test(title) ? title : `${title} | StratAI™`   // the site template adds the brand to plain titles
  return title.absolute || title.default || ''
}

const imageUrls = images => (images || []).map(i => (typeof i === 'string' ? i : i.url)).filter(Boolean)

// Takes a page's metadata object and makes sure its canonical, Open Graph and Twitter tags are its own:
// whatever the page already sets (og title, description, image) is kept, the rest is filled in from the page's title and
// description, and the canonical and og:url are always the final address.
export function withSocial(meta, path, { type } = {}) {
  const url = canonicalUrl(path)
  meta = fitMeta(meta, url.slice(SITE.length))   // title and description kept within what search results show (src/lib/seoFit.js)
  const og = meta.openGraph || {}
  const tw = meta.twitter || {}
  const title = og.title || titleText(meta.title)
  const description = og.description || meta.description || ''
  const images = og.images && og.images.length ? og.images : [DEFAULT_OG_IMAGE]
  return {
    ...meta,
    alternates: { ...(meta.alternates || {}), canonical: url },
    openGraph: {
      siteName: 'StratAI™',
      locale: 'en_IN',
      type: type || og.type || 'website',
      ...og,
      title,
      description,
      url,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      ...tw,
      title: tw.title || title,
      description: tw.description || description,
      images: tw.images && tw.images.length ? tw.images : imageUrls(images),
    },
  }
}
