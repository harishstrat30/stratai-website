'use client'
import { useEffect, useState } from 'react'
import { PHONE_TEL, WHATSAPP } from './content'
import { AUDIT_HREF } from '@/lib/nav'

// Sticky call-to-action bar for phones (under 768px): it appears once the hero has scrolled out of view.
export default function MobileCta() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = document.getElementById('sv-hero')
    if (!hero || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    io.observe(hero)
    return () => io.disconnect()
  }, [])
  return (
    <div className={'sv-sticky' + (show ? ' show' : '')} role="complementary" aria-label="Book your free AI audit">
      <a href={AUDIT_HREF} className="sp-btn audit-btn">Book your free AI audit</a>
      <a href={WHATSAPP} className="sv-sbtn" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href={PHONE_TEL} className="sv-sbtn">Call</a>
    </div>
  )
}
