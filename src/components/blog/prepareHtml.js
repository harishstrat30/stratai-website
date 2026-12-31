// Prepares a CMS post's HTML for the new blog template.
// The HTML comes from our own CMS (same source the old page rendered with dangerouslySetInnerHTML).
//  - drops <h1> (the template's hero already shows the title) and the in-body byline (the hero shows the author)
//  - rewrites links to our own pages to their final address (see rewriteInternalLinks)
//  - wraps every table so it can scroll sideways on small screens and gets the template's table look
//  - gives every <h2> an id and returns the list for the "On this page" menu
//  - says whether the HTML already contains its own FAQ section (so the structured FAQs are not shown twice)
//  - repairs text faults stored in the CMS without editing the CMS (src/lib/textFixes.js)

import { rewriteInternalLinks } from '@/lib/urlRules'
import { stripOutsideLinksHtml } from '@/lib/outsideLinks'
import { repairEscapedHtml, polishHtml } from '@/lib/textFixes'
import { isOptimisable, optimisedUrl, optimisedSrcSet } from '@/lib/imageUrl'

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
  [/var\(--accent\)/g, 'var(--orange)'],   // --accent was never defined, so the button lost its background
  // stray greens, blues, greys and pale tints from old pastes go to the matching palette token (the colour-coding stays, the shade is the site's)
  [/#1a7a3a\b/gi, 'var(--ok)'],
  [/#1a5276\b/gi, 'var(--info-ink)'],
  [/#666666\b|#666\b|rgb\(\s*102,\s*102,\s*102\s*\)/gi, 'var(--text2)'],
  [/rgba\(\s*255,\s*85,\s*0,\s*([\d.]+)\s*\)/gi, 'rgba(253,105,7,$1)'],     // the old orange tint, as the brand orange
  [/rgba\(\s*34,\s*197,\s*94,\s*([\d.]+)\s*\)/gi, 'rgba(22,101,52,$1)'],     // pale green tint, as the palette green
  [/#eaf5ee\b/gi, 'var(--ok-bg)'],
  [/#ebf5fb\b/gi, 'var(--info-bg)'],
  [/#fdf0ea\b|#fff8f0\b|#fdf5e6\b/gi, 'var(--orange-light)'],
  [/#ededea\b|#f5f5f3\b|#f7f7f5\b|#f8f4f1\b/gi, 'var(--bg2)'],
]
// No text in an article is smaller than 12px: some posts were saved with labels at 9, 10 or 11px (or 0.7rem), too small to read on a phone.
const FONT_FLOOR = s => s
  .replace(/font-size:\s*(\d+(?:\.\d+)?)px/gi, (m, n) => (parseFloat(n) < 12 ? 'font-size:12px' : m))
  .replace(/font-size:\s*(\d*\.?\d+)rem/gi, (m, n) => (parseFloat(n) < 0.75 ? 'font-size:0.75rem' : m))
// Text colours that were too pale to read (WCAG AA wants 4.5:1): orange text becomes the darker "ink" orange (it stays the full orange
// inside dark boxes, see .bt-body [style*="--bg-dark"]), white text on an orange cell becomes black like the site's orange buttons,
// and the red used for crosses is darkened. Backgrounds, borders and gradient text are left alone.
const CONTRAST = s => {
  let out = s.replace(/(^|;)(\s*)color:\s*var\(--orange\)/gi, '$1$2color:var(--orange-ink)')
  if (/(^|;)\s*background:\s*var\(--orange\)\s*(;|$)/i.test(out)) out = out.replace(/(^|;)(\s*)color:\s*(?:#fff(?:fff)?|white)\b/gi, '$1$2color:var(--on-orange)')
  return out
    .replace(/(^|;)(\s*)color:\s*var\(--danger\)/gi, '$1$2color:#B91C1C')
    .replace(/(^|;)(\s*)color:\s*#0891b2\b/gi, '$1$2color:#0E7490')            // cyan labels
    .replace(/(^|;)(\s*)color:\s*#(?:16a34a|15803d)\b/gi, '$1$2color:#166534')  // green labels
}
// A few table headers were saved with white text and a background that was lost in an earlier paste (empty "background-image: ;" settings),
// so the white text sat on the pale table. They get the dark background they were meant to have.
const darkHeaderFix = s => (/(^|;)\s*color:\s*(?:#fff(?:fff)?|white|rgb\(255,\s*255,\s*255\))/i.test(s) && !/background(?:-color)?:\s*[^;\s]/i.test(s) ? s.replace(/\s*$/, ';') + 'background:var(--bg-dark)' : s)
const cleanEmpty = s => s.replace(/(?:^|;)\s*[a-z-]+:\s*(?=;|$)/gi, '').replace(/^\s*;\s*/, '')
// Call-to-action links saved as small mono "pills" (12px letter-spaced mono, fully round) are redrawn as the site's one button:
// Inter 15px / 600, 13px 24px padding, the button radius. Colours and the rest of the inline style are kept.
const BUTTON_PROPS = /^(?:font-family|font-size|font-weight|letter-spacing|text-transform|padding|line-height|border-radius)\s*:/i
const normaliseButtons = html => html.replace(/<a\b([^>]*?)\sstyle="([^"]*)"/gi, (m, pre, s) => {
  if (!(/font-family:\s*var\(--font-mono\)/i.test(s) && /border-radius:\s*9{4}px/i.test(s) && /display:\s*inline-block/i.test(s))) return m
  const keep = s.split(';').map(x => x.trim()).filter(x => x && !BUTTON_PROPS.test(x))
  return `<a${pre} style="${keep.join(';')};font-family:var(--font-body);font-size:var(--fs-card);font-weight:600;line-height:1.2;padding:13px 24px;border-radius:var(--r-btn)"`
})
export const harmonizeStyles = html => normaliseButtons(html.replace(/\sstyle="([^"]*)"/gi, (m, s) => ` style="${FONT_FLOOR(CONTRAST(STYLE_MAP.reduce((acc, [re, to]) => acc.replace(re, to), s)))}"`)
  .replace(/<th\b([^>]*?)\sstyle="([^"]*)"/gi, (m, pre, s) => `<th${pre} style="${darkHeaderFix(cleanEmpty(s))}"`))

// Diagrams drawn as inline <svg> shrink with the screen, so on a phone their labels became about 5px. Each one is wrapped so it keeps a readable
// minimum width and scrolls sideways on small screens (the .bt-svgwrap rules), and labels set below 13px inside it are raised to 13px (about 12px once the diagram is scaled to the column).
const SVG_FLOOR = svg => svg
  .replace(/font:(\s*(?:\d+\s+)?)(\d+(?:\.\d+)?)px/gi, (m, pre, n) => (parseFloat(n) < 13 ? `font:${pre}13px` : m))
  .replace(/font-size:\s*(\d+(?:\.\d+)?)px/gi, (m, n) => (parseFloat(n) < 13 ? 'font-size:13px' : m))
  .replace(/font-size="(\d+(?:\.\d+)?)"/gi, (m, n) => (parseFloat(n) < 13 ? 'font-size="13"' : m))
const wrapSvgs = html => html.replace(/<svg\b[\s\S]*?<\/svg>/gi, svg => `<div class="bt-svgwrap">${SVG_FLOOR(svg)}</div>`)

// Pictures inside the article text: ours go through the image optimiser (resized WebP instead of a 1 to 2 MB PNG), every picture loads lazily,
// and a picture whose file no longer exists is removed instead of leaving a broken-image box (two posts point at files that were replaced).
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const optimiseImages = html => html.replace(/<img\b[^>]*>/gi, tag => {
  let out = tag
  const m = tag.match(/\ssrc="([^"]+)"/i)
  if (m && !/\ssrcset=/i.test(tag)) {
    const src = m[1].replace(/&amp;/g, '&')
    if (isOptimisable(src)) out = out.replace(m[0], ` src="${attr(optimisedUrl(src))}" srcset="${attr(optimisedSrcSet(src))}" sizes="(max-width: 800px) 100vw, 760px"`)
  }
  if (!/\sloading=/i.test(out)) out = out.replace(/^<img\b/i, '<img loading="lazy" decoding="async"')
  if (!/\sonerror=/i.test(out)) out = out.replace(/^<img\b/i, '<img onerror="this.remove()"')
  return out
})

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
  html = stripOutsideLinksHtml(html)   // links to other people's websites become plain text
  // text repairs (lower-case link sentences, "usecases", spaced hyphens, US spellings) — words only, never tags or quotes
  html = polishHtml(html)
  html = optimiseImages(html)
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
