'use client'
import { useState } from 'react'
import { AUDIT_HREF } from '@/lib/nav'

// Rupees, in crore for 1 Cr and above and in lakh below that: 4 -> "₹4 Cr", 0.4 -> "₹40 L".
function money(cr) {
  if (cr >= 1) return `₹${+cr.toFixed(cr >= 10 ? 1 : 2)} Cr`
  return `₹${Math.round(cr * 100)} L`
}

function Slider({ id, label, value, min, max, step, show, onChange }) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <div className="hp-sl">
      <div className="hp-sl-l">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{show(value)}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} style={{ '--fill': `${fill}%` }} onChange={e => onChange(Number(e.target.value))} />
    </div>
  )
}

// "What are rejections costing your plant?": indicative only. Cost = revenue x rejection rate, saving = cost x expected reduction.
export default function Calculator() {
  const [revenue, setRevenue] = useState(100)
  const [rate, setRate] = useState(4)
  const [cut, setCut] = useState(25)
  const cost = (revenue * rate) / 100
  const saving = (cost * cut) / 100

  return (
    // the eyebrow and the h2 "What are rejections costing your plant?" are the heading of the band around it (HomePage CalcBand)
    <aside className="hp-calc" aria-labelledby="hp-calcband">
      <div className="hp-calc-top">
        <span className="hp-live">Live</span>
      </div>
      <Slider id="hp-rev" label="Annual revenue" value={revenue} min={10} max={1000} step={10} show={v => `₹${v.toLocaleString('en-IN')} Cr`} onChange={setRevenue} />
      <Slider id="hp-rate" label="Rejection / rework rate" value={rate} min={0.5} max={15} step={0.5} show={v => `${v}%`} onChange={setRate} />
      <Slider id="hp-cut" label="Reduction you expect from AI" value={cut} min={5} max={60} step={5} show={v => `${v}%`} onChange={setCut} />
      <div className="hp-calc-out" aria-live="polite">
        <div><small>Cost of rejections / year</small><strong>{money(cost)}</strong></div>
        <div className="win"><small>Potential saving / year</small><strong>{money(saving)}</strong></div>
      </div>
      <a href={AUDIT_HREF} className="hp-btn hp-btn-block">Validate this with my real data →</a>
      <p className="hp-calc-note">Indicative only: values rejected output at sales value and uses the reduction you set. The free audit replaces these with your plant’s data.</p>
    </aside>
  )
}
