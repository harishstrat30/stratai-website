import Link from 'next/link'
import { withSocial } from '@/lib/seo'
import { DEFAULT_OG_IMAGE } from '@/lib/og'
import { BOOK_AUDIT_CSS } from '@/components/ui/bookAuditStyles'

// The page every "Book your free AI audit" form sends the visitor to after the request is saved (see goToThankYou() in src/lib/crmLead.js).
// It shows the forms' own thank-you card (same text and look as the message in BookAuditForm.jsx) on a page of its own, with nothing else on it.
// Not indexed, not in the sitemap. First built 2026-12-31 as a full page with a hero; the owner did not like that, so it is the card only.
export const metadata = withSocial({
  title: { absolute: 'Thank you | Free AI Audit Request Received | StratAI™' },
  description: 'We have your request for a free AI audit and will reach out within one working day.',
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Thank you | StratAI™',
    description: 'We have your request for a free AI audit and will reach out within one working day.',
    images: [DEFAULT_OG_IMAGE],
  },
}, '/free-ai-audit/thank-you/')

export default function ThankYouPage() {
  return (
    <div style={{ '--cream': '#fff', background: 'var(--bg2)', padding: 'var(--sec-y) 24px', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style dangerouslySetInnerHTML={{ __html: BOOK_AUDIT_CSS + '.ty-card{width:100%;max-width:560px;border:1px solid var(--border)}.ty-card h1{font-family:var(--font-display);font-size:var(--fs-h2);font-weight:600;line-height:1.15;letter-spacing:-.02em;margin:0 0 14px;color:var(--text)}.ty-card h1 span{color:var(--orange-ink)}' }} />
      <div className="ba ba-thanks ty-card" role="status">
        <h1>Thank you<span>.</span></h1>
        <p>We have your request for a free AI audit and will reach out within one working day.</p>
        <p>Meanwhile, see <Link href="/case-studies/">what we have built for manufacturers →</Link></p>
      </div>
    </div>
  )
}
