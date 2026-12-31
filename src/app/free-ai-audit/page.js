import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import BookAuditForm from '@/components/ui/BookAuditForm'
import { BOOK_AUDIT_CSS } from '@/components/ui/bookAuditStyles'
import AuditNext from '@/components/solutions/AuditNext'
import { AUDIT_NEXT_CSS } from '@/components/solutions/styles'
import { Hero, Section, Btn, JsonLd, wrap } from '@/components/pages/blocks'
import { pageServiceSchema, faqSchema, webPageSchema } from '@/lib/schema'
import { WHATSAPP_HREF } from '@/lib/nav'

export const metadata = withSocial({
  title: { absolute: 'Free Half-Day AI Audit for Manufacturers | No Fee, No Commitment | StratAI™' },
  description: 'Book a free half-day AI audit. We spend half a day with your leadership and operations teams and give you 3–5 AI use cases ranked by P&L impact. No fee, no commitment.',
  keywords: ['free ai audit manufacturing', 'ai audit for manufacturers', 'ai use cases ranked by p&l', 'ai readiness assessment india'],
  openGraph: {
    title: 'Free Half-Day AI Audit for Manufacturers | StratAI™',
    description: '3–5 AI use cases ranked by P&L impact. No fee, no commitment.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/free-ai-audit/')

const HAPPENS = [
  { t: 'Leadership briefing', d: 'Your business model, current operations and strategic priorities.' },
  { t: 'Operations walkthrough', d: 'Where the real friction lives, not where management assumes it does.' },
  { t: 'Data maturity assessment', d: 'What data exists, where it lives and what is ready to use.' },
  { t: 'Shortlist of 3–5 AI use cases', d: 'Ranked by P&L impact and specific to your business.' },
]

const FAQS = [
  { question: 'Is the free AI audit really free?', answer: 'Yes. The half-day audit has no fee and no commitment.' },
  { question: 'Who should attend the audit?', answer: 'We spend the half day with your leadership team and your operations teams, so both the business priorities and the shop-floor reality are in the room.' },
  { question: 'What do we get at the end of the audit?', answer: 'A shortlist of 3–5 AI use cases ranked by P&L impact, specific to your business, plus a clear picture of where AI can create real advantage before you spend a rupee.' },
  { question: 'What happens after the audit?', answer: 'If you want to go further, the next step is a paid 1-month deep dive into your processes, data, systems and people, ending in a full AI implementation roadmap. There is no obligation to take it.' },
]

export default function FreeAuditPage() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <JsonLd data={[
        pageServiceSchema({ name: 'Free half-day AI audit', description: metadata.description, serviceType: 'AI Audit', path: '/free-ai-audit/' }),
        webPageSchema({ path: '/free-ai-audit/', name: 'Free half-day AI audit', description: metadata.description, dateModified: '2026-12-21' }),
        faqSchema(FAQS),
      ]} />

      <Hero dark
        crumbs={[{ name: 'How We Work', url: '/engagement-model/' }, { name: 'Free AI Audit', url: '/free-ai-audit/' }]}
        title="Free half-day AI audit for your plant."
        intro="We spend half a day with your leadership and operations teams. No fee. No commitment. You leave with 3–5 AI use cases ranked by P&L impact."
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Btn href="#audit" audit>Book your free AI audit</Btn>
          <Btn href="/engagement-model/" ghost dark>See the full process</Btn>
        </div>
      </Hero>

      <Section eyebrow="The half day" title="What happens in the audit">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '16px' }}>
          {HAPPENS.map((h, i) => (
            <div key={h.t} style={{ padding: '24px', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--orange-ink)', marginBottom: '12px' }}>{String(i + 1).padStart(2, '0')}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3-sm)', fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 8px', color: 'var(--text)' }}>{h.t}</h3>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: 'var(--text2)' }}>{h.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="The outcome" title="What you leave with" bg="var(--bg2)" narrow>
        <p style={{ fontSize: '18px', lineHeight: 1.75, color: 'var(--text)', margin: 0, borderLeft: '4px solid var(--orange)', paddingLeft: '24px' }}>
          You leave with a clear picture of where AI can create real advantage in your business, before spending a rupee.
        </p>
      </Section>

      <Section eyebrow="Questions" title="About the free AI audit" narrow>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {FAQS.map((f, i) => (
            <details key={f.question} className="cs-faq" open={i === 0} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-card)', background: 'var(--bg)', padding: '18px 22px' }}>
              <summary style={{ fontWeight: 600, fontSize: '16px', color: 'var(--text)' }}>{f.question}</summary>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text2)', margin: '12px 0 0' }}>{f.answer}</p>
            </details>
          ))}
        </div>
        <style dangerouslySetInnerHTML={{ __html: '.cs-faq summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px}.cs-faq summary::-webkit-details-marker{display:none}.cs-faq summary::before{content:"▶";font-size:12px}.cs-faq[open] summary::before{content:"▼"}' }} />
      </Section>

      <section id="book-audit" className="own-cta" style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', background: 'var(--bg-dark)', color: '#fff', padding: 'var(--sec-y) 0', scrollMarginTop: '80px' }}>
        <div style={{ ...wrap, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '48px', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.03em', fontSize: 'var(--fs-h2)', fontWeight: 600, lineHeight: 1.15, margin: '0 0 18px' }}>Book your free AI audit.</h2>
            <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'rgba(255,255,255,0.8)', margin: '0 0 26px', maxWidth: '460px' }}>Tell us about your plant and we will set up the half day. Prefer to talk first? Message us on WhatsApp.</p>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>Chat on WhatsApp</a>
            <style dangerouslySetInnerHTML={{ __html: AUDIT_NEXT_CSS }} />
            <AuditNext />
          </div>
          {/* the same "Book your free AI audit" form as on How we work and the home page (--cream is the card colour it uses) */}
          <div style={{ '--cream': '#F5F5F5' }}>
            <style dangerouslySetInnerHTML={{ __html: BOOK_AUDIT_CSS }} />
            <BookAuditForm id="audit" source="free-ai-audit" subject="Free AI audit page" level="h3" />
          </div>
        </div>
      </section>
    </div>
  )
}
