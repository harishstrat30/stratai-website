'use client'
import { useState, useEffect, useRef, Fragment } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import StratAILogo from '@/components/ui/StratAILogo'
import {
  TOP_MENU, SOLUTIONS, INDUSTRIES, SERVICE_GROUPS, CLAUDE_ZONE, HOW_WE_WORK, RESOURCES,
  PHONE_DISPLAY, PHONE_TEL, EMAIL, WHATSAPP_HREF, AUDIT_HREF, isActivePath,
} from '@/lib/nav'

const FEATURED_CASE = {
  href: '/case-studies/tirupur-buying-house-ai-shop-floor-pl-impact/',
  title: 'From shop floor to P&L impact: AI systems for a German buying house in Tirupur',
}

const HN_CSS = `
.hn-strip{background:var(--bg-dark);color:#fff;font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid #262626}
.hn-strip-in{max-width:1280px;margin:0 auto;padding:0 24px;height:34px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.hn-strip a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;min-height:28px}
.hn-partner{color:var(--orange-ink)}
.hn-partner:hover{color:#fff}
.hn-strip-r{display:flex;gap:22px;color:#9A9B9D}
.hn-strip-r a:hover{color:#fff}
.hn-strip-r a[href^="mailto:"]{text-transform:none;letter-spacing:.03em}
.hn-bar{position:sticky;top:0;z-index:200;height:67px;background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);display:flex;align-items:center}
.hn-bar-in{max-width:1280px;margin:0 auto;padding:0 24px;width:100%;height:100%;display:flex;align-items:center;gap:6px}
.hn-logo{flex:none;margin-right:10px;text-decoration:none}
.hn-nav{display:flex;align-items:stretch;gap:2px;flex:1;height:100%}
.hn-nav > div{display:flex}
.hn-link{display:inline-flex;align-items:center;gap:6px;height:100%;padding:0 8px;margin-bottom:-1px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;font-family:var(--font-body);font-size:var(--fs-small);font-weight:500;letter-spacing:0;text-transform:none;color:var(--text2);text-decoration:none;white-space:nowrap;cursor:pointer;transition:color .15s,border-color .15s}
.hn-link:hover{color:var(--text)}
.hn-link.on,.hn-link.open{color:var(--text);border-bottom-color:var(--orange-ink)}
.hn-link svg{opacity:.6;transition:transform .18s}
.hn-link.open svg{transform:rotate(180deg)}
.hn-dot{width:6px;height:6px;border-radius:50%;background:var(--orange);animation:czpulse 2.5s ease infinite}
.hn-cta{flex:none;padding:10px 12px;border:1px solid var(--orange);border-radius:var(--r-btn);background:#fff;color:var(--orange-ink);font-family:var(--font-body);font-size:var(--fs-card);font-weight:600;letter-spacing:0;text-transform:none;text-decoration:none;white-space:nowrap;transition:background .15s,color .15s,border-color .15s}
.hn-cta:hover{background:var(--orange);border-color:var(--orange);color:var(--on-audit-btn)}
.hn-panel.k-resources{grid-template-columns:minmax(0,1fr)}
.hn-overlay{position:fixed;inset:0;z-index:150;background:transparent;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.hn-panel{position:absolute;left:0;right:0;top:100%;margin:6px auto 0;width:calc(100% - 48px);max-width:1232px;display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:40px;padding:30px 40px 32px;background:#fff;border:1px solid var(--border);border-radius:var(--r-btn);box-shadow:0 22px 54px rgba(0,0,0,.16);transition:opacity .16s ease,transform .16s ease}
.hn-eyebrow{margin:0 0 18px;font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--text2)}
.hn-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;align-content:start}
.hn-item{display:flex;gap:12px;padding:14px 16px;border-radius:var(--r-btn);background:var(--bg3);text-decoration:none;color:inherit;transition:background .15s}
.hn-item:hover{background:var(--bg4)}
.hn-item b{display:block;margin-bottom:3px;font-size:15px;font-weight:600;color:var(--text)}
.hn-item .d{display:block;font-size:var(--fs-small);line-height:1.45;color:var(--text2)}
.hn-abbr{flex:none;height:fit-content;margin-top:2px;padding:3px 7px;border:1px solid rgba(253,105,7,.25);border-radius:3px;background:#fff;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.05em;color:var(--orange-ink)}
.hn-all{align-self:end;font-family:var(--font-body);font-size:var(--fs-small);font-weight:600;letter-spacing:0;text-transform:none;color:var(--orange-ink);text-decoration:none}
.hn-all:hover{text-decoration:underline}
.hn-card{display:flex;flex-direction:column;padding:24px;border:1px solid var(--border);border-top:2px solid var(--orange);border-radius:var(--r-sm);background:var(--bg3)}
.hn-card .e{margin:0 0 12px;font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--text2)}
.hn-card h3{margin:0 0 10px;font-family:var(--font-display);font-size:var(--fs-h3);font-weight:600;letter-spacing:-.02em;line-height:1.25;color:var(--text)}
.hn-card p{margin:0 0 18px;font-size:14px;line-height:1.55;color:var(--text2)}
.hn-card .btn{display:block;margin-top:auto;padding:12px 14px;border-radius:var(--r-btn);border:1px solid var(--orange);background:#fff;color:var(--orange-ink);text-align:center;transition:background .15s,color .15s;font-family:var(--font-body);font-size:var(--fs-card);font-weight:600;letter-spacing:0;text-transform:none;text-decoration:none}
.hn-card .btn:hover{background:var(--orange);color:var(--on-audit-btn)}
.hn-card .ln{margin-top:auto;padding-top:14px;font-family:var(--font-body);font-size:var(--fs-small);font-weight:600;letter-spacing:0;text-transform:none;color:var(--orange-ink);text-decoration:none}
.hn-card .ln:hover{text-decoration:underline}
.hn-card .btn + .ln{margin-top:12px;padding-top:0;text-align:center}
.hn-burger{display:none;margin-left:auto;margin-right:-8px;flex-direction:column;gap:5px;padding:8px;background:none;border:0;cursor:pointer}
.hn-burger span{display:block;width:22px;height:2px;border-radius:2px;background:var(--text);transition:all .25s ease}
.hn-mob{position:fixed;inset:0;top:67px;z-index:199;display:flex;flex-direction:column;background:#fff;border-top:1px solid var(--border)}
.hn-mob-list{flex:1;overflow-y:auto}
.hn-acc,.hn-mob-link{display:flex;align-items:center;justify-content:space-between;width:100%;padding:16px 20px;border:0;border-bottom:1px solid var(--border);background:#fff;font-family:var(--font-body);font-size:var(--fs-body);font-weight:500;letter-spacing:0;text-transform:none;color:var(--text);text-align:left;text-decoration:none;cursor:pointer}
.hn-acc.open{background:var(--orange-light);color:var(--orange-ink)}
.hn-acc svg{transition:transform .18s}
.hn-acc.open svg{transform:rotate(180deg)}
.hn-sub{padding:6px 0 10px;background:var(--orange-light);border-bottom:1px solid #FFD9C2}
.hn-sub .g{padding:10px 30px 4px;font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#5D5E60}
.hn-sub a{display:flex;align-items:center;gap:12px;padding:10px 30px;font-size:15px;color:var(--text);text-decoration:none}
.hn-sub a i{min-width:30px;font-style:normal;font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--orange-ink)}
.hn-sub a.all{font-family:var(--font-body);font-size:var(--fs-small);font-weight:600;letter-spacing:0;text-transform:none;color:var(--orange-ink)}
.hn-mob-bar{padding:14px 20px 18px;border-top:1px solid var(--border);background:#fff}
.hn-mob-bar .cta{display:block;padding:14px;border-radius:var(--r-btn);border:1px solid var(--orange);background:#fff;color:var(--orange-ink);text-align:center;font-family:var(--font-body);font-size:var(--fs-card);font-weight:600;letter-spacing:0;text-transform:none;text-decoration:none}
.hn-mob-bar .two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.hn-mob-bar .two a{display:block;padding:12px;border:1px solid var(--border2);border-radius:var(--r-btn);background:#fff;color:var(--text);text-align:center;font-family:var(--font-body);font-size:var(--fs-small);font-weight:500;letter-spacing:0;text-transform:none;text-decoration:none}
/* Eight menu items plus the button have to fit inside the same 1232px column as the page content (logo on the content's left edge,
   button on its right edge), so the spacing above is already the tight one. Slightly tighter again just above the phone-menu width. */
@media (max-width:1300px){
  .hn-cta{font-size:var(--fs-small)}
}
@media (max-width:1259px){
  .hn-link{padding:0 6px}
  .hn-logo{margin-right:6px}
  .hn-cta{padding:9px 10px}
}
@media (max-width:1220px){
  .hn-strip,.hn-nav,.hn-cta{display:none}
  .hn-burger{display:flex}
}
/* the page column is 24px from the edge, 18px on phones (sp-wrap), so the logo and menu button sit on it too */
@media (max-width:640px){
  .hn-bar-in{padding:0 18px}
}
`

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// A link to another site (the Handbook) is a plain anchor that opens in a new tab; every other menu link is a Next.js Link.
function Item({ href, name, desc, lead, external, onNavigate }) {
  const inner = (
    <>
      {lead}
      <span><b>{name}{external ? <span aria-hidden="true"> ↗</span> : null}</b><span className="d">{desc}</span></span>
    </>
  )
  if (external) return <a href={href} className="hn-item" target="_blank" rel="noopener noreferrer" onClick={onNavigate}>{inner}</a>
  return <Link href={href} className="hn-item" onClick={onNavigate}>{inner}</Link>
}

