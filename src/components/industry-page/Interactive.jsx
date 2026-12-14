'use client'
import { useState } from 'react'

// The interactive parts of the industry pages (textile spinning, garment, jewellery, D2C and FMCG, medical devices): the savings calculator, the process map
// tabs, the CDSCO class tabs (medical devices only) and the readiness check.
// The calculators are indicative only; their formulas are in the notes printed on the page.

const fmtN = n => Math.round(n).toLocaleString('en-IN')
// Rupees as "₹0.9 L" from ten thousand, "₹97.5 L" below one crore and "₹1.2 Cr" from one crore up.
function rupees(v) {
  if (v >= 1e7) return `₹${+(v / 1e7).toFixed(2)} Cr`
  if (v >= 1e4) return `₹${+(v / 1e5).toFixed(1)} L`
  return `₹${fmtN(v)}`
}

function Slider({ id, label, value, min, max, step, show, onChange }) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <div className="ip-sl">
      <div className="ip-sl-l">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{show(value)}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} style={{ '--fill': `${fill}%` }} onChange={e => onChange(Number(e.target.value))} />
    </div>
  )
}

// Garment: output = lines x operators x 480 minutes x efficiency / SAM; extra output at +5 points over 26 working days; QC time saved at 2 minutes a piece.
function GarmentCalc() {
  const [lines, setLines] = useState(10)
  const [ops, setOps] = useState(35)
  const [sam, setSam] = useState(12)
  const [eff, setEff] = useState(47)
  const [qc, setQc] = useState(400)
  const perDay = (lines * ops * 480 * (eff / 100)) / sam
  const extra = (lines * ops * 480 * 0.05) / sam * 26
  const hours = (qc * 2) / 60
  return (
    <>
      <div className="ip-sl-grid">
        <Slider id="ip-lines" label="Sewing lines" value={lines} min={1} max={60} step={1} show={v => v} onChange={setLines} />
        <Slider id="ip-ops" label="Operators per line" value={ops} min={15} max={70} step={1} show={v => v} onChange={setOps} />
        <Slider id="ip-sam" label="Style SAM (minutes)" value={sam} min={5} max={40} step={1} show={v => v} onChange={setSam} />
        <Slider id="ip-eff" label="Today’s efficiency" value={eff} min={30} max={80} step={1} show={v => `${v}%`} onChange={setEff} />
      </div>
      <div className="ip-out" aria-live="polite">
        <div><small>Garments per day today</small><strong>{fmtN(perDay)}</strong></div>
        <div className="win"><small>Extra garments / month at +5 pts</small><strong>+{fmtN(extra)}</strong></div>
      </div>
      <Slider id="ip-qc" label="Pieces measured in QC per day" value={qc} min={50} max={2000} step={50} show={v => fmtN(v)} onChange={setQc} />
      <p className="ip-calc-line" aria-live="polite">Voice QC frees about <b>{+hours.toFixed(1)} hours</b> of inspector time a day.</p>
      <p className="ip-calc-note">Indicative only, one 8-hour shift and 26 working days a month. The audit replaces these with your factory’s data.</p>
    </>
  )
}

// Jewellery: gold lost = kg x loss % x rate; saving = 0.1 point of the gold processed, over 12 months; search time at 5 minutes a manual look-up.
function JewelleryCalc() {
  const [kg, setKg] = useState(50)
  const [loss, setLoss] = useState(1.5)
  const [rate, setRate] = useState(13000)
  const [look, setLook] = useState(100)
  const lost = kg * 1000 * (loss / 100) * rate
  const saved = kg * 1000 * 0.001 * rate * 12
  const hours = (look * 5) / 60
  return (
    <>
      <div className="ip-sl-grid one">
        <Slider id="ip-kg" label="Gold processed per month" value={kg} min={5} max={500} step={5} show={v => `${v} kg`} onChange={setKg} />
        <Slider id="ip-loss" label="Your process loss" value={loss} min={0.5} max={4} step={0.1} show={v => `${+v.toFixed(1)}%`} onChange={setLoss} />
        <Slider id="ip-rate" label="Gold rate (enter today’s)" value={rate} min={6000} max={20000} step={100} show={v => `₹${fmtN(v)} / g`} onChange={setRate} />
      </div>
      <div className="ip-out" aria-live="polite">
        <div><small>Gold lost per month</small><strong>{rupees(lost)}</strong></div>
        <div className="win"><small>Saved / year if loss falls 0.1 pt</small><strong>{rupees(saved)}</strong></div>
      </div>
      <Slider id="ip-look" label="Design look-ups per day" value={look} min={10} max={500} step={10} show={v => fmtN(v)} onChange={setLook} />
      <p className="ip-calc-line" aria-live="polite">At 5 minutes per manual search, instant search frees about <b>{+hours.toFixed(1)} hours</b> of staff time a day.</p>
      <p className="ip-calc-note">Indicative only. Enter your own loss and today’s rate; the audit measures loss stage by stage.</p>
    </>
  )
}

