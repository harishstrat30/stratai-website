'use client'
import { useState } from 'react'

// "The 6-question check" on the experienced planner post. Nothing is sent or saved. The thresholds are StratAI's rule of thumb, not a score.
const QUESTIONS = [
  'The plan is rebuilt on most days',
  'Planning slows or stops when one person is away',
  'Many different jobs share the same few machines',
  'You learn about late orders from customers',
  'Your planner spends over two hours a day chasing updates',
  'Nobody else could take over the plan tomorrow',
]

function verdict(n) {
  if (n === 0) return 'Your result will show here.'
  if (n <= 2) return 'Probably not yet. Fix the basics first: a clear spreadsheet and a backup person.'
  if (n <= 4) return 'Worth a closer look. A free audit will show whether it pays back for you.'
  return 'A strong case. Your plan depends on one person and constant rebuilding.'
}

export default function PlanCheck() {
  const [on, setOn] = useState(() => QUESTIONS.map(() => false))
  const n = on.filter(Boolean).length
  return (
    <div className="bt-pcheck">
      <b className="bt-check-h">The 6-question check</b>
      <div className="bt-pcheck-list">
        {QUESTIONS.map((q, i) => (
          <label key={q} className={on[i] ? 'on' : ''}>
            <input type="checkbox" checked={on[i]} onChange={() => setOn(s => s.map((v, k) => (k === i ? !v : v)))} />
            <span>{q}</span>
          </label>
        ))}
      </div>
      <div className="bt-pcheck-out" role="status" aria-live="polite">
        <strong>{n} of 6{n === 0 ? ': tick what applies' : ''}</strong>
        <p>{verdict(n)}</p>
      </div>
    </div>
  )
}
