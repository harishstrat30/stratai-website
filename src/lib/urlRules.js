// URL rules from "StratAI 301 Redirect Sheet.xlsx" (tabs: Redirects, New pages, Rules for developer).
//
// How the site handles addresses:
//   - every page address ends with a closing slash (/contact/), see the middleware;
//   - an old address goes straight to its final address in ONE hop, with a 301;
//   - query strings are kept (/knowledge-hub?type=template -> /knowledge-hub/?type=template).
//
// Only the rows that MOVE a page are listed here. The sheet's "slash added" rows need no entry: the closing-slash
// rule in the middleware covers them. Keys are lowercase addresses without the closing slash; targets are final.

import { AUDIT_HREF, SHOW_TEMPLATES } from './nav'

export const REDIRECTS = {
  // The HR AI page moved to a longer address on 2026-12-31 (the old one went live on 2026-12-24)
  '/services/hr-ai': '/services/hr-ai-for-manufacturing/',
  '/about': '/about-us/',
  '/advantage-systems': '/solutions/',
  '/services/ai-transformation-strategy': '/services/ai-strategy-consulting/',
  '/services/crm-sales-intelligence': '/services/zoho-crm-ai/',
  // Removed from the site on 2026-12-02 (no longer a service we show). The CMS rows are untouched, so these two pages are simply not reachable.
  '/services/autonomous-agent-systems': '/services/',
  '/services/knowledge-architecture': '/services/',
}

// Knowledge Hub filter addresses that now have their own page. The filter parameter is dropped, any others are kept.
export const QUERY_REDIRECTS = [
  { path: '/knowledge-hub', key: 'type', value: 'blog', to: '/blog/' },
  { path: '/knowledge-hub', key: 'type', value: 'case-study', to: '/case-studies/' },
]

// Individual Claude Zone solution addresses are not pages of their own; they lead to the Claude Zone list.
export const CLAUDE_SOLUTION_PATH = /^\/claude-solutions\/[^/]+$/

// Addresses the slash rule must leave alone: files (sitemap.xml, robots.txt, images, manifest...), Next.js internals,
// API routes and the share-image route /og.
export function isExempt(pathname) {
  if (pathname.startsWith('/_next/') || pathname.startsWith('/api/')) return true
  if (pathname === '/og' || pathname === '/og/') return true
  return /\.[a-z0-9]+$/i.test(pathname.split('/').pop() || '')
}

export const stripSlash = p => (p === '/' ? '/' : String(p).replace(/\/+$/, ''))

// The five sections of the old /advantage-systems page now have pages of their own. An address with # never reaches the
// server, so it cannot be redirected: links that carry one are rewritten where they are written (the sheet's "Link update" rows).
export const HASH_REDIRECTS = {
  '/advantage-systems': {
    qas: '/solutions/quality-ai/',
    tas: '/solutions/throughput-ai/',
    das: '/solutions/delivery-ai/',
    ras: '/solutions/revenue-ai/',
    pas: '/solutions/procurement-ai/',
  },
}

