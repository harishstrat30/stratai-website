'use client'
import { useState } from 'react'
import { TRY } from './content'

// The "How does production planning AI find your bottleneck?" table. Each job puts some units a day on each process; the load of a process is the sum of its column,
// compared with the process's capacity. The process with the highest share of its capacity is the likely bottleneck (highlighted). "Add an urgent order" adds one more row.
// The numbers are example data (printed as such in the table head); the page is not a model of anybody's plant.
const pct = (load, cap) => Math.round((load / cap) * 100)

export default function BottleneckTable() {
  const [urgent, setUrgent] = useState(false)
  const loads = TRY.processes.map((_, i) => TRY.jobs.reduce((sum, [, v]) => sum + v[i], 0) + (urgent ? TRY.urgent[1][i] : 0))
  const shares = loads.map((l, i) => pct(l, TRY.capacity[i]))
  const hot = shares.indexOf(Math.max(...shares))
  return (
    <div className="pp-bt">
      <div className="sp-table">
        <table>
          <thead>
            <tr><th scope="col">{TRY.head}</th>{TRY.processes.map(p => <th key={p} scope="col">{p}</th>)}</tr>
          </thead>
          <tbody>
            {TRY.jobs.map(([name, v]) => (
              <tr key={name}><th scope="row">{name}</th>{v.map((n, i) => <td key={i}>{n}</td>)}</tr>
            ))}
            <tr>
              <th scope="row">{TRY.urgent[0]}</th>
              {TRY.urgent[1].map((n, i) => <td key={i}>{urgent ? n : '–'}</td>)}
            </tr>
            <tr className="pp-load">
              <th scope="row">{TRY.loadLabel}</th>
              {loads.map((l, i) => <td key={i} className={i === hot ? 'pp-hot' : undefined}>{l} of {TRY.capacity[i]} ({shares[i]}%)</td>)}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="pp-bt-act">
        <button type="button" className="sp-btn" aria-pressed={urgent} onClick={() => setUrgent(u => !u)}>{urgent ? TRY.remove : TRY.add}</button>
        <p aria-live="polite">{urgent ? TRY.after : TRY.before}</p>
      </div>
    </div>
  )
}