function Panel({ k, go }) {
  const abbr = a => <span className="hn-abbr">{a}</span>
  const num = n => <span className="hn-abbr">{n}</span>
  switch (k) {
    case 'solutions':
      return (
        <>
          <div>
            <p className="hn-eyebrow">AI Advantage Systems · Results you can measure</p>
            <div className="hn-cols">
              {SOLUTIONS.map(s => <Item key={s.slug} href={`/solutions/${s.slug}/`} name={s.name} desc={s.desc} lead={abbr(s.abbr)} onNavigate={go} />)}
              <Link href="/solutions/" className="hn-all" onClick={go}>View all solutions →</Link>
            </div>
          </div>
          <div className="hn-card">
            <p className="e">Start here</p>
            <h3>Free half-day AI audit</h3>
            <p>3–5 AI use cases ranked by P&amp;L impact. No fee, no commitment.</p>
            <Link href={AUDIT_HREF} className="btn" onClick={go}>Book your free AI audit</Link>
            <Link href="/engagement-model/" className="ln" onClick={go}>See how we work →</Link>
          </div>
        </>
      )
    case 'industries':
      return (
        <>
          <div>
            <p className="hn-eyebrow">AI built for your sector</p>
            <div className="hn-cols">
              {INDUSTRIES.map(i => <Item key={i.slug} href={`/industries/${i.slug}/`} name={i.name} desc={i.desc} onNavigate={go} />)}
              <Link href="/industries/" className="hn-all" onClick={go}>View all industries →</Link>
            </div>
          </div>
          <div className="hn-card plain">
            <p className="e">Featured case study</p>
            <h3>{FEATURED_CASE.title}</h3>
            <Link href={FEATURED_CASE.href} className="ln" onClick={go}>Read the case study →</Link>
          </div>
        </>
      )
    case 'services':
      return (
        <>
          <div>
            <div className="hn-cols">
              {/* each group: its label across both columns, then its cards two to a row, so the groups line up with each other */}
              {SERVICE_GROUPS.map((g, gi) => (
                <Fragment key={g.label}>
                  <p className="hn-eyebrow" style={{ gridColumn: '1 / -1', margin: gi ? '10px 0 0' : 0 }}>{g.label}</p>
                  {g.items.map(s => <Item key={s.slug} href={`/services/${s.slug}/`} name={s.name} desc={s.desc} onNavigate={go} />)}
                </Fragment>
              ))}
            </div>
            <Link href="/services/" className="hn-all" onClick={go} style={{ display: 'inline-block', marginTop: '22px' }}>View all services →</Link>
          </div>
          <div className="hn-card plain">
            <p className="e">Looking for Claude agents?</p>
            <h3>Ready-to-deploy Claude solutions, live in 28 days</h3>
            <Link href="/claude-solutions/" className="ln" onClick={go}>Explore Claude Zone →</Link>
          </div>
        </>
      )
    case 'claude-zone':
      return (
        <>
          <div>
            <p className="hn-eyebrow">Claude Zone · Built on Anthropic&apos;s Claude</p>
            <div className="hn-cols">
              {CLAUDE_ZONE.map(c => <Item key={c.href} href={c.href} name={c.name} desc={c.desc} onNavigate={go} />)}
            </div>
          </div>
          <div className="hn-card">
            <p className="e">Claude-native</p>
            <h3>Production-ready, not a pilot</h3>
            <p>Built directly on the Claude API, set up on your workflows and data, live in 28 days.</p>
            <Link href={AUDIT_HREF} className="btn" onClick={go}>Book your free AI audit</Link>
          </div>
        </>
      )
    case 'how-we-work':
      return (
        <>
          <div>
            <p className="hn-eyebrow">From first conversation to P&amp;L impact</p>
            <div className="hn-cols">
              {HOW_WE_WORK.map(s => <Item key={s.n} href={s.href} name={s.name} desc={s.desc} lead={num(s.n)} onNavigate={go} />)}
              <Link href="/engagement-model/" className="hn-all" onClick={go}>See the full process →</Link>
            </div>
          </div>
          <div className="hn-card plain">
            <p className="e">Why a long-term retainer?</p>
            <h3>The 6-month P&amp;L horizon</h3>
            <p>Months 1–3 diagnose and build. Months 4–5 adoption and early signals. Month 6 onward, visible financial results.</p>
            <Link href={AUDIT_HREF} className="btn" onClick={go}>Book your free AI audit</Link>
          </div>
        </>
      )
    case 'resources':
      return (
        <div className="hn-cols">
          <p className="hn-eyebrow" style={{ margin: 0, gridColumn: '1 / -1' }}>Learn</p>
          {RESOURCES.learn.map(r => <Item key={r.href} href={r.href} name={r.name} desc={r.desc} external={r.external} onNavigate={go} />)}
        </div>
      )
    default:
      return null
  }
}