// D2C: orders that come back = COD orders x RTO on COD + prepaid orders x 5.3% (ClickPost's FY2026 prepaid RTO); cost = those orders x cost per RTO;
// saving = 10% of all orders (never more than the COD orders there are) moved from COD to prepaid, over 12 months.
const PREPAID_RTO = 5.3
function D2cCalc() {
  const [orders, setOrders] = useState(10000)
  const [cod, setCod] = useState(60)
  const [rto, setRto] = useState(30)
  const [cost, setCost] = useState(150)
  const codOrders = (orders * cod) / 100
  const back = (codOrders * rto) / 100 + ((orders - codOrders) * PREPAID_RTO) / 100
  const monthly = back * cost
  const moved = Math.min(orders * 0.1, codOrders)
  const saved = ((moved * Math.max(rto - PREPAID_RTO, 0)) / 100) * cost * 12
  return (
    <>
      <div className="ip-sl-grid">
        <Slider id="ip-orders" label="Orders per month" value={orders} min={500} max={100000} step={500} show={v => fmtN(v)} onChange={setOrders} />
        <Slider id="ip-cod" label="COD share" value={cod} min={10} max={90} step={5} show={v => `${v}%`} onChange={setCod} />
        <Slider id="ip-rto" label="RTO on COD orders" value={rto} min={5} max={60} step={1} show={v => `${v}%`} onChange={setRto} />
        <Slider id="ip-cost" label="Cost per RTO" value={cost} min={50} max={500} step={10} show={v => `₹${fmtN(v)}`} onChange={setCost} />
      </div>
      <div className="ip-out" aria-live="polite">
        <div><small>RTO cost per month</small><strong>{rupees(monthly)}</strong><span className="ip-sub">{fmtN(back)} orders back</span></div>
        <div className="win"><small>Saved / year if 10% move to prepaid</small><strong>{rupees(saved)}</strong></div>
      </div>
      <p className="ip-calc-note">Indicative only. Does not include the ad spend wasted on returned orders, which often costs more than the shipping.</p>
    </>
  )
}

