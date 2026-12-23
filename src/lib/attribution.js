// Browser side. Remembers, for the length of one visit (sessionStorage: gone when the tab closes, no cookie), where the visitor
// came from, so the "Book your free AI audit" forms can tell the CRM which page led to the request:
//   landing   the first page of the visit (with its ?utm_... tags, if the visitor arrived through a tagged link)
//   referrer  the outside site they came from (Google, LinkedIn, ...), if any
//   prev      the page on this site they were on just before the page they are on now (e.g. a service page whose button
//             opened the free-audit page)
//   utm       source / medium / campaign / term / content from a tagged link; a newer tagged link replaces an older one
const KEY = 'stratai_attr'
const clean = v => String(v ?? '').replace(/[\u0000-\u001F]/g, ' ').trim().slice(0, 100)

export function trackPage() {
  try {
    const { origin, pathname, search, host } = window.location
    const a = JSON.parse(window.sessionStorage.getItem(KEY) || 'null') || {}
    const q = new URLSearchParams(search)
    const utm = {}
    for (const k of ['source', 'medium', 'campaign', 'term', 'content']) {
      const v = q.get('utm_' + k)
      if (v) utm[k] = clean(v)
    }
    if (Object.keys(utm).length) a.utm = utm
    if (!a.landing) {
      a.landing = (origin + pathname + search).slice(0, 450)
      try {
        const r = new URL(document.referrer)
        if (r.host !== host && /^https?:$/.test(r.protocol)) a.referrer = document.referrer.slice(0, 450)
      } catch { /* no referrer */ }
    }
    if (a.cur && a.cur !== pathname) a.prev = a.cur
    a.cur = pathname
    window.sessionStorage.setItem(KEY, JSON.stringify(a))
  } catch { /* private mode or storage blocked: the form still works, the CRM just gets the page address */ }
}

export function readAttribution() {
  try {
    const a = JSON.parse(window.sessionStorage.getItem(KEY) || 'null') || {}
    return { landing: a.landing || '', referrer: a.referrer || '', prev: a.prev || '', utm: a.utm || {} }
  } catch {
    return { landing: '', referrer: '', prev: '', utm: {} }
  }
}
