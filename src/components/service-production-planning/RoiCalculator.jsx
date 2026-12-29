'use client'
import { useState } from 'react'
import { ROI } from './content'
import { AUDIT_HREF } from '@/lib/nav'

// The "What is the ROI of moving from manual scheduling to AI?" calculator: what manual planning costs a year =
// hours replanning a day x staff cost per hour x working days + late orders a month x 12 x cost of each late order.
// It shows what the problem costs today, not a saving; the audit works out how much of it is recoverable (the page says so next to it).
const inr = n => `₹${Math.round(n).toLocaleString('en-IN')}`

export default function RoiCalculator() {
  const [v, setV] = useState(() => Object.fromEntries(ROI.fields.map(([k, , def]) => [k, String(def)])))
  const n = k => Math.max(0, Number(v[k]) || 0)
  const replanning = n('hours') * n('rate') * ROI.days
  const late = n('late') * 12 * n('cost')
  return (
    <div className="pp-roi-card">
      <div className="pp-roi-grid">
        {ROI.fields.map(([k, label, , min, max, step]) => (
          <div className="pp-roi-f" key={k}>
            <label htmlFor={`pp-roi-${k}`}>{label}</label>
            <input id={`pp-roi-${k}`} type="number" inputMode="decimal" min={min} max={max} step={step} value={v[k]} onChange={e => setV(s => ({ ...s, [k]: e.target.value }))} />
          </div>
        ))}
      </div>
      <div className="pp-roi-out" aria-live="polite">
        <p>{ROI.resultLabel}</p>
        <strong>{inr(replanning + late)} a year</strong>
        <small>{inr(replanning)} replanning + {inr(late)} late orders, at {ROI.days} working days</small>
      </div>
      <a href={AUDIT_HREF} className="sp-btn pp-roi-btn">{ROI.button}</a>
    </div>
  )
}
