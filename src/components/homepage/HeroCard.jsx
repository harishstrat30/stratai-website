'use client'
import { useId, useRef, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { sendLeadToCrm, readPlace, placeError, placeLine } from '@/lib/crmLead'
import { WHATSAPP } from './content'

// The home hero's right-hand card (2026-12-15, from the owner's design image): the rejection calculator on top and the free-audit form
// joined to it underneath, as one card. The calculator is indicative only: cost = revenue x rejection rate, saving = cost x CUT.
const CUT = 25
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const get = (fd, k) => fd.get(k)?.toString().trim() || ''

// Rupees: crore from 1 Cr up (one decimal, as in the design), lakh below that. 4 -> "₹4.0 Cr", 0.4 -> "₹40 L".
function money(cr) {
  const lakh = Math.round(cr * 100)
  return lakh >= 100 ? `₹${(lakh / 100).toFixed(1)} Cr` : `₹${lakh} L`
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

export default function HeroCard() {
  const uid = useId()
  const formRef = useRef()
  const [revenue, setRevenue] = useState(100)
  const [rate, setRate] = useState(4)
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const cost = (revenue * rate) / 100
  const saving = (cost * CUT) / 100

  async function onSubmit(e) {
    e.preventDefault()
    setErr('')
    const fd = new FormData(formRef.current)
    if (fd.get('website')) { setState('success'); return }   // spam trap: people never fill it in
    const name = get(fd, 'name'), company = get(fd, 'company'), email = get(fd, 'email').toLowerCase(), phone = get(fd, 'phone')
    const fail = msg => { setState('error'); setErr(msg) }
    if (!name || !company || !email || !phone) return fail('Please fill in all the fields.')
    if (!EMAIL_OK.test(email)) return fail('Please enter a valid email address.')
    if (phone.replace(/\D/g, '').length < 8) return fail('Please enter a valid mobile number.')
    const place = readPlace(fd)
    if (placeError(place)) return fail(placeError(place))
    setState('loading')
    const row = {
      name, email, phone, company,
      // the numbers they set on the calculator go with the lead, so the first call can start from their figure
      message: `Homepage free audit request (hero). ${placeLine(place)} Calculator: ₹${revenue} Cr revenue at ${rate}% rejections loses ${money(cost)} a year; a ${CUT}% cut saves ${money(saving)}.`,
      source: 'homepage',
      lead_source_page: 'homepage',
      lead_source_url: window.location.href,
    }
    const { error } = await supabase.from('leads').insert(row)
    if (error) return fail('Something went wrong. Please try again, or WhatsApp us.')
    sendLeadToCrm({ ...row, ...place })
    setState('success')
    formRef.current?.reset()
  }

  return (
    <div className="hp-hc">
      <aside className="hp-calc" aria-labelledby={`${uid}-calc`}>
        <div className="hp-calc-top">
          <h2 id={`${uid}-calc`}>What are rejections costing you?</h2>
          <span className="hp-live">Live</span>
        </div>
        <Slider id={`${uid}-rev`} label="Annual revenue" value={revenue} min={10} max={1000} step={10} show={v => `₹${v.toLocaleString('en-IN')} Cr`} onChange={setRevenue} />
        <Slider id={`${uid}-rate`} label="Rejection / rework rate" value={rate} min={0.5} max={15} step={0.5} show={v => `${v}%`} onChange={setRate} />
        <div className="hp-calc-out" aria-live="polite">
          <div className="lose"><small>You lose every year</small><strong>{money(cost)}</strong></div>
          <div className="win"><small>AI could save ({CUT}% cut)</small><strong>{money(saving)}</strong></div>
        </div>
        <p className="hp-calc-note">Indicative estimate. Your free audit replaces it with your plant’s real data.</p>
      </aside>

      {state === 'success' ? (
        <div className="hp-hf hp-hf-done" role="status">
          <h2>Thank you<span>.</span></h2>
          <p>We have your request for a free AI audit and will reach out within one working day.</p>
          <p>Meanwhile, see <Link href="/case-studies/">what we have built for manufacturers →</Link></p>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} noValidate className="hp-hf" aria-labelledby={`${uid}-form`}>
          <h2 id={`${uid}-form`}>Get your real number: book a free AI audit</h2>
          <p className="hp-hf-sub"><b>Half-day · No fee · No commitment.</b> 3–5 AI use cases ranked by P&amp;L impact.</p>
          <div className="hp-hf-grid">
            <input name="name" type="text" placeholder="Full name *" aria-label="Full name" autoComplete="name" maxLength={120} required />
            <input name="company" type="text" placeholder="Company *" aria-label="Company" autoComplete="organization" maxLength={160} required />
            <input name="email" type="email" placeholder="Work email *" aria-label="Work email" autoComplete="email" maxLength={200} required />
            <input name="phone" type="tel" placeholder="Mobile / WhatsApp *" aria-label="Mobile or WhatsApp number" autoComplete="tel" maxLength={30} required />
            <input name="city" type="text" placeholder="City *" aria-label="City" autoComplete="address-level2" maxLength={100} required />
            <input name="state" type="text" placeholder="State *" aria-label="State" autoComplete="address-level1" maxLength={100} required />
            <input name="country" type="text" placeholder="Country *" aria-label="Country" autoComplete="country-name" defaultValue="India" maxLength={100} required style={{ gridColumn: '1 / -1' }} />
          </div>
          <input className="hp-hf-trap" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="hp-btn hp-btn-block" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : 'Book my free AI audit →'}</button>
          {state === 'error' && <p role="alert" className="hp-err">{err}</p>}
          <p className="hp-hf-foot">
            <span>Reply within 1 working day</span>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">or chat on WhatsApp →</a>
          </p>
        </form>
      )}
    </div>
  )
}
