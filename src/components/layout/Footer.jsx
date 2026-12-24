import Link from 'next/link'
import { getSettings } from '@/lib/supabase'
import StratAILogo from '@/components/ui/StratAILogo'
import { SOLUTIONS, INDUSTRIES, SERVICES, AUDIT_HREF, RESOURCES, LINKEDIN_HREF, INSTAGRAM_HREF, YOUTUBE_HREF, WHATSAPP_HREF } from '@/lib/nav'
import { MAP_LINK } from '@/components/about/content'

// The four icons in the footer, in this order. The pictures are in public/social/<key>.webp.
const SOCIAL = [
  { key: 'whatsapp',  href: WHATSAPP_HREF,  label: 'Chat with StratAI on WhatsApp (opens in a new tab)' },
  { key: 'linkedin',  href: LINKEDIN_HREF,  label: 'StratAI on LinkedIn (opens in a new tab)' },
  { key: 'instagram', href: INSTAGRAM_HREF, label: 'StratAI on Instagram (opens in a new tab)' },
  { key: 'youtube',   href: YOUTUBE_HREF,   label: 'StratAI on YouTube (opens in a new tab)' },
]

// The AI Handbook lives on its own site, so its footer link is a plain anchor that opens in a new tab (the address comes from the menu in nav.js).
const HANDBOOK = RESOURCES.learn.find(r => r.external)

export default async function Footer() {
  const s = await getSettings().catch(() => ({}))
  const year = new Date().getFullYear()
  return (
    <footer style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', background: 'var(--bg-dark)', borderTop: '1px solid #262626' }}>

      {/* ── Compelling CTA band ── */}
      <div className="footer-cta" style={{ borderBottom: '1px solid #262626', padding: 'var(--sec-y) clamp(16px,4vw,24px)' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--orange-ink)', letterSpacing: '0.12em', marginBottom: '18px' }}>
            YOUR NEXT MOVE
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.15, color: '#fff', marginBottom: '18px' }}>
            Your competitor is building<br />
            <span style={{ background: 'linear-gradient(135deg, var(--orange) 0%, #FF8A3D 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              AI advantage right now.
            </span>
          </h2>
          <p style={{ fontSize: 'var(--fs-lead)', color: 'rgba(255,255,255,0.85)', maxWidth: '520px', margin: '0 auto 36px', lineHeight: '1.65' }}>
            Start your free half-day audit. We identify 3–5 high-value AI use cases specific to your business. There is no fee and no commitment.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href={AUDIT_HREF} className="audit-btn" style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', background: 'var(--orange)', border: '1px solid var(--orange)', fontSize: 'var(--fs-card)', fontWeight: 600, color: 'var(--on-orange)', textDecoration: 'none' }}>
              Book your free AI audit
            </Link>
            <Link href="/engagement-model/" style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', fontSize: 'var(--fs-card)', fontWeight: 600, color: 'rgba(255,255,255,0.95)', textDecoration: 'none' }}>
              How we work
            </Link>
          </div>
        </div>
      </div>

      {/* ── Footer columns ── */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(28px,4vw,48px) clamp(16px,4vw,24px) clamp(24px,4vw,40px)' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr', gap: '36px', marginBottom: '40px' }}>
          <div>
            {/* Logo with ™ */}
            <div style={{ marginBottom: '14px' }}>
              <StratAILogo size={36} dark={true} animated={false} showText={true} showTM={true} />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'var(--fs-small)', lineHeight: '1.65', maxWidth: '280px', marginBottom: '18px' }}>
              Building AI Advantage Systems for mid-market manufacturing companies. Measurable in your P&L within 6 months.
            </p>
            <a href="mailto:hello@stratai.io" className="ft-contact" style={{ color: 'var(--orange-ink)', fontSize: 'var(--fs-small)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>
              hello@stratai.io
            </a>
            <a href="tel:+918925313148" className="ft-contact" style={{ color: 'rgba(255,255,255,0.92)', fontSize: 'var(--fs-small)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>
              +91 89253 13148
            </a>
            {/* the address opens the office's Google listing (same link as the Contact, About and Home pages) */}
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Open the StratAI office in Google Maps" style={{ display: 'block', fontSize: 'var(--fs-small)', color: 'rgba(255,255,255,0.85)', lineHeight: '1.6', marginBottom: '12px', textDecoration: 'none' }}>
              Suite #P3A-025, Viya Workspace Phase 3,<br />No. 4-5/2, Shri Maharishi Tech Park,<br />Om Namasivaya Nagar, Thudiyalur Road,<br />Saravanampatti, Coimbatore 641035.
            </a>
            {/* Social and contact icons, no boxes (the owner's own icon set, cut into public/social/): WhatsApp, LinkedIn, Instagram, YouTube.
                Each link keeps a text label for screen readers, and each icon sits in a 40px square, a comfortable tap size on a phone. */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}>
              {SOCIAL.map(item => (
                <a key={item.key} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} className="ft-social">
                  <img src={`/social/${item.key}.webp`} alt="" width="40" height="40" loading="lazy" decoding="async" />
                </a>
              ))}
            </div>
          </div>

          {[
            {
              label: 'SOLUTIONS',
              links: [['/solutions/', 'All Solutions'], ...SOLUTIONS.map(s => [`/solutions/${s.slug}/`, `${s.name} (${s.abbr})`])],
            },
            {
              label: 'INDUSTRIES',
              links: [['/industries/', 'All Industries'], ...INDUSTRIES.map(i => [`/industries/${i.slug}/`, i.name])],
            },
            {
              label: 'SERVICES',
              links: [['/services/', 'All Services'], ...SERVICES.map(s => [`/services/${s.slug}/`, s.name])],
            },
            {
              label: 'COMPANY',
              links: [
                ['/about-us/', 'About Us'],
                ['/case-studies/', 'Case Studies'],
                ['/engagement-model/', 'How We Work'],
                ['/claude-solutions/', 'Claude Zone'],
                ['/knowledge-hub/', 'Knowledge Hub'],
                ['/testimonials/', 'Testimonials'],
                ...(HANDBOOK ? [[HANDBOOK.href, HANDBOOK.name, true]] : []),
                ['/contact/', 'Contact'],
              ],
            },
          ].map(col => (
            <div key={col.label}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.7)', marginBottom: '14px' }}>{col.label}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {col.links.map(([href, label, external]) => {
                  const style = { color: 'rgba(255,255,255,0.9)', fontSize: 'var(--fs-small)', textDecoration: 'none', transition: 'color 0.15s' }
                  return external ? (
                    <a key={href} href={href} className="ft-link" style={style} target="_blank" rel="noopener noreferrer">
                      {label}<span aria-hidden="true">&nbsp;↗</span>
                    </a>
                  ) : (
                    <Link key={href} href={href} className="ft-link" style={style}>
                      {label}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="footer-base" style={{ borderTop: '1px solid #262626', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgba(255,255,255,0.65)' }}>
            © {year} STRATWORKS CONSULTING LLP · ALL RIGHTS RESERVED.
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgba(255,255,255,0.65)' }}>
            COIMBATORE, INDIA · AI ADVANTAGE SYSTEMS FOR MANUFACTURING
          </span>
        </div>
      </div>
    </footer>
  )
}
