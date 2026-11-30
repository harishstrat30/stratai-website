import { NextResponse } from 'next/server'
import { REDIRECTS, QUERY_REDIRECTS, CLAUDE_SOLUTION_PATH, isExempt, stripSlash, finalTarget } from '@/lib/urlRules'

// Redirects from the database are cached for 60 seconds to avoid a DB call on every request
let redirectCache = null
let cacheTime = 0
const CACHE_TTL = 60_000

async function getRedirects() {
  const now = Date.now()
  if (redirectCache && now - cacheTime < CACHE_TTL) return redirectCache

  try {
    const res = await fetch(
      'https://cinlfqmiiabwmeunowol.supabase.co/rest/v1/redirects?is_active=eq.true&select=from_path,to_path,status_code',
      {
        headers: {
          apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpbmxmcW1paWFid21ldW5vd29sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ0OTcwNzYsImV4cCI6MjA5MDA3MzA3Nn0.MP4Tn7lgqCEoOic7TabvAak9VYKdS_WtWu7M1G2AgSg',
          'Content-Type': 'application/json',
        },
        next: { revalidate: 60 },
      }
    )
    if (res.ok) {
      redirectCache = await res.json()
      cacheTime = now
    }
  } catch {}

  return redirectCache || []
}

// One 301 to the final address. `params` are the query parameters to keep; a query inside `to` is added to them.
function permanent(request, to, params) {
  if (/^https?:\/\//i.test(to)) return NextResponse.redirect(to, 301)
  const [path, embedded = ''] = to.split('?')
  const search = new URLSearchParams(params)
  new URLSearchParams(embedded).forEach((v, k) => search.set(k, v))
  const qs = search.toString()
  // A plain URL keeps the closing slash (request.nextUrl would drop it while Next's own slash redirect is switched off)
  return NextResponse.redirect(new URL(path + (qs ? '?' + qs : ''), request.url), 301)
}

export async function middleware(request) {
  const { pathname, searchParams } = request.nextUrl
  if (isExempt(pathname)) return NextResponse.next()

  const key = stripSlash(pathname).toLowerCase()

  // 1. Knowledge Hub filter addresses that have a page of their own
  for (const r of QUERY_REDIRECTS) {
    if (key === r.path && searchParams.get(r.key) === r.value) {
      const keep = new URLSearchParams(searchParams)
      keep.delete(r.key)
      return permanent(request, r.to, keep)
    }
  }

  // 2. Renamed pages (the sheet's "301" rows that move a page)
  if (REDIRECTS[key]) return permanent(request, REDIRECTS[key], searchParams)

  // 3. Claude Zone solution addresses lead to the list
  if (CLAUDE_SOLUTION_PATH.test(key)) return permanent(request, '/claude-solutions/', searchParams)

  // 4. Redirects entered in the database, sent straight to their final address
  const match = (await getRedirects()).find(r => stripSlash(r.from_path).toLowerCase() === key)
  if (match) return permanent(request, finalTarget(match.to_path), searchParams)

  // 5. Closing slash and lowercase on every page address
  const wanted = key === '/' ? '/' : key + '/'
  if (pathname !== wanted) return permanent(request, wanted, searchParams)

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
}
