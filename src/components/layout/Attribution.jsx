'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { trackPage } from '@/lib/attribution'

// Draws nothing. On every page (and every move between pages) it notes where the visit started and which page the visitor
// came from, so a free-audit request can tell the CRM which page led to it. See src/lib/attribution.js.
export default function Attribution() {
  const pathname = usePathname()
  useEffect(() => { trackPage() }, [pathname])
  return null
}