// Mobile accordion contents (same structure as the desktop menu).
function MobileSub({ k, go }) {
  const L = ({ href, children, lead, all, external }) => external
    ? <a href={href} onClick={go} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a>
    : <Link href={href} onClick={go} className={all ? 'all' : undefined}>{lead && <i>{lead}</i>}{children}</Link>
  switch (k) {
    case 'solutions':
      return <>{SOLUTIONS.map(s => <L key={s.slug} href={`/solutions/${s.slug}/`} lead={s.abbr}>{s.name}</L>)}<L all href="/solutions/">All solutions →</L></>
    case 'industries':
      return <>{INDUSTRIES.map(i => <L key={i.slug} href={`/industries/${i.slug}/`}>{i.name}</L>)}<L all href="/industries/">All industries →</L></>
    case 'services':
      return <>{SERVICE_GROUPS.map(g => (
        <div key={g.label}>
          <div className="g">{g.label}</div>
          {g.items.map(s => <L key={s.slug} href={`/services/${s.slug}/`}>{s.name}</L>)}
        </div>
      ))}<L all href="/services/">All services →</L></>
    case 'claude-zone':
      return <>{CLAUDE_ZONE.map(c => <L key={c.href} href={c.href}>{c.name}</L>)}</>
    case 'how-we-work':
      return <>{HOW_WE_WORK.map(s => <L key={s.n} href={s.href} lead={s.n}>{s.name}</L>)}<L all href="/engagement-model/">The full process →</L></>
    case 'resources':
      return (
        <>
          <div className="g">Learn</div>
          {RESOURCES.learn.map(r => <L key={r.href} href={r.href} external={r.external}>{r.name}</L>)}
          <L all href="/knowledge-hub/">Knowledge Hub →</L>
        </>
      )
    default:
      return null
  }
}