// Medical devices: sales lost = orders x order value x share of days out of stock (a ceiling: those orders are assumed not to come back);
// returns cost = orders x return rate x cost per return; recovered = half the lost sales plus one point fewer returns, over 12 months.
function MedCalc() {
  const [orders, setOrders] = useState(6000)
  const [aov, setAov] = useState(1500)
  const [oos, setOos] = useState(8)
  const [ret, setRet] = useState(6)
  const [cost, setCost] = useState(250)
  const lost = (orders * aov * oos) / 100
  const returns = (orders * ret) / 100
  const returnCost = returns * cost
  const saved = (lost / 2 + ((orders * Math.min(1, ret)) / 100) * cost) * 12
  return (
    <>
      <div className="ip-sl-grid">
        <Slider id="ip-morders" label="Orders per month" value={orders} min={500} max={50000} step={500} show={v => fmtN(v)} onChange={setOrders} />
        <Slider id="ip-aov" label="Average order value" value={aov} min={300} max={10000} step={100} show={v => `₹${fmtN(v)}`} onChange={setAov} />
        <Slider id="ip-oos" label="Days top SKUs are out of stock" value={oos} min={1} max={30} step={1} show={v => `${v}%`} onChange={setOos} />
        <Slider id="ip-ret" label="Return rate" value={ret} min={1} max={25} step={1} show={v => `${v}%`} onChange={setRet} />
      </div>
      <Slider id="ip-mcost" label="Cost per return" value={cost} min={50} max={1000} step={10} show={v => `₹${fmtN(v)}`} onChange={setCost} />
      <div className="ip-out ip-out-top" aria-live="polite">
        <div><small>Sales lost to stock-outs / month</small><strong>{rupees(lost)}</strong></div>
        <div><small>Cost of returns / month</small><strong>{rupees(returnCost)}</strong><span className="ip-sub">{fmtN(returns)} returns</span></div>
        <div className="win wide"><small>Recovered / year if stock-out days halve and returns fall 1 point</small><strong>{rupees(saved)}</strong></div>
      </div>
      <p className="ip-calc-note">Indicative only. Lost sales are revenue, not margin; the scenario is an illustration, not a promise. The audit replaces these sliders with your marketplace data.</p>
    </>
  )
}

// Textile spinning: yearly contribution = spindles x contribution per spindle per year; gap = distance to SITRA's top-20% benchmark (Rs 9,850 per
// spindle per year, 38th CPQ study, Apr-Jun 2024); the last line is one tenth of that gap. Crores to two decimals, halves rounded up (2.355 -> 2.36).
const TOP20 = 9850
const crores = v => `₹${+(Math.round(v / 1e5) / 100)} Cr`
function TextileCalc() {
  const [spindles, setSpindles] = useState(50000)
  const [contrib, setContrib] = useState(5140)
  const yearly = spindles * contrib
  const gap = spindles * Math.max(TOP20 - contrib, 0)
  return (
    <>
      <div className="ip-sl-grid one">
        <Slider id="ip-spindles" label="Spindles at your mill" value={spindles} min={10000} max={200000} step={1000} show={v => fmtN(v)} onChange={setSpindles} />
        <Slider id="ip-contrib" label="Your contribution per spindle per year" value={contrib} min={2000} max={TOP20} step={10} show={v => `₹${fmtN(v)}`} onChange={setContrib} />
      </div>
      <div className="ip-out" aria-live="polite">
        <div><small>Your yearly contribution</small><strong>{crores(yearly)}</strong></div>
        <div className="win"><small>Gap to top-20% mills / year</small><strong>{crores(gap)}</strong></div>
      </div>
      <p className="ip-calc-line" aria-live="polite">{gap > 0 ? <>Close just <b>one-tenth</b> of that gap and your mill earns <b>{crores(gap / 10)}</b> more a year.</> : <>Your mill is already at the <b>top-20%</b> benchmark.</>}</p>
      <p className="ip-calc-note">Indicative only. Benchmark from SITRA’s 2024 inter-mill study; real figures vary by count, cotton and power tariff. The audit replaces these with your mill’s data.</p>
    </>
  )
}

export function Calculator({ kind }) {
  return (
    <aside className="ip-calc" aria-label="Indicative calculator">
      {kind === 'jewellery' ? <JewelleryCalc /> : kind === 'd2c' ? <D2cCalc /> : kind === 'meddev' ? <MedCalc /> : kind === 'textile' ? <TextileCalc /> : <GarmentCalc />}
    </aside>
  )
}