const SITE_ORIGIN = /^https?:\/\/(?:www\.)?stratai\.io(?=[/?#]|$)/i

// The final address for a link to one of our own pages, so a visitor never goes through a redirect:
// closing slash, lowercase, renamed pages at their new address, #qas-style links on their new pages.
// Links to other sites, mailto:/tel:, plain #anchors and files (images, PDFs) are returned unchanged.
export function finalInternalHref(href) {
  if (typeof href !== 'string') return href
  const origin = (href.match(SITE_ORIGIN) || [''])[0]
  const rest = href.slice(origin.length)
  if (!origin && (!rest.startsWith('/') || rest.startsWith('//'))) return href
  const parts = rest.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/)
  if (!parts) return href
  const path = parts[1] || '/'
  const query = parts[2] || ''
  const hash = parts[3] || ''
  if (isExempt(path)) return href
  const base = origin ? 'https://stratai.io' : ''
  const key = stripSlash(path).toLowerCase()

  const toHash = HASH_REDIRECTS[key]?.[hash.slice(1).toLowerCase()]
  if (toHash) return base + toHash

  const params = new URLSearchParams(query)
  for (const r of QUERY_REDIRECTS) {
    if (key === r.path && params.get(r.key) === r.value) {
      params.delete(r.key)
      const qs = params.toString()
      return base + r.to + (qs ? '?' + qs : '') + hash
    }
  }

  // Templates are hidden (SHOW_TEMPLATES in nav.js): a link to the Templates filter goes to the Knowledge Hub itself, so a reader
  // is not sent through a redirect. Only links shown on pages are rewritten; the redirect sheet rows and the middleware are not touched.
  if (!SHOW_TEMPLATES && key === '/knowledge-hub' && params.get('type') === 'template') {
    params.delete('type')
    const qs = params.toString()
    return base + '/knowledge-hub/' + (qs ? '?' + qs : '') + hash
  }

  if (CLAUDE_SOLUTION_PATH.test(key)) return base + '/claude-solutions/' + query + hash
  const target = REDIRECTS[key] || (key === '/' ? '/' : key + '/')
  return base + target + query + hash
}

// Links in the CMS text that point at a page that has moved or gone, repaired where they are shown (the CMS text itself is not edited).
//  - the old StratIntel form behind the "Run the 5-Layer Domain Test" buttons: the test now lives on this site
//  - pages on other sites that answer 404 today: the link is dropped and the words stay, so a reader never lands on an error page
//  (links to /free-ai-audit/ itself are left alone: that page keeps its address and its visitors, 2026-12-08)
const LINK_SWAPS = [
  [/^https?:\/\/stratintel\.vercel\.app\/f\/94vksi2uheea\/?$/i, '/vendor-domain-test/'],
]
const DEAD_LINKS = [/^https?:\/\/(?:www\.)?energy\.gov\/node\/803376\/?$/i]

// Every <a href> in a piece of HTML from the CMS goes through finalInternalHref. The CMS text itself is not edited.
// A link to our own address written in full (https://stratai.io/contact/) is shown as /contact/, so a visitor stays on the
// site they are on (a preview, or a laptop at an event) instead of being sent to the live site.
export function rewriteInternalLinks(html) {
  if (!html) return html
  let out = String(html)
  out = out.replace(/<a\b[^>]*?\shref\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi, (m, q, url, inner) =>
    DEAD_LINKS.some((re) => re.test(url.trim())) ? inner : m
  )
  // a link whose words are "Book your free AI audit" always goes to the booking form on the free audit page, wherever the article's author pointed it
  // (also "Book your audit": the text repairs in textFixes.js turn that into "Book your free AI audit" after this runs)
  out = out.replace(/(<a\b[^>]*?\shref\s*=\s*)(["'])(.*?)\2([^>]*>)([\s\S]*?)(<\/a>)/gi, (m, pre, q, url, post, inner, end) =>
    /book (?:your|my) (?:free )?(?:ai )?audit/i.test(inner.replace(/<[^>]+>/g, '')) ? `${pre}${q}${AUDIT_HREF}${q}${post}${inner}${end}` : m
  )
  return out.replace(/<a\b[^>]*>/gi, (tag) => {
    const m = tag.match(/(\shref\s*=\s*)(["'])(.*?)\2/i)
    if (!m) return tag
    let href = m[3].trim()
    for (const [from, to] of LINK_SWAPS) {
      if (from.test(href)) {
        href = to
        break
      }
    }
    href = finalInternalHref(href)
    if (/^https:\/\/stratai\.io\//i.test(href)) href = href.slice('https://stratai.io'.length)
    let next = tag.replace(m[0], () => m[1] + m[2] + href + m[2])
    // a page of this site opens in the same tab (a "new tab" is for other sites)
    if (href.startsWith('/') && !href.startsWith('//')) next = next.replace(/\starget\s*=\s*(["'])_blank\1/i, '').replace(/\srel\s*=\s*(["'])[^"']*\1/i, '')
    return next
  })
}

// A target from the database redirects table: make it a final address (closing slash, no second hop).
export function finalTarget(to) {
  if (/^https?:\/\//i.test(to)) return to
  const [pathAndQuery, hash = ''] = String(to).split('#')
  const [path, query = ''] = pathAndQuery.split('?')
  const slashed = path === '' || /\.[a-z0-9]+$/i.test(path.split('/').pop() || '') || path.endsWith('/') ? path || '/' : path + '/'
  return slashed.toLowerCase() + (query ? '?' + query : '') + (hash ? '#' + hash : '')
}
