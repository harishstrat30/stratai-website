// Prepares a CMS post's HTML for the new blog template.
// The HTML comes from our own CMS (same source the old page rendered with dangerouslySetInnerHTML).
//  - drops <h1> (the template's hero already shows the title) and the in-body byline (the hero shows the author)
//  - rewrites links to our own pages to their final address (see rewriteInternalLinks)
//  - wraps every table so it can scroll sideways on small screens and gets the template's table look
//  - gives every <h2> an id and returns the list for the "On this page" menu
//  - says whether the HTML already contains its own FAQ section (so the structured FAQs are not shown twice)
//  - repairs text faults stored in the CMS without editing the CMS (src/lib/textFixes.js)

import { rewriteInternalLinks } from '@/lib/urlRules'
import { repairEscapedHtml, polishHtml } from '@/lib/textFixes'

const stripTags = s => s.replace(/<[^>]+>/g, '')
const decode = s => s
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&#8217;/g, '’').replace(/&#8211;/g, '–')
const slugify = s => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'section'

const norm = s => decode(stripTags(s)).replace(/\s+/g, ' ').trim().toLowerCase()

// Some posts carry hard-coded colours in inline styles. The old brand orange, the light-orange tint,
// the assorted greys and the undefined --text1 are mapped onto the site's own colours, so every post matches the theme.
// The purple / blue / green used to colour-code categories in a few posts are left alone on purpose.
const STYLE_MAP = [
  [/#e8571a/gi, 'var(--orange)'],
  [/#fd[f0]1?[ea]a\b/gi, 'var(--orange-light)'],
  [/#d9d9d6|#cccccc|#ccc\b|#ddd\b|rgb\(204,\s*204,\s*204\)/gi, 'var(--border)'],
  [/#1a1a1a/gi, 'var(--bg-dark)'],
  [/#c0392b/gi, 'var(--danger)'],
  [/var\(--text1\)/g, 'var(--text)'],
]
// No text in an article is smaller than 12px: some posts were saved with labels at 9, 10 or 11px (or 0.7rem), too small to read on a phone.
const FONT_FLOOR = s => s
  .replace(/font-size:\s*(\d+(?:\.\d+)?)px/gi, (m, n) => (parseFloat(n) < 12 ? 'font-size:12px' : m))
  .replace(/font-size:\s*(\d*\.?\d+)rem/gi, (m, n) => (parseFloat(n) < 0.75 ? 'font-size:0.75rem' : m))
export const harmonizeStyles = html => html.replace(/\sstyle="([^"]*)"/gi, (m, s) => ` style="${FONT_FLOOR(STYLE_MAP.reduce((acc, [re, to]) => acc.replace(re, to), s))}"`)

// Diagrams drawn as inline <svg> shrink with the screen, so on a phone their labels became about 5px. Each one is wrapped so it keeps a readable
// minimum width and scrolls sideways on small screens (the .bt-svgwrap rules), and labels set below 13px inside it are raised to 13px (about 12px once the diagram is scaled to the column).
const SVG_FLOOR = svg => svg
  .replace(/font:(\s*(?:\d+\s+)?)(\d+(?:\.\d+)?)px/gi, (m, pre, n) => (parseFloat(n) < 13 ? `font:${pre}13px` : m))
  .replace(/font-size:\s*(\d+(?:\.\d+)?)px/gi, (m, n) => (parseFloat(n) < 13 ? 'font-size:13px' : m))
  .replace(/font-size="(\d+(?:\.\d+)?)"/gi, (m, n) => (parseFloat(n) < 13 ? 'font-size="13"' : m))
const wrapSvgs = html => html.replace(/<svg\b[\s\S]*?<\/svg>/gi, svg => `<div class="bt-svgwrap">${SVG_FLOOR(svg)}</div>`)

export function prepareArticleHtml(raw = '', { intro = '' } = {}) {
  // a body that was saved with its tags escaped twice is turned back into markup before anything else reads it
  let html = repairEscapedHtml(String(raw))

  html = html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi, '')
  html = html.replace(/<p\b[^>]*class="[^"]*\bbyline\b[^"]*"[^>]*>[\s\S]*?<\/p>/gi, '')

  // the hero already shows the intro, so an identical standfirst/lead paragraph at the top of the body is dropped
  const key = norm(intro).slice(0, 60)
  if (key.length >= 30) {
    html = html.replace(/<p\b[^>]*class="[^"]*\b(?:standfirst|lead)\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i, (m, inner) => (norm(inner).startsWith(key) ? '' : m))
  }

  html = harmonizeStyles(html)
  html = wrapSvgs(html)
  // links to our own pages go straight to the final address (closing slash, renamed pages), without editing the CMS text
  html = rewriteInternalLinks(html)
  // text repairs (lower-case link sentences, "usecases", spaced hyphens, US spellings) — words only, never tags or quotes
  html = polishHtml(html)
  html = html.replace(/<table\b[^>]*>/gi, '<div class="bt-tablewrap"><table class="bt-table">').replace(/<\/table>/gi, '</table></div>')

  const toc = []
  const used = new Set()
  html = html.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (m, attrs, inner) => {
    const label = decode(stripTags(inner)).replace(/\s+/g, ' ').trim()
    if (!label) return m
    let id = slugify(label), n = 2
    while (used.has(id)) id = `${slugify(label)}-${n++}`
    used.add(id)
    // the "Direct answer" heading sits inside the answer box, it is not a section of its own
    if (!/^direct answer\b/i.test(label)) toc.push({ id, label })
    const cleaned = attrs.replace(/\sid="[^"]*"/i, '')
    return `<h2${cleaned} id="${id}">${inner}</h2>`
  })

  const hasFaq = /class="[^"]*\bfaq-item\b/i.test(html) || toc.some(t => /^(frequently asked questions|faqs?\b)/i.test(t.label))
  const hasCta = /class="[^"]*\bcta-block\b/i.test(html)
  return { html, toc, hasFaq, hasCta }
}
