'use client'
import { useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { AUDIT } from './content'

// Both forms on the home page save a row in the `leads` table, like the contact form does. `email` is required by that
// table, so the short hero form has a "Work email" field the PDF does not show. `source` tells these leads apart in the CMS.
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

async function saveLead(row) {
  const { error } = await supabase.from('leads').insert({
    ...row,
    source: 'homepage',
    lead_source_page: 'homepage',
    lead_source_url: typeof window === 'undefined' ? null : window.location.href,
  })
  return !error
}

const get = (fd, k) => fd.get(k)?.toString().trim() || null

function useSubmit(build) {
  const ref = useRef()
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  async function onSubmit(e) {
    e.preventDefault()
    setState('loading'); setErr('')
    const fd = new FormData(ref.current)
    const out = build(fd)
    if (out.error) { setState('error'); setErr(out.error); return }
    const ok = await saveLead(out.row)
    if (!ok) { setState('error'); setErr('Something went wrong. Please try again, or WhatsApp us.'); return }
    setState('success'); ref.current?.reset()
  }
  return { ref, state, err, onSubmit }
}

// Short form in the hero: name, company, mobile (+ work email).
export function HeroForm() {
  const { ref, state, err, onSubmit } = useSubmit(fd => {
    const name = get(fd, 'name'), phone = get(fd, 'phone'), email = (get(fd, 'email') || '').toLowerCase()
    if (!name || !phone || !email) return { error: 'Name, mobile number and work email are required.' }
    if (!EMAIL_OK.test(email)) return { error: 'Please enter a valid email address.' }
    return { row: { name, email, phone, company: get(fd, 'company'), message: 'Homepage free audit request (short form in the hero).' } }
  })

  if (state === 'success') {
    return (
      <div className="hp-hform hp-done" role="status">
        <b>Request received.</b> A co-founder will contact you within one working day to plan your free half-day audit.
      </div>
    )
  }
  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="hp-hform">
      <div className="hp-hform-top">
        <h2>Book your free AI audit</h2>
        <span>Free · no commitment · reply in 1 working day</span>
      </div>
      <div className="hp-hform-grid">
        <div className="hp-f"><label htmlFor="hp-h-name">Name</label><input id="hp-h-name" name="name" type="text" autoComplete="name" placeholder="Your name" required /></div>
        <div className="hp-f"><label htmlFor="hp-h-company">Company</label><input id="hp-h-company" name="company" type="text" autoComplete="organization" placeholder="Company name" /></div>
        <div className="hp-f"><label htmlFor="hp-h-phone">Mobile / WhatsApp</label><input id="hp-h-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" required /></div>
        <div className="hp-f"><label htmlFor="hp-h-email">Work email</label><input id="hp-h-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
      </div>
      {state === 'error' && <div role="alert" className="hp-err">{err}</div>}
      <div className="hp-hform-foot">
        <p>By submitting you agree to be contacted about this request.</p>
        <button type="submit" className="hp-btn" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : 'Book my free AI audit'}</button>
      </div>
    </form>
  )
}

// The full form in the dark section at the bottom of the page.
export function AuditForm() {
  const { ref, state, err, onSubmit } = useSubmit(fd => {
    const name = get(fd, 'name'), company = get(fd, 'company'), phone = get(fd, 'phone'), email = (get(fd, 'email') || '').toLowerCase()
    if (!name || !company || !phone || !email) return { error: 'Full name, company, work email and mobile number are required.' }
    if (!EMAIL_OK.test(email)) return { error: 'Please enter a valid email address.' }
    if (!fd.get('consent')) return { error: 'Please tick the box to agree to be contacted.' }
    const hurts = fd.getAll('hurt').map(String)
    const lines = [
      'Homepage free audit request (full form).',
      get(fd, 'industry') && `Industry: ${get(fd, 'industry')}`,
      get(fd, 'revenue') && `Annual revenue: ${get(fd, 'revenue')}`,
      hurts.length && `Where it hurts most: ${hurts.join(', ')}`,
      get(fd, 'notes') && `Notes: ${get(fd, 'notes')}`,
    ].filter(Boolean)
    return { row: { name, email, phone, company, service_interest: hurts.join(', ') || null, message: lines.join('\n') } }
  })

  if (state === 'success') {
    return (
      <div className="hp-aform hp-done" role="status">
        <div className="hp-tick">✓</div>
        <h3>Request received</h3>
        <p>A co-founder will contact you within one working day to plan your free half-day audit.</p>
      </div>
    )
  }
  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="hp-aform">
      <div className="hp-aform-grid">
        <div className="hp-f"><label htmlFor="hp-a-name">Full name *</label><input id="hp-a-name" name="name" type="text" autoComplete="name" placeholder="e.g. Priya Raman" required /></div>
        <div className="hp-f"><label htmlFor="hp-a-company">Company *</label><input id="hp-a-company" name="company" type="text" autoComplete="organization" placeholder="Company name" required /></div>
        <div className="hp-f"><label htmlFor="hp-a-email">Work email *</label><input id="hp-a-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
        <div className="hp-f"><label htmlFor="hp-a-phone">Mobile / WhatsApp *</label><input id="hp-a-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" required /></div>
        <div className="hp-f"><label htmlFor="hp-a-industry">Industry</label>
          <select id="hp-a-industry" name="industry" defaultValue=""><option value="">Select your industry</option>{AUDIT.industries.map(o => <option key={o}>{o}</option>)}</select>
        </div>
        <div className="hp-f"><label htmlFor="hp-a-revenue">Annual revenue</label>
          <select id="hp-a-revenue" name="revenue" defaultValue=""><option value="">Select a range</option>{AUDIT.revenues.map(o => <option key={o}>{o}</option>)}</select>
        </div>
      </div>
      <fieldset className="hp-hurt">
        <legend>Where does it hurt most? (pick any)</legend>
        {AUDIT.hurts.map(h => <label key={h}><input type="checkbox" name="hurt" value={h} /> {h}</label>)}
      </fieldset>
      <div className="hp-f"><label htmlFor="hp-a-notes">Anything we should know? <span>(optional)</span></label>
        <textarea id="hp-a-notes" name="notes" rows={3} placeholder="e.g. 12% rejection on our ring-frame line; ERP is SAP B1" />
      </div>
      <label className="hp-consent"><input type="checkbox" name="consent" /> I agree to be contacted by StratAI about this request.</label>
      {state === 'error' && <div role="alert" className="hp-err">{err}</div>}
      <div className="hp-aform-foot">
        <button type="submit" className="hp-btn" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : 'Book my free AI audit'}</button>
        <span>We reply within 1 working day. No spam.</span>
      </div>
    </form>
  )
}
