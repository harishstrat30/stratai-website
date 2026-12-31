'use client'
import { useState } from 'react'
import { COST } from './content'
import { AUDIT_HREF } from '@/lib/nav'

// "What is a stuck AI pilot costing you?": cost so far = months stuck x (fees + team time + the saving you are missing).
// It shows what the delay has cost, split into money spent and savings missed; nothing is sent or saved anywhere.
const inr = n => `₹${Math.round(n).toLocaleString('en-IN')}`

export default function StuckCost() {
  const [v, setV] = useState(() => Object.fromEntries(COST.fields.map(([k, , def]) => [k, String(def)])))
  const n = k => Math.max(0, Number(v[k]) || 0)
  const spent = n('months') * (n('fees') + n('team'))
  const missed = n('months') * n('saving')
  return (
    <div className="pp-roi-card">
      <div className="pp-roi-grid">
        {COST.fields.map(([k, label, , min, max, step]) => (
          <div className="pp-roi-f" key={k}>
            <label htmlFor={`pd-cost-${k}`}>{label}</label>
            <input id={`pd-cost-${k}`} type="number" inputMode="decimal" min={min} max={max} step={step} value={v[k]} onChange={e => setV(s => ({ ...s, [k]: e.target.value }))} />
          </div>
        ))}
      </div>
      <div className="pp-roi-out" aria-live="polite">
        <p>{COST.resultLabel}</p>
        <strong>{inr(spent + missed)}</strong>
        <small>{inr(spent)} spent + {inr(missed)} savings missed</small>
      </div>
      <a href={AUDIT_HREF} className="sp-btn pp-roi-btn">{COST.button}</a>
    </div>
  )
}
