'use client'
import { useId, useRef, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { sendLeadToCrm, goToThankYou } from '@/lib/crmLead'
import { HERO, SOURCE, PAGE_LABEL, WA_DRAWING } from './content'

// The hero form of the Engineering Drawing AI page, made like the home page's "Book my free AI audit" form (homepage/HeroCard.jsx): a short white card,
// four fields in two rows (name, company, work email, mobile), a full-width orange button and a "Reply within 1 working day" line with the WhatsApp link.
// It saves a row in the `leads` table the same way the other audit forms do. The longer form lower on the page keeps the "what do you want AI to do" dropdown.
// After the insert it also passes the lead to the Zoho CRM (sendLeadToCrm), as HeroCard does.
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const get = (fd, k) => fd.get(k)?.toString().trim() || ''

export default function DrawingHeroForm() {
  const uid = useId()
  const formRef = useRef()
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const F = HERO.form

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
    setState('loading')
    const row = {
      name, email, phone, company,
      message: `${PAGE_LABEL} free audit request (short form in the hero).`,
      source: SOURCE,
      lead_source_page: SOURCE,
      lead_source_url: window.location.href,
    }
    const { error } = await supabase.from('leads').insert(row)
    if (error) return fail('Something went wrong. Please try again, or WhatsApp us.')
    sendLeadToCrm(row)   // creates the lead in Zoho CRM too; never waits, never shows an error (the row above is already saved)
    setState('success')
    goToThankYou()   // the form's own thank-you message stays as the fallback
    formRef.current?.reset()
  }

  if (state === 'success') {
    return (
      <div className="ed-hf ed-hf-done" role="status">
        <h2>Thank you<span>.</span></h2>
        <p>We have your request for a free AI audit and will reach out within one working day.</p>
        <p>Meanwhile, see <Link href="/case-studies/">what we have built for manufacturers →</Link></p>
      </div>
    )
  }
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="ed-hf" aria-labelledby={`${uid}-form`}>
      <h2 id={`${uid}-form`}>{F.heading}</h2>
      <p className="ed-hf-sub"><b>{F.subBold}</b> {F.sub}</p>
      <div className="ed-hf-grid">
        <input name="name" type="text" placeholder="Full name *" aria-label="Full name" autoComplete="name" maxLength={120} required />
        <input name="company" type="text" placeholder="Company *" aria-label="Company" autoComplete="organization" maxLength={160} required />
        <input name="email" type="email" placeholder="Work email *" aria-label="Work email" autoComplete="email" maxLength={200} required />
        <input name="phone" type="tel" placeholder="Mobile / WhatsApp *" aria-label="Mobile or WhatsApp number" autoComplete="tel" maxLength={30} required />
      </div>
      <input className="ed-hf-trap" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="sp-btn ed-hf-btn" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : F.button}</button>
      {state === 'error' && <p role="alert" className="ed-hf-err">{err}</p>}
      <p className="ed-hf-foot">
        <span>Reply within 1 working day</span>
        <a href={WA_DRAWING} target="_blank" rel="noopener noreferrer">or send a drawing on WhatsApp →</a>
      </p>
    </form>
  )
}
