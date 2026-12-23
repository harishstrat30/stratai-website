'use client'
import { useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { sendLeadToCrm, readPlace, placeError, placeLine } from '@/lib/crmLead'
import { AUDIT } from './content'
import AuditProof from './AuditProof'

// Saves a row in the `leads` table, like the contact form does. `email` is required by that table, so the form has a
// "Work email" field the PDF does not show. `source` tells these leads apart in the CMS.
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const get = (fd, k) => fd.get(k)?.toString().trim() || null

// Used by the Solutions hub and the Services hub: the options of the last select, its label and the lead source are props.
// `radio` shows the options as radio cards instead of a dropdown; `answerLabel` is how the answer reads in the note saved with the lead.
// With no options (`options={[]}`) the choice is left out altogether (used for a "what would you like to talk about?" form).
// `select2Radio` shows the second choice as radio buttons (none chosen at first) instead of a dropdown.
export default function AuditForm({ source = 'solutions', subject = 'Solutions page', label = 'System you’re interested in', options = AUDIT.systems, notesLabel = null, companyLabel = 'Company', button = 'Book my free AI audit', checksLabel = null, checks = [], select2Label = null, select2Options = [], select2Radio = false, radio = false, answerLabel = 'Interested in' }) {
  const ref = useRef()
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setState('loading'); setErr('')
    const fd = new FormData(ref.current)
    const name = get(fd, 'name'), company = get(fd, 'company'), phone = get(fd, 'phone'), email = (get(fd, 'email') || '').toLowerCase()
    const fail = msg => { setState('error'); setErr(msg) }
    if (!name || !company || !phone || !email) return fail('Name, company, work email and mobile number are required.')
    if (!EMAIL_OK.test(email)) return fail('Please enter a valid email address.')
    const place = readPlace(fd)
    if (placeError(place)) return fail(placeError(place))
    if (!fd.get('consent')) return fail('Please tick the box to agree to be contacted.')
    const system = get(fd, 'system'), notes = get(fd, 'notes'), tools = fd.getAll('check').map(String), second = get(fd, 'select2')
    const row = {
      name, email, phone, company,
      service_interest: system,
      message: `${subject} free audit request. ${placeLine(place)}${options.length ? ` ${answerLabel}: ${system || 'not chosen'}.` : ''}${second ? `
${select2Label}: ${second}` : ''}${tools.length ? `
${checksLabel}: ${tools.join(', ')}` : ''}${notes ? `
Notes: ${notes}` : ''}`,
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
      <div className="sp-audit-r">
        <div className="sp-form sp-done" role="status">
          <div className="sp-tick">✓</div>
          <h3>Request received</h3>
          <p>A co-founder will contact you within one working day to plan your free half-day audit.</p>
        </div>
        <AuditProof />
      </div>
    )
  }
  return (
    <div className="sp-audit-r">
      <form ref={ref} onSubmit={onSubmit} noValidate className="sp-form">
        <div className="sp-fgrid">
          <div className="sp-f"><label htmlFor="sp-name">Name *</label><input id="sp-name" name="name" type="text" autoComplete="name" required /></div>
          <div className="sp-f"><label htmlFor="sp-company">{companyLabel} *</label><input id="sp-company" name="company" type="text" autoComplete="organization" required /></div>
          <div className="sp-f"><label htmlFor="sp-email">Work email *</label><input id="sp-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
          <div className="sp-f"><label htmlFor="sp-phone">Mobile / WhatsApp *</label><input id="sp-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" required /></div>
          <div className="sp-f"><label htmlFor="sp-city">City *</label><input id="sp-city" name="city" type="text" autoComplete="address-level2" maxLength={100} required /></div>
          <div className="sp-f"><label htmlFor="sp-state">State *</label><input id="sp-state" name="state" type="text" autoComplete="address-level1" maxLength={100} required /></div>
          <div className="sp-f sp-full"><label htmlFor="sp-country">Country *</label><input id="sp-country" name="country" type="text" autoComplete="country-name" defaultValue="India" maxLength={100} required /></div>
          {options.length === 0 ? null : radio ? (
            <fieldset className="sp-full sp-radios">
              <legend>{label}</legend>
              <div>{options.map((o, i) => <label key={o}><input type="radio" name="system" value={o} defaultChecked={i === 0} /> <span>{o}</span></label>)}</div>
            </fieldset>
          ) : (
            <div className="sp-f sp-full"><label htmlFor="sp-system">{label}</label>
              <select id="sp-system" name="system" defaultValue={options[0]}>{options.map(o => <option key={o}>{o}</option>)}</select>
            </div>
          )}
          {select2Label && select2Radio && (
            <fieldset className="sp-full sp-radios">
              <legend>{select2Label}</legend>
              <div>{select2Options.map(o => <label key={o}><input type="radio" name="select2" value={o} /> <span>{o}</span></label>)}</div>
            </fieldset>
          )}
          {select2Label && !select2Radio && <div className="sp-f sp-full"><label htmlFor="sp-select2">{select2Label}</label><select id="sp-select2" name="select2" defaultValue={select2Options[0]}>{select2Options.map(o => <option key={o}>{o}</option>)}</select></div>}
          {checks.length > 0 && (
            <fieldset className="sp-full sp-checks">
              <legend>{checksLabel}</legend>
              {checks.map(c => <label key={c}><input type="checkbox" name="check" value={c} /> {c}</label>)}
            </fieldset>
          )}
          {notesLabel && <div className="sp-f sp-full"><label htmlFor="sp-notes">{notesLabel} <span style={{ fontWeight: 400, color: 'var(--text2)' }}>(optional)</span></label><textarea id="sp-notes" name="notes" rows={3} /></div>}
        </div>
        <label className="sp-consent"><input type="checkbox" name="consent" /> I agree to be contacted about this request.</label>
        {state === 'error' && <div role="alert" className="sp-err">{err}</div>}
        <button type="submit" className="sp-btn" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : button}</button>
      </form>
      <AuditProof />
    </div>
  )
}
