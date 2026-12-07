'use client'
import { useEffect, useRef } from 'react'

// The black hero backdrop from the live home page (src/components/sections/HeroSection.jsx): a faint orange grid,
// 60 drifting white dots joined by thin orange lines, a slow scan band, a dark vignette at the edges and a soft orange glow.
// It sits behind the hero content and ignores the mouse. With "reduce motion" switched on it draws one still frame.
export default function HeroBackdrop() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, t = 0

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()
    // the hero changes height with the screen width and the form state, so follow the box itself, not just the window
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    ro?.observe(canvas)

    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.4, o: Math.random() * 0.4 + 0.1,
    }))

    const draw = () => {
      t += 0.007
      const { width: w, height: h } = canvas
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(253,105,7,0.07)'; ctx.lineWidth = 0.5
      for (let c = 0; c <= 12; c++) {
        ctx.beginPath(); ctx.moveTo((c / 12) * w, 0); ctx.lineTo((c / 12) * w, h); ctx.stroke()
      }
      for (let r = 0; r <= 7; r++) {
        ctx.beginPath(); ctx.moveTo(0, (r / 7) * h); ctx.lineTo(w, (r / 7) * h); ctx.stroke()
      }
      pts.forEach(p => {
        if (!still) { p.x += p.vx; p.y += p.vy }
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${p.o})`; ctx.fill()
        pts.forEach(p2 => {
          const d = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (d < 110) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(253,105,7,${(1 - d / 110) * 0.1})`; ctx.lineWidth = 0.5; ctx.stroke()
          }
        })
      })
      const sy = (Math.sin(t * 0.3) * 0.5 + 0.5) * h
      const sg = ctx.createLinearGradient(0, sy - 50, 0, sy + 50)
      sg.addColorStop(0, 'transparent'); sg.addColorStop(0.5, 'rgba(253,105,7,0.05)'); sg.addColorStop(1, 'transparent')
      ctx.fillStyle = sg; ctx.fillRect(0, sy - 50, w, 100)
      if (!still) raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); ro?.disconnect() }
  }, [])

  return (
    <div className="hp-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="hp-backdrop-vignette" />
      <div className="hp-backdrop-glow" />
    </div>
  )
}
