'use client'
import { useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { sendLeadToCrm, readPlace, placeError, placeLine } from '@/lib/crmLead'
import { HERO, PHONE_TEL, WHATSAPP } from './content'

// Short audit form in the hero card. It saves a row in the `leads` table like the contact form does; `email` is required
// by that table, so there is a "Work email" field the PDF does not show. Nothing is saved until the form is submitted.
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const get = (fd, k) => fd.get(k)?.toString().trim() || null

// The card text, the lead source and the note saved with the lead are props, so other service pages can reuse the form.
// `sub` is an optional line under the heading; `whatsapp` replaces the default WhatsApp link (e.g. with a pre-filled message about the page).
// `selectOptions` adds a dropdown (labelled `selectLabel`) after the name; its answer is saved as the lead's service_interest and in the note.
// `showCompany={false}` leaves the company field out (the Industries hub form asks for name, industry and mobile only).
export default function HeroForm({ eyebrow = HERO.formEyebrow, heading = HERO.formH, sub = null, source = 'services', subject = 'Services page', companyLabel = 'Company', companyPlaceholder = 'Company name', button = 'Book my free AI audit', whatsapp = WHATSAPP, showCompany = true, selectLabel = null, selectOptions = [] }) {
  const ref = useRef()
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setState('loading'); setErr('')
    const fd = new FormData(ref.current)
    const name = get(fd, 'name'), phone = get(fd, 'phone'), email = (get(fd, 'email') || '').toLowerCase()
    const fail = msg => { setState('error'); setErr(msg) }
    if (!name || !phone || !email) return fail('Name, work email and mobile number are required.')
    if (!EMAIL_OK.test(email)) return fail('Please enter a valid email address.')
    const place = readPlace(fd)
    if (placeError(place)) return fail(placeError(place))
    const choice = get(fd, 'choice')
    const row = {
      name, email, phone, company: get(fd, 'company'),
      ...(selectOptions.length ? { service_interest: choice } : {}),
      message: `${subject} free audit request (short form in the hero). ${placeLine(place)}${selectOptions.length ? ` ${selectLabel}: ${choice || 'not chosen'}.` : ''}`,
      source,
      lead_source_page: source,
      lead_source_url: window.location.href,
    }
    const { error } = await supabase.from('leads').insert(row)
    if (error) return fail('Something went wrong. Please try again, or WhatsApp us.')
    sendLeadToCrm({ ...row, ...place })
    setState('success'); ref.current?.reset()
  }

  if (state === 'success') {
    return (
      <div className="sv-card sv-done" role="status">
        <div className="sp-tick">✓</div>
        <h2>Request received</h2>
        <p>A co-founder will contact you within one working day to plan your free half-day audit.</p>
      </div>
    )
  }
  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="sv-card">
      <span className="sp-eyebrow">{eyebrow}</span>
      <h2>{heading}</h2>
      {sub && <p className="sv-fsub">{sub}</p>}
      <div className="sp-f"><label htmlFor="sv-name">Name</label><input id="sv-name" name="name" type="text" autoComplete="name" placeholder="Your name" required /></div>
      {showCompany && <div className="sp-f"><label htmlFor="sv-company">{companyLabel}</label><input id="sv-company" name="company" type="text" autoComplete="organization" placeholder={companyPlaceholder} /></div>}
      {selectOptions.length > 0 && <div className="sp-f"><label htmlFor="sv-choice">{selectLabel}</label><select id="sv-choice" name="choice" defaultValue={selectOptions[0]}>{selectOptions.map(o => <option key={o}>{o}</option>)}</select></div>}
      <div className="sp-f"><label htmlFor="sv-email">Work email</label><input id="sv-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
      <div className="sp-f"><label htmlFor="sv-phone">Mobile / WhatsApp</label><input id="sv-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" required /></div>
      <div className="sp-f"><label htmlFor="sv-city">City</label><input id="sv-city" name="city" type="text" autoComplete="address-level2" placeholder="City" maxLength={100} required /></div>
      <div className="sp-f"><label htmlFor="sv-state">State</label><input id="sv-state" name="state" type="text" autoComplete="address-level1" placeholder="State" maxLength={100} required /></div>
      <div className="sp-f"><label htmlFor="sv-country">Country</label><input id="sv-country" name="country" type="text" autoComplete="country-name" defaultValue="India" placeholder="Country" maxLength={100} required /></div>
      {state === 'error' && <div role="alert" className="sp-err">{err}</div>}
      <button type="submit" className="sp-btn sv-block" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : button}</button>
      <p className="sv-reply">We reply within 1 working day.</p>
      <p className="sv-small">By submitting you agree to be contacted about this request.</p>
      <p className="sv-talk">Rather talk? <a href={PHONE_TEL}>Call</a> or <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
    </form>
  )
}
