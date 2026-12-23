'use client'
import { useId, useRef, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { sendLeadToCrm, readPlace, placeError, placeLine } from '@/lib/crmLead'

// "Book your free AI audit" form, taken from the form on handbook.stratai.io (same fields, note and thank-you), in this site's colours.
// Used in the home hero and in the "Book your free AI audit" section of the How we work page. Saves a row in the `leads` table like
// the other forms; `source` tells the leads apart in the CMS. The hidden "website" field is a spam trap: people never fill it in.
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const get = (fd, k) => fd.get(k)?.toString().trim() || null

// `id` lets a link (#audit) land on the form itself.
export default function BookAuditForm({ source = 'website', subject = 'Website', level = 'h2', id }) {
  const ref = useRef()
  const hid = useId()
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const Title = level

  async function onSubmit(e) {
    e.preventDefault()
    setErr('')
    const fd = new FormData(ref.current)
    if (fd.get('website')) { setState('success'); return }
    const name = get(fd, 'name'), email = (get(fd, 'email') || '').toLowerCase()
    const fail = msg => { setState('error'); setErr(msg) }
    if (!name || !email) return fail('Full name and work email are required.')
    if (!EMAIL_OK.test(email)) return fail('Please enter a valid email address.')
    const place = readPlace(fd)
    if (placeError(place)) return fail(placeError(place))
    setState('loading')
    const about = get(fd, 'message')
    const row = {
      name, email,
      phone: get(fd, 'phone'),
      company: get(fd, 'company'),
      message: `${subject} free audit request. ${placeLine(place)}${about ? `\nAbout their business: ${about}` : ''}`,
      source,
      lead_source_page: source,
      lead_source_url: window.location.href,
    }
    const { error } = await supabase.from('leads').insert(row)
    if (error) return fail('Something went wrong. Please try again, or WhatsApp us.')
    sendLeadToCrm({ ...row, ...place })
    setState('success')
    ref.current?.reset()
  }

  if (state === 'success') {
    return (
      <div className="ba ba-thanks" role="status" id={id}>
        <h3>Thank you<span>.</span></h3>
        <p>We have your request for a free AI audit and will reach out within one working day.</p>
        <p>Meanwhile, see <Link href="/case-studies/">what we have built for manufacturers →</Link></p>
      </div>
    )
  }
  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="ba" aria-labelledby={hid} id={id}>
      <Title id={hid}>Book your free AI audit</Title>
      <label>Full name *<input name="name" type="text" autoComplete="name" maxLength={120} required /></label>
      <label>Work email *<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
      <div className="ba-row">
        <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={30} /></label>
        <label>Company<input name="company" type="text" autoComplete="organization" maxLength={160} /></label>
      </div>
      <div className="ba-row">
        <label>City *<input name="city" type="text" autoComplete="address-level2" maxLength={100} required /></label>
        <label>State *<input name="state" type="text" autoComplete="address-level1" maxLength={100} required /></label>
      </div>
      <label>Country *<input name="country" type="text" autoComplete="country-name" defaultValue="India" maxLength={100} required /></label>
      <label>Tell us about your business<textarea name="message" rows={3} maxLength={2000} /></label>
      <input className="ba-hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="ba-btn" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : 'Send message →'}</button>
      {state === 'error' && <p role="alert" className="ba-err">{err}</p>}
      <p className="ba-note">We use your details only to reply about your audit. No spam.</p>
    </form>
  )
}
