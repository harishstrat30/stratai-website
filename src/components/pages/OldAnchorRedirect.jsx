'use client'
import { useEffect } from 'react'
import { HASH_REDIRECTS } from '@/lib/urlRules'

// Old links such as /advantage-systems#qas cannot be redirected by the server: the part after # never reaches it.
// The server sends /advantage-systems to /solutions/ and the browser keeps the #qas on the end, so this sends the
// visitor on to the page that section now has (/solutions/quality-ai/). Part of the redirect sheet's "Link update" rows.
export default function OldAnchorRedirect() {
  useEffect(() => {
    const to = HASH_REDIRECTS['/advantage-systems'][window.location.hash.slice(1).toLowerCase()]
    if (to) window.location.replace(to)
  }, [])
  return null
}
