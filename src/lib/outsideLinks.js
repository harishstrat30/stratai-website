// The site does not link out to other people's websites (decided 2026-12-24: "remove the links to other websites").
// A source, a study or an article is still NAMED in the text, but as plain words, not a link.
// Kept on purpose: our own site and handbook, and the company's own channels (WhatsApp, LinkedIn, Instagram, YouTube, the Google Maps listing).
const KEEP_HOSTS = ['stratai.io', 'handbook.stratai.io', 'wa.me', 'linkedin.com', 'instagram.com', 'youtube.com', 'youtu.be', 'share.google', 'localhost']

export function isOutsideLink(url) {
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url.trim())) return false
  let host = ''
  try { host = new URL(url.trim()).hostname.toLowerCase().replace(/^www\./, '') } catch { return false }
  return !KEEP_HOSTS.some(h => host === h || host.endsWith('.' + h))
}

// <a href="https://other-site">text</a>  ->  text   (CMS article HTML; every other link is left exactly as it was)
export function stripOutsideLinksHtml(html = '') {
  return html.replace(/<a\b([^>]*?)\shref=(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi, (m, _a, _q, href, _b, inner) => (isOutsideLink(href.replace(/&amp;/g, '&')) ? inner : m))
}
