'use client'
import { useState } from 'react'
import { CHECK } from './content'
import { AUDIT_HREF } from '@/lib/nav'

// "Should you fix, restart or stop your AI pilot?": six lines to tick. The mockup shows the lines, the "0 of 6 ticked" counter, the black panel and the three answers,
// but not what the check says for each combination, so the rule below was written by me and the owner must CONFIRM it:
//  - the first two lines (a clear problem that still costs money) matter most: if either is not ticked, the answer leans to "Stop it";
//  - with both ticked, three or more of the other four mean "Fix it" (the basics are there), fewer mean "Restart it" (rebuild smaller).
// Nothing is sent or saved anywhere.
export function verdictFor(ticked) {
  if (!ticked[0] || !ticked[1]) return 'stop'
  const rest = ticked.slice(2).filter(Boolean).length
  return rest >= 3 ? 'fix' : 'restart'
}

export default function PilotCheck() {
  const [ticked, setTicked] = useState(() => CHECK.items.map(() => false))
  const n = ticked.filter(Boolean).length
  const key = n ? verdictFor(ticked) : null
  const v = key ? CHECK.verdicts[key] : null
  const toggle = i => setTicked(t => t.map((x, k) => (k === i ? !x : x)))
  return (
    <div className="pd-check">
      <ul className="pd-tick">
        {CHECK.items.map((t, i) => (
          <li key={t}>
            <label className={ticked[i] ? 'on' : undefined}>
              <input type="checkbox" checked={ticked[i]} onChange={() => toggle(i)} />
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="pd-panel" aria-live="polite">
        <small>{n} of {CHECK.items.length} ticked</small>
        <h3>{v ? v.h : CHECK.noneH}</h3>
        <p>{v ? v.p : CHECK.noneP}</p>
        <a href={AUDIT_HREF} className="sp-btn">{CHECK.button}</a>
      </div>
      <div className="pd-verdicts">
        {Object.entries(CHECK.verdicts).map(([k, x]) => (
          <article key={k} className={'pd-verdict' + (k === key ? ' on' : '')}>
            <h3>{x.title}</h3>
            <p>{x.d}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
