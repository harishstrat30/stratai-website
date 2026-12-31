import { withSocial } from '@/lib/seo'
import Link from 'next/link'
import { FaqList, JsonLd, Section } from '@/components/pages/blocks'
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schema'
import ContactForm from '@/components/ui/ContactForm'
import MapPin, { MAP_GREY } from '@/components/ui/MapPin'

export const metadata = withSocial({
  title: { absolute: 'Contact StratAI™ | AI Consulting for Manufacturers | Book Free Half-Day Audit' },
  description: 'Contact StratAI to book your free half-day AI audit. We identify 3–5 high-value AI use cases for your manufacturing business — no fee, no commitment.',
  keywords: [
    'ai consulting services', 'ai for manufacturing companies', 'ai implementation partner',
    'manufacturer ai partner', 'industrial ai services', 'free AI audit manufacturing',
  ],
}, '/contact/')

const PHONE = '+918925313148'
const PHONE_DISPLAY = '+91 89253 13148'
const ADDRESS = 'Stratworks Consulting LLP, Suite #P3A-025, Viya Workspace Phase 3, No. 4-5/2, Shri Maharishi Tech Park, Om Namasivaya Nagar, Thudiyalur Road, Saravanampatti, Coimbatore 641035.'
// Google Maps listing of the building the office is in (Viya Workspace Phase-3, Shri Maharishi Tech Park).
const GMB = 'https://share.google/U20h9EMbxrjQC2HPw'
const HOURS = [
  { day: 'Monday – Friday', time: '9:30 AM – 6:00 PM', open: true },
  { day: 'Saturday',        time: 'Closed',             open: false },
  { day: 'Sunday',          time: 'Closed',             open: false },
]

const STEPS = [
  { t: 'We reply within one working day', d: 'Send the form, email hello@stratai.io or message us on WhatsApp. We reply within one working day to fix a time for the audit.' },
  { t: 'We spend a half day on your plant', d: 'The free half-day audit is held with your leadership team and your operations teams, so the business priorities and the shop-floor reality are both in the room.' },
  { t: 'You get 3–5 ranked use cases', d: 'You leave with a shortlist of 3–5 AI use cases ranked by P&L impact. There is no fee and no commitment to go further.' },
]

const FAQS = [
  { question: 'How soon will StratAI reply?', answer: 'Within one working day. You can reach us on the form, at hello@stratai.io or on WhatsApp at +91 89253 13148.' },
  { question: 'Is the free AI audit really free?', answer: 'Yes. The half-day audit has no fee and no commitment. If you want to go further, the next step is a paid 1-month deep dive, and there is no obligation to take it.' },
  { question: 'Where is StratAI based?', answer: 'In Coimbatore, Tamil Nadu: Viya Workspace, Saravanampatti. We work with manufacturers across India.' },
  { question: 'Do you only work with manufacturers?', answer: 'Our AI consulting is for manufacturers. Claude training and Claude implementation are open to organisations in any industry.' },
]