export default function HeaderNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(null)       // desktop dropdown key
  const [mobileOpen, setMobileOpen] = useState(false)
  const [acc, setAcc] = useState(null)         // mobile accordion key
  const timer = useRef(null)

  const openMenu = k => { clearTimeout(timer.current); setOpen(k) }
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(null), 140) }
  const closeNow = () => { clearTimeout(timer.current); setOpen(null) }
  const closeAll = () => { closeNow(); setMobileOpen(false); setAcc(null) }

  useEffect(() => { closeAll() }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') closeAll() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: HN_CSS }} />

      {/* Top strip: Registered partner badge, phone, email (scrolls away, the bar below stays) */}
      <div className="hn-strip">
        <div className="hn-strip-in">
          <Link href="/claude-partner/" className="hn-partner">Anthropic Registered Partner</Link>
          <div className="hn-strip-r">
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      </div>

      <header className="hn-bar">
        <div className="hn-bar-in">
          <Link href="/" className="hn-logo" aria-label="StratAI home">
            <StratAILogo size={32} dark={false} animated={true} showText={true} showTM={true} />
          </Link>

          <nav className="hn-nav" aria-label="Main">
            {TOP_MENU.map(item => {
              const isOpen = open === item.key
              // While another menu is open, only that one looks selected
              const active = isActivePath(pathname, item.match) && (!open || isOpen)
              const cls = 'hn-link' + (active ? ' on' : '') + (isOpen ? ' open' : '')
              if (!item.menu) return <Link key={item.key} href={item.href} className={cls}>{item.label}</Link>
              return (
                <div key={item.key} onMouseEnter={() => openMenu(item.key)} onMouseLeave={closeSoon}>
                  <Link href={item.href} className={cls} aria-haspopup="true" aria-expanded={isOpen}
                    onFocus={() => openMenu(item.key)} onClick={closeNow}>
                    {item.dot && <span className="hn-dot" />}
                    {item.label}<Chevron />
                  </Link>
                  {isOpen && (
                    <div className={`hn-panel k-${item.key}`} role="region" aria-label={`${item.label} menu`}>
                      <Panel k={item.key} go={closeNow} />
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <Link href={AUDIT_HREF} className="hn-cta">Book your free AI audit</Link>

          <button className="hn-burger" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                transform: mobileOpen ? (i === 0 ? 'translateY(7px) rotate(45deg)' : i === 2 ? 'translateY(-7px) rotate(-45deg)' : 'scaleX(0)') : 'none',
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </header>

      {open && <div className="hn-overlay" onMouseEnter={closeSoon} onClick={closeNow} aria-hidden="true" />}

      {mobileOpen && (
        <div className="hn-mob" role="dialog" aria-label="Menu">
          <div className="hn-mob-list">
            {TOP_MENU.map(item => {
              if (!item.menu) return <Link key={item.key} href={item.href} className="hn-mob-link" onClick={closeAll}>{item.label}</Link>
              const isOpen = acc === item.key
              return (
                <div key={item.key}>
                  <button className={'hn-acc' + (isOpen ? ' open' : '')} aria-expanded={isOpen} onClick={() => setAcc(isOpen ? null : item.key)}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>{item.dot && <span className="hn-dot" />}{item.label}</span>
                    <Chevron />
                  </button>
                  {isOpen && <div className="hn-sub"><MobileSub k={item.key} go={closeAll} /></div>}
                </div>
              )
            })}
          </div>
          <div className="hn-mob-bar">
            <Link href={AUDIT_HREF} className="cta" onClick={closeAll}>Book your free AI audit</Link>
            <div className="two">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={PHONE_TEL}>Call us</a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
