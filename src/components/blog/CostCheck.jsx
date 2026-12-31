'use client'
import { useState } from 'react'

// "Work out yours" on the AI problem detection post: the yearly cost of one problem that keeps coming back, from the sum in the post.
// Nothing is sent or saved anywhere. The starting numbers are made up (a line drifting for 3 hours at 60 pieces an hour, 20% rejected).
const num = v => { const n = parseFloat(v); return Number.isFinite(n) && n >= 0 ? n : 0 }
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN')

export default function CostCheck() {
  const [v, setV] = useState({ pieces: '36', cost: '250', hours: '1.5', rate: '2000', times: '50' })
  const set = k => e => setV(s => ({ ...s, [k]: e.target.value }))
  const each = num(v.pieces) * num(v.cost) + num(v.hours) * num(v.rate)
  const year = each * num(v.times)
  return (
    <div className="bt-check">
      <b className="bt-check-h">Work out yours</b>
      <div className="bt-check-grid">
        <label>Rejected pieces per incident<input type="number" min="0" step="any" inputMode="decimal" value={v.pieces} onChange={set('pieces')} /></label>
        <label>Cost per piece (₹)<input type="number" min="0" step="any" inputMode="decimal" value={v.cost} onChange={set('cost')} /></label>
        <label>Line hours lost per incident<input type="number" min="0" step="any" inputMode="decimal" value={v.hours} onChange={set('hours')} /></label>
        <label>Line cost per hour (₹)<input type="number" min="0" step="any" inputMode="decimal" value={v.rate} onChange={set('rate')} /></label>
        <label>Incidents per year<input type="number" min="0" step="any" inputMode="decimal" value={v.times} onChange={set('times')} /></label>
      </div>
      <div className="bt-check-out cost" role="status" aria-live="polite">
        <strong>{inr(year)} a year</strong>
        <p>{inr(each)} for each incident.</p>
      </div>
    </div>
  )
}