export default function ContactPage() {
  return (
    <>
    <JsonLd data={[webPageSchema({ path: '/contact/', name: 'Contact StratAI', description: 'Contact StratAI to book your free half-day AI audit. We identify 3 to 5 high-value AI use cases for your manufacturing business, with no fee and no commitment.', type: 'ContactPage', dateModified: '2026-12-23' }), breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact/' }]), faqSchema(FAQS)]} />
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      {/* ── Hero + Form ── */}
      <div style={{ padding: 'var(--sec-y) 0 0', background: 'var(--bg-dark)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(16px,4vw,24px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px,5vw,80px)', alignItems: 'start' }} className="contact-grid">

          {/* Left — info */}
          <div style={{ paddingBottom: 'var(--sec-y)', '--text': '#fff', '--text2': 'rgba(255,255,255,.78)', '--text3': '#9A9B9D', '--orange-ink': 'var(--orange)', '--border': 'rgba(255,255,255,.16)' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h1)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.1, color: 'var(--text)', marginBottom: '18px' }}>Book your free<br />half-day AI audit —<br />talk to StratAI.</h1>
            <p style={{ fontSize: '17px', color: 'var(--text2)', lineHeight: '1.7', marginBottom: '36px', maxWidth: '400px' }}>
              AI consulting services for manufacturing companies in India. Tell us about your business — we identify 3–5 high-value AI use cases, no fee, no commitment. Your manufacturer AI partner responds within one working day.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>

              {/* Email */}
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: '5px' }}>EMAIL</div>
                <a href="mailto:hello@stratai.io" style={{ fontSize: 'var(--fs-card)', color: 'var(--orange-ink)', textDecoration: 'none' }}>hello@stratai.io</a>
              </div>

              {/* Phone + WhatsApp */}
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: '5px' }}>PHONE / WHATSAPP</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
                  <a href={`tel:${PHONE}`} style={{ fontSize: 'var(--fs-card)', color: 'var(--text)', textDecoration: 'none' }}>{PHONE_DISPLAY}</a>
                  <a
                    href="https://wa.me/918925313148?text=Hi%20StratAI%2C%20I%20came%20across%20your%20website%20and%20would%20like%20to%20know%20more%20about%20AI%20Advantage%20Systems%20for%20my%20business."
                    target="_blank" rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '11px 20px', borderRadius: 'var(--r-btn)', background: '#25D366', color: '#000', fontSize: 'var(--fs-card)', fontWeight: 600, textDecoration: 'none' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Chat on WhatsApp
                  </a>
                </div>
                <div style={{ fontSize: 'var(--fs-small)', color: 'var(--text2)' }}>Harish Kumaar Anandaraj · Co-Founder, StratAI</div>
              </div>

              {/* Address */}
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: '5px' }}>OFFICE ADDRESS</div>
                <a href={GMB} target="_blank" rel="noopener noreferrer" style={{ fontSize: 'var(--fs-small)', color: 'var(--text2)', textDecoration: 'none', lineHeight: '1.65', display: 'block' }}>
                  {ADDRESS}
                </a>
              </div>

              {/* Office Hours */}
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: '8px' }}>OFFICE HOURS</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {HOURS.map(h => (
                    <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>
                      <span style={{ fontSize: 'var(--fs-small)', color: 'var(--text2)' }}>{h.day}</span>
                      <span style={{ fontSize: 'var(--fs-small)', fontWeight: h.open ? 600 : 400, color: h.open ? 'var(--orange-ink)' : 'var(--text3)' }}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right — form */}
          <div className="own-cta" style={{ paddingBottom: 'var(--sec-y)' }}>
            <div style={{ background: '#fff', color: 'var(--text)', borderRadius: 'var(--r-card)', padding: 'clamp(20px,3vw,32px)' }}>
              <ContactForm source="contact-page" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Google Map ── */}
      <div style={{ borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'var(--sec-y-sm) clamp(16px,4vw,24px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--orange-ink)', letterSpacing: '0.1em', marginBottom: '6px' }}>FIND US</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2-article)', fontWeight: 600, letterSpacing: '-0.03em', color: 'var(--text)', margin: 0 }}>Our Office</h2>
            </div>
            <a
              href={GMB}
              target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '11px 20px', borderRadius: 'var(--r-btn)', border: '1px solid var(--border)', fontSize: 'var(--fs-card)', fontWeight: 600, color: 'var(--text2)', textDecoration: 'none' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Open in Google Maps
            </a>
          </div>

          <div style={{ position: 'relative', borderRadius: 'var(--r-card)', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <iframe
              src="https://www.google.com/maps?q=Viya+Workspace+Phase-3+Saravanampatti+Coimbatore&ll=11.0786422,76.9995455&z=17&output=embed"
              width="100%"
              height="420"
              style={{ border: 0, display: 'block', filter: MAP_GREY }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="StratAI Office — Saravanampatti, Coimbatore"
            />
            <MapPin />
          </div>

          <div style={{ marginTop: '14px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="2" style={{ flexShrink: 0, marginTop: '2px' }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span style={{ fontSize: 'var(--fs-small)', color: 'var(--text2)', lineHeight: 1.65 }}>{ADDRESS}</span>
          </div>
        </div>
      </div>


      <Section eyebrow="After you get in touch" title="What happens after you contact StratAI?">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '16px', marginBottom: '20px' }}>
          {STEPS.map((st, i) => (
            <div key={st.t} style={{ padding: '24px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--orange-ink)', marginBottom: '12px' }}>{String(i + 1).padStart(2, '0')}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3-sm)', fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 8px', color: 'var(--text)' }}>{st.t}</h3>
              <p style={{ fontSize: 'var(--fs-card)', lineHeight: 1.65, color: 'var(--text2)', margin: 0 }}>{st.d}</p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 'var(--fs-card)', lineHeight: 1.7, color: 'var(--text2)', margin: 0 }}>
          Read how the full engagement runs on <Link href="/engagement-model/" style={{ color: 'var(--orange-ink)' }}>how we work</Link>, see what we have delivered in our <Link href="/case-studies/" style={{ color: 'var(--orange-ink)' }}>case studies</Link>, browse our <Link href="/services/" style={{ color: 'var(--orange-ink)' }}>services</Link>, or meet the team on <Link href="/about-us/" style={{ color: 'var(--orange-ink)' }}>about us</Link>.
        </p>
      </Section>

      <Section bg="var(--bg2)" eyebrow="Questions" title="What do people ask before they contact us?">
        <FaqList items={FAQS} />
      </Section>

    </div>
    </>
  )
}
