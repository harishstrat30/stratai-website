'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Wide tables sit in a scrolling box on phones. This marks each box with data-fade-l / data-fade-r while there is more to scroll in that
// direction, and globals.css turns those marks into a faded edge and a "Swipe" caption. Nothing is added to the page's markup.
const SEL = '.csd-tablewrap,.bt-tablewrap,.bt-svgwrap,.mk-cmp-wrap,.sv-vendor-wrap,.sp-table'

function mark(el) {
  const max = el.scrollWidth - el.clientWidth
  el.dataset.fadeR = max > 2 && el.scrollLeft < max - 2 ? '1' : '0'
  el.dataset.fadeL = max > 2 && el.scrollLeft > 2 ? '1' : '0'
}

export default function ScrollCue() {
  const path = usePathname()
  useEffect(() => {
    const all = () => document.querySelectorAll(SEL).forEach(mark)
    // diagrams are drawn in the middle of a wider box: open them centred, so the part that matters is on screen
    document.querySelectorAll('.bt-svgwrap').forEach(el => { if (!el.dataset.centred) { el.dataset.centred = '1'; el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2) } })
    all()
    const late = setTimeout(all, 600) // tables inside article text appear a moment after the route changes
    const onScroll = e => { if (e.target?.matches?.(SEL)) mark(e.target) }
    document.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', all)
    return () => {
      clearTimeout(late)
      document.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', all)
    }
  }, [path])
  return null
}