// Tabs: all panels are in the page (the ones not shown are hidden), so the text is there for search engines and readers without script.
export function ProcessMap({ stages, labels, active = 0 }) {
  const [cur, setCur] = useState(active)
  const onKey = (e, i) => {
    const n = stages.length
    let to = null
    if (e.key === 'ArrowRight') to = (i + 1) % n
    else if (e.key === 'ArrowLeft') to = (i - 1 + n) % n
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = n - 1
    if (to === null) return
    e.preventDefault()
    setCur(to)
    document.getElementById(`ip-tab-${to}`)?.focus()
  }
  return (
    <>
      <div className="ip-tabs" role="tablist" aria-label="Stages">
        {stages.map((s, i) => (
          <button key={s.tab} id={`ip-tab-${i}`} type="button" role="tab" aria-selected={cur === i} aria-controls={`ip-pan-${i}`} tabIndex={cur === i ? 0 : -1} className={'ip-tab' + (cur === i ? ' on' : '')} onClick={() => setCur(i)} onKeyDown={e => onKey(e, i)}>{s.tab}</button>
        ))}
      </div>
      {stages.map((s, i) => (
        <div key={s.tab} id={`ip-pan-${i}`} role="tabpanel" aria-labelledby={`ip-tab-${i}`} hidden={cur !== i} className="ip-pan">
          {s.cols.map((c, j) => (
            <div key={labels[j]}>
              <span className="ip-pl">{labels[j]}</span>
              <p className={j === 3 ? 'm' : ''}>{c}</p>
            </div>
          ))}
        </div>
      ))}
    </>
  )
}

// CDSCO risk classes (medical devices page): one tab per class, all four panels are in the page so the text is there without script.
export function ClassTabs({ classes, active = 0, labels }) {
  const [cur, setCur] = useState(active)
  const onKey = (e, i) => {
    const n = classes.length
    let to = null
    if (e.key === 'ArrowRight') to = (i + 1) % n
    else if (e.key === 'ArrowLeft') to = (i - 1 + n) % n
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = n - 1
    if (to === null) return
    e.preventDefault()
    setCur(to)
    document.getElementById(`ip-ctab-${to}`)?.focus()
  }
  return (
    <div className="ip-cls">
      <div className="ip-ctabs" role="tablist" aria-label="Risk class">
        {classes.map((c, i) => (
          <button key={c.tab} id={`ip-ctab-${i}`} type="button" role="tab" aria-selected={cur === i} aria-controls={`ip-cpan-${i}`} tabIndex={cur === i ? 0 : -1} className={'ip-tab' + (cur === i ? ' on' : '')} onClick={() => setCur(i)} onKeyDown={e => onKey(e, i)}>{c.tab}</button>
        ))}
      </div>
      {classes.map((c, i) => (
        <div key={c.tab} id={`ip-cpan-${i}`} role="tabpanel" aria-labelledby={`ip-ctab-${i}`} hidden={cur !== i} className="ip-cpan">
          <h3>{c.risk}</h3>
          <p className="eg">{c.eg}</p>
          <span className="ip-pl">{labels[0]}</span>
          <p>{c.path}</p>
          <div className="ip-ai">
            <span className="ip-pl">{labels[1]}</span>
            <p>{c.ai}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

const VERDICT = [
  'Start with data capture. The audit shows what to record first.',
  'A first foundation is in place. The audit shows what to record next.',
  'Good foundations. The audit ranks where AI pays back first.',
  'Good foundations. The audit ranks where AI pays back first.',
  'You are close. The audit picks the first system to build.',
  'You are ready to start. The audit picks the first system to build.',
]

// Five yes / not yet questions with a live score. Nothing is saved or sent.
export function Readiness({ questions, button, foot }) {
  const [yes, setYes] = useState(() => questions.map(() => false))
  const score = yes.filter(Boolean).length
  return (
    <div className="ip-quiz">
      <div>
        <div className="ip-score" aria-live="polite">
          <small>Your readiness score</small>
          <strong>{score} / {questions.length}</strong>
          <p>{VERDICT[score]}</p>
          <a href="#audit" className="sp-btn">{button}</a>
        </div>
        <p className="ip-foot">{foot}</p>
      </div>
      <ul className="ip-qs">
        {questions.map((q, i) => (
          <li key={q}>
            <span id={`ip-q-${i}`}>{q}</span>
            <button type="button" aria-pressed={yes[i]} aria-labelledby={`ip-q-${i}`} className={'ip-yn' + (yes[i] ? ' on' : '')} onClick={() => setYes(y => y.map((v, k) => (k === i ? !v : v)))}>{yes[i] ? 'Yes ✓' : 'Not yet'}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
