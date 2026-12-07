// Render-time repairs for text that comes from the CMS database.
// The stored text is NOT edited (the database is shared with the live site); these run each time a post or case study
// is rendered, so they are local, reversible and easy to switch off.

const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'", nbsp: ' ' }
const decodeOnce = s => s.replace(/&(amp|lt|gt|quot|apos|#39|nbsp);/g, (m, k) => ENTITY[k])

// A body saved with its HTML escaped twice shows its own tags as words (the OEM supplier post: "&lt;aside class=...").
// Only a body that has almost no real block tags and many escaped ones is touched; two passes of entity decoding turn it back into markup.
export function repairEscapedHtml(html = '') {
  const block = '(?:p|h2|h3|div|table|ul|ol|aside)\\b'
  const real = (html.match(new RegExp('<' + block, 'gi')) || []).length
  const escaped = (html.match(new RegExp('&amp;lt;' + block, 'gi')) || []).length
  if (escaped < 5 || real > 2) return html
  return decodeOnce(decodeOnce(html))
}

// US spellings that leak into a house style that is British everywhere else ("organisation", "utilisation", "behaviour").
// Case-preserving; word-forms only, so names such as "Organization" inside a longer proper noun are rare and reviewed by diff.
const UK_SPELLING = [
  [/\b([Oo])rganiz(ation|ations|ational|ationally|e|es|ed|ing)\b/g, '$1rganis$2'],
  [/\b([Uu])tiliz(ation|ations|e|es|ed|ing)\b/g, '$1tilis$2'],
  [/\b([Rr])ecogniz(e|es|ed|ing|able)\b/g, '$1ecognis$2'],
  [/\b([Dd])igitiz(ation|e|es|ed|ing)\b/g, '$1igitis$2'],
  [/\b([Aa])nalyz(e|es|ed|ing)\b/g, '$1nalys$2'],
  [/\b([Bb])ehavior(s|al|ally)?\b/g, '$1ehaviour$2'],
  [/\b([Pp])ersonaliz(e|es|ed|ing|ation|ations)\b/g, '$1ersonalis$2'],
  [/\b([Cc])ustomiz(e|es|ed|ing|ation|ations)\b/g, '$1ustomis$2'],
  [/\b([Oo])ptimiz(e|es|ed|ing|ation|ations)\b/g, '$1ptimis$2'],
  [/\b([Cc])atalog(s)?\b/g, '$1atalogue$2'],
]

// The partner title is "Anthropic Registered Partner" (not "official", not "member of the Claude Partner Network"). Stored wordings are
// rewritten when shown; the programme's own name ("launched the Claude Partner Network in March 2026") is left as it is.
// Also used on the JSON-LD of a page (lib/schema.js), so the structured data says the same as the text.
export function partnerTitle(text = '') {
  let t = String(text)
  t = t.replace(/\b([Aa])n? (?:official )?member of the Anthropic Claude Partner Network\b/g, (m, a) => `${a}n Anthropic Registered Partner`)
  t = t.replace(/\b(?:[Oo]fficial )?[Mm]ember of the Anthropic Claude Partner Network\b/g, 'Anthropic Registered Partner')
  t = t.replace(/\b(?:[Oo]fficial )?Anthropic Claude Partner Network [Mm]ember\b/g, 'Anthropic Registered Partner')
  t = t.replace(/\b(?:[Oo]fficial )?Anthropic Claude Partner\b(?! Network)/g, 'Anthropic Registered Partner')
  t = t.replace(/\b([Ff]irst )Claude Partner Network members\b/g, '$1Registered Partners')
  t = t.replace(/\b([Ff]irst )Claude Partners\b/g, '$1Registered Partners')
  // the stored "official / registered partner" sentences, in their three wordings, become the one partner title
  t = t.replace(/We are an Official Registered Claude Partner and (?:Official Registered )?Anthropic Partner\b/g, 'We are an Anthropic Registered Partner')
  t = t.replace(/Official Registered Claude Partner and (?:Official Registered )?Anthropic Partner\b/g, 'Anthropic Registered Partner')
  return t
}

// Text-level repairs, applied to words only (never to tags, attributes, code or quotations).
export function polishText(text = '') {
  let t = String(text)
  // a spaced hyphen used as a dash -> the em dash the rest of the site uses; a number on both sides ("3 - 5") is a range and stays
  t = t.replace(/([A-Za-z0-9’”)\]%]) - ([A-Za-z0-9“‘(\[])/g, (m, a, b) => (/\d/.test(a) && /\d/.test(b) ? m : `${a} — ${b}`))
  t = t.replace(/\b([Uu])secases\b/g, '$1se cases')
  t = t.replace(/\b([Ss])hopfloor\b/g, '$1hop floor')
  t = partnerTitle(t)
  // "first cohort" is a claim we cannot show (style sheet: no "first cohort")
  t = t.replace(/StratAI is among that first cohort/g, 'StratAI is one of them')
  // one founder name and one call to action, also in text that comes from the database
  t = t.replace(/Harish Kumaar A\b(?!nandaraj)/g, 'Harish Kumaar Anandaraj')
  t = t.replace(/\bBook your audit\b/g, 'Book your free AI audit')
  // no emoji in running text or headings (the site uses numerals and plain labels)
  t = t.replace(/[\u{1F300}-\u{1FAFF}⚡✨️]\s?/gu, '')
  t = t.replace(/\b([Ii])mplementor(s?)\b/g, '$1mplementer$2')
  // a straight apostrophe inside a word becomes the typographic one the site uses everywhere else (don't -> don’t)
  t = t.replace(/([A-Za-z])'([A-Za-z])/g, '$1’$2')
  // a phrase in straight single quotes ('AI Consulting') -> curly quotes
  t = t.replace(/(^|[\s(])'([A-Za-z][^'’\n]{0,60}?)'(?=[\s.,;:!?)]|$)/g, '$1‘$2’')
  // model versions go out of date within months: name the model family, not a number ("Claude Sonnet 4.6" -> "Claude Sonnet")
  t = t.replace(/\bClaude (Sonnet|Opus|Haiku) \d(?:\.\d)?\b/g, 'Claude $1')
  t = t.replace(/Claude 4 is here\.\s*Computer use is in production\.\s*The MCP ecosystem is expanding\./, 'Computer use is in production and the MCP ecosystem is expanding.')
  for (const [re, to] of UK_SPELLING) t = t.replace(re, to)
  return t
}

// Quotations stay word for word, and code stays code.
const KEEP = /^<\s*(\/?)\s*(script|style|code|pre|blockquote)\b/i
function mapText(html, fn) {
  let depth = 0
  return String(html).split(/(<[^>]*>)/).map((part, i) => {
    if (i % 2 === 1) {
      const m = KEEP.exec(part)
      if (m) depth = m[1] ? Math.max(0, depth - 1) : depth + 1
      return part
    }
    return depth ? part : fn(part)
  }).join('')
}

// A cross-link written as a sentence can start in lower case after a full stop ("...right. <a>the complete guide to...</a>").
const capitaliseLinkStarts = html => html.replace(/([.!?]["”’)]*\s+)(<a\b[^>]*>)([a-z])/g, (m, lead, tag, ch) => lead + tag + ch.toUpperCase())

export const polishHtml = html => capitaliseLinkStarts(mapText(html, polishText))
