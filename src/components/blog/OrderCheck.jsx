'use client'
import { useState } from 'react'

// "Check one order now" on the late work order post: the hand check from the post as four numbers. Nothing is sent or saved anywhere.
const num = v => { const n = parseFloat(v); return Number.isFinite(n) && n >= 0 ? n : 0 }

export default function OrderCheck() {
  const [v, setV] = useState({ days: '4', perDay: '8', ahead: '14', work: '24' })
  const set = k => e => setV(s => ({ ...s, [k]: e.target.value }))
  const capacity = num(v.days) * num(v.perDay)
  const needed = num(v.ahead) + num(v.work)
  const gap = needed - capacity
  const late = gap > 0
  const fmt = n => (Math.round(n * 10) / 10).toLocaleString('en-IN')
  return (
    <div className="bt-check">
      <b className="bt-check-h">Check one order now</b>
      <div className="bt-check-grid">
        <label>Working days until the promise date<input type="number" min="0" step="any" inputMode="decimal" value={v.days} onChange={set('days')} /></label>
        <label>Hours the section runs each day<input type="number" min="0" step="any" inputMode="decimal" value={v.perDay} onChange={set('perDay')} /></label>
        <label>Hours of other orders ahead<input type="number" min="0" step="any" inputMode="decimal" value={v.ahead} onChange={set('ahead')} /></label>
        <label>Hours of work left on this order<input type="number" min="0" step="any" inputMode="decimal" value={v.work} onChange={set('work')} /></label>
      </div>
      <div className={'bt-check-out' + (late ? ' late' : ' ok')} role="status" aria-live="polite">
        <strong>{late ? `${fmt(gap)} hours short` : 'Fits before the date'}</strong>
        <p>{late
          ? 'This order is at risk today. Add hours, change the sequence or call the customer now.'
          : `The section has ${fmt(capacity)} hours and this order needs ${fmt(needed)}, so there are ${fmt(-gap)} to spare. Check again when anything changes.`}</p>
      </div>
    </div>
  )
}
