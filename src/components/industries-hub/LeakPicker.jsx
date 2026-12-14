'use client'
import { useState } from 'react'
import Link from 'next/link'

// "Spot your leak": step 1 picks the industry, step 2 the problem; the right-hand card shows the AI system to start with.
// Both steps are native radio buttons, so the keyboard and screen readers work without extra code. All 15 answers are in the
// page HTML (the ones not showing carry the `hidden` attribute), so crawlers read them without a click, as the PDF's build note asks.
// Every leak click sends a GA4 event (`L.event`) with the industry, the leak and the system, to show which problems visitors have.
export default function LeakPicker({ L }) {
  const [ind, setInd] = useState(0)
  const [pick, setPick] = useState(() => L.industries.map(() => 0)) // the leak chosen in each industry, so a switch remembers it

  const choose = (i, j) => setPick(p => p.map((v, k) => (k === i ? j : v)))
  // Tracked on the click, not on the change, so a click on the leak that is already showing (the first one of an industry) counts too.
  // A radio button also fires a click when it is chosen with the arrow keys.
  function track(i, j) {
    const x = L.industries[i], k = x.leaks[j]
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', L.event, { industry: x.key, leak: k.q, system: k.sys })
  }

  return (
    <div className="ih-leak">
      <div>
        <fieldset className="ih-fs">
          <legend className="ih-step">{L.step1}</legend>
          <div className="ih-chips">
            {L.industries.map((x, i) => (
              <label className="ih-rd" key={x.key}>
                <input type="radio" name="ih-industry" checked={ind === i} onChange={() => setInd(i)} />
                <span>{x.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {L.industries.map((x, i) => (
          <fieldset className="ih-fs" key={x.key} hidden={ind !== i}>
            <legend className="ih-step">{L.step2}</legend>
            <div className="ih-leaks">
              {x.leaks.map((k, j) => (
                <label className="ih-rd ih-lk" key={k.q}>
                  <input type="radio" name={`ih-leak-${x.key}`} checked={pick[i] === j} onChange={() => choose(i, j)} onClick={() => track(i, j)} />
                  <span>{k.q}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="ih-ans" aria-live="polite">
        {L.industries.map((x, i) => x.leaks.map((k, j) => (
          <div className="ih-ansc" key={`${x.key}-${j}`} hidden={!(ind === i && pick[i] === j)}>
            <p className="ih-ey">{L.yourLeak} · {x.name}</p>
            <p className="ih-q">“{k.q}”</p>
            <dl>
              <div><dt>{L.startWith}</dt><dd className="ih-sys">{k.sys}</dd></div>
              <div><dt>{L.first}</dt><dd>{k.first}</dd></div>
              <div><dt>{L.metric}</dt><dd className="ih-m">{k.metric}</dd></div>
            </dl>
            <div className="sp-btns">
              <a href="#audit" className="sp-btn">{L.cta}</a>
              <Link href={`/solutions/${k.slug}/`} className="sp-btn sp-btn-line">Explore {k.sys}</Link>
            </div>
          </div>
        )))}
      </div>
    </div>
  )
}
