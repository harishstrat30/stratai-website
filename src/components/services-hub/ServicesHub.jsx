import Link from 'next/link'
import { Sample } from '../homepage/Samples'
import AuditForm from '../solutions/AuditForm'
import HeroForm from './HeroForm'
import MobileCta from './MobileCta'
import { SERVICES_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, META, HERO, WHAT, COMPARE, SERVICES, CLAUDE, VENDOR, PROOF, TEAM, FAQ, AUDIT, GUIDES,
} from './content'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const initials = (n = '') => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()

// Text pieces: a plain string, or [label, href] for a link.
function Pieces({ list }) {
  return list.map((p, i) => (typeof p === 'string' ? p : <Link key={i} href={p[1]} className="sp-a">{p[0]}</Link>))
}

function Head({ eyebrow, h2, p, id }) {
  return (
    <>
      {eyebrow && <span className="sp-eyebrow">{eyebrow}</span>}
      <h2 className="sp-h2" id={id}>{h2}</h2>
      {p && <p className="sp-lead">{p}</p>}
    </>
  )
}

function Hero() {
  return (
    <section className="sv-herodark" id="sv-hero" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › Services</nav>
        <div className="sv-hero-grid">
          <div>
            <span className="sp-eyebrow">{HERO.eyebrow}</span>
            <h1 className="sp-h1" id="sp-h1">AI consulting that doesn’t stop at <em>the slide deck.</em></h1>
            <p className="sv-sub">{HERO.sub}</p>
            <p className="sp-lead"><b>StratAI</b> {HERO.intro}</p>
            <p className="sp-ask">{HERO.askH}</p>
            <div className="sp-chips">{HERO.chips.map(([t, h]) => <a key={t} href={h} className="sp-chip">{t}</a>)}</div>
            <div className="sp-btns">
              <a href="#audit" className="sp-btn">Book your free AI audit</a>
              <a href="#compare" className="sp-btn sp-btn-line">Compare services</a>
            </div>
            <p className="sp-reviewed">
              <Link href="/claude-partner/">Anthropic Claude Partner Network member</Link>
            </p>
          </div>
          <HeroForm />
        </div>
      </div>
    </section>
  )
}

function What() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="sp-what">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="sp-what">{WHAT.h2}</h2>
        <p className="sp-bold" style={{ fontSize: '18px', lineHeight: 1.6, maxWidth: '820px', margin: '0 0 10px' }}><b>{WHAT.lead}</b> {WHAT.p}</p>
        <p style={{ fontSize: '16px', margin: 0 }}><Pieces list={WHAT.see} /></p>
        <div className="sv-stages">
          {WHAT.stages.map(([n, h, t]) => <div className="sv-stage" key={n}><i>{n}</i><b>{h}</b><span>{t}</span></div>)}
        </div>
      </div>
    </section>
  )
}

function Compare() {
  return (
    <section className="sp-cream sp-sec" id="compare" aria-labelledby="sp-compare">
      <div className="sp-wrap">
        <Head eyebrow={COMPARE.eyebrow} h2={COMPARE.h2} p={COMPARE.p} id="sp-compare" />
        <div className="sp-table">
          <table>
            <thead><tr>{COMPARE.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {COMPARE.rows.map(([name, slug, when, get, powers]) => (
                <tr key={slug}>
                  <td><Link href={`/services/${slug}/`}>{name}</Link></td>
                  <td>{when}</td><td>{get}</td><td>{powers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Service({ s, i }) {
  const reversed = i % 2 === 1
  return (
    <section className={`sp-sys ${reversed ? 'rev sp-cream' : 'sp-paper'}`} id={s.id} aria-labelledby={`${s.id}-h`}>
      <div className="sp-wrap sp-sys-grid">
        <div>
          <span className="sp-kicker">{s.stage}</span>
          <h3 id={`${s.id}-h`}>{s.h3}</h3>
          <p className="sp-slead">{s.lead}</p>
          <ul>{s.bullets.map(b => <li key={b}>{b}</li>)}</ul>
          <p className="sv-get">You get: {s.get}</p>
          <dl className="sp-dl">
            <dt>Powers</dt>
            <dd>{s.powers.map(([n, h], k) => <span key={h}>{k > 0 && ' · '}<Link href={h}>{n}</Link></span>)}</dd>
            <dt>Read more</dt>
            <dd><ul>{s.read.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul></dd>
          </dl>
          <div className="sp-btns">
            <Link href={`/services/${s.slug}/`} className="sp-btn">Explore {s.name} →</Link>
            <a href="#audit" className="sp-a">Talk to us about this</a>
          </div>
        </div>
        <div className="sp-visual"><Sample id={s.sample} /></div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <>
      <section className="sp-paper sp-sec" style={{ paddingBottom: '56px' }} aria-labelledby="sp-services">
        <div className="sp-wrap"><Head eyebrow={SERVICES.eyebrow} h2={SERVICES.h2} p={SERVICES.p} id="sp-services" /></div>
      </section>
      {SERVICES.items.map((s, i) => <Service key={s.id} s={s} i={i} />)}
    </>
  )
}

function Claude() {
  return (
    <section className="sp-paper sp-sec" style={{ borderTop: '1px solid var(--line)' }} aria-labelledby="sp-claude">
      <div className="sp-wrap sv-claude">
        <div>
          <h2 className="sp-h2" id="sp-claude">{CLAUDE.h2}</h2>
          <p className="sp-lead">{CLAUDE.p}</p>
        </div>
        <div className="sv-outline">{CLAUDE.links.map(([t, h]) => <Link key={h} href={h} className="sp-btn sp-btn-line">{t}</Link>)}</div>
      </div>
    </section>
  )
}

function Vendor() {
  return (
    <section className="sp-dark sp-sec sv-vendor" aria-labelledby="sp-vendor">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{VENDOR.eyebrow}</span>
        <h2 className="sp-h2" id="sp-vendor">{VENDOR.h2}</h2>
        <p className="sp-lead"><Pieces list={VENDOR.p} /></p>
        <div className="sv-vendor-wrap">
          <table>
            <thead><tr>{VENDOR.head.map((h, i) => <th key={i} scope="col" className={i === 2 ? 'us' : undefined}>{h}</th>)}</tr></thead>
            <tbody>{VENDOR.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="sp-proof">
      <div className="sp-wrap">
        <Head eyebrow={PROOF.eyebrow} h2={PROOF.h2} p={PROOF.p} id="sp-proof" />
        <div className="sv-proof3">
          {PROOF.items.map(c => (
            <Link href={c.href} className="sp-case" key={c.href}>
              <span className="tg">{c.tag}</span>
              <h3>{c.h}</h3>
              <span className="go">{PROOF.link}</span>
            </Link>
          ))}
        </div>
        <div className="sv-quotes">
          {PROOF.quotes.map(q => (
            <figure className="sv-quote" key={q.by}>
              <span className="tg">{q.tag}</span>
              <blockquote>“{q.q}”</blockquote>
              <figcaption><b>{q.by}</b>, {q.role}</figcaption>
            </figure>
          ))}
        </div>
        <div className="sp-links"><Link href={PROOF.all[1]} className="sp-a">{PROOF.all[0]}</Link></div>
      </div>
    </section>
  )
}

function Team({ team }) {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="sp-team">
      <div className="sp-wrap sp-two">
        <div>
          <h2 className="sp-h2" id="sp-team">{TEAM.h2}</h2>
          <p className="sp-teamtext">{TEAM.p}</p>
          <Link href={TEAM.visit[1]} className="sp-a">{TEAM.visit[0]}</Link>
        </div>
        <div className="sv-leads">
          <b>{TEAM.leadsH}</b>
          {TEAM.members.map(m => {
            const row = team.find(t => (t.name || '').split(' ')[0].toLowerCase() === m.key)
            const photo = m.photo || row?.avatar_url
            return (
              <div className="sp-member" key={m.key}>
                <div className="sp-photo">{photo ? <img src={photo} alt={m.name} loading="lazy" decoding="async" /> : <span>{initials(m.name)}</span>}</div>
                <div>
                  <b>{m.name}</b>
                  <p>{m.role}</p>
                  {row?.linkedin_url && <a href={row.linkedin_url} {...ext}>LinkedIn</a>}
                </div>
              </div>
            )
          })}
          <Link href={TEAM.about[1]} className="sp-a">{TEAM.about[0]}</Link>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="sp-faq">
      <div className="sp-wrap">
        <div className="sp-faq">
          <Head eyebrow={FAQ.eyebrow} h2={FAQ.h2} id="sp-faq" />
          <div style={{ marginTop: '32px' }}>
            {FAQ.items.map(f => (
              <div className="sp-faq-i" key={f.q}>
                <h3>{f.q}</h3>
                <p><Pieces list={f.a} /></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Audit() {
  return (
    <section className="sp-dark sp-sec" id="audit" aria-labelledby="sp-audit">
      <div className="sp-wrap sp-audit">
        <div>
          <span className="sp-eyebrow">{AUDIT.eyebrow}</span>
          <h2 className="sp-h2" id="sp-audit">{AUDIT.h2}</h2>
          <p className="sp-lead">{AUDIT.p}</p>
          <div className="sp-rather">
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={WHATSAPP} {...ext}>WhatsApp us</a>
          </div>
        </div>
        <AuditForm source="services" subject="Services page" label={AUDIT.label} options={AUDIT.options} />
      </div>
    </section>
  )
}

function Guides({ covers }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="sp-guides">
      <div className="sp-wrap">
        <Head h2={GUIDES.h2} p={GUIDES.p} id="sp-guides" />
        <div className="sp-guides cg">
          {GUIDES.items.map(g => (
            <Link href={`/blog/${g.slug}/`} className="sp-guide" key={g.slug}>
              <img src={covers[g.slug] || `/blog-covers/${g.slug}.webp`} alt="" width="1280" height="720" loading="lazy" decoding="async" />
              <div><small>{g.tag}</small><h3>{g.t}</h3></div>
            </Link>
          ))}
        </div>
        <div className="sp-links">{GUIDES.links.map(([t, h]) => <Link key={h} href={h} className="sp-a">{t}</Link>)}</div>
      </div>
    </section>
  )
}

export default function ServicesHub({ team = [], covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: SERVICES_CSS }} />
      <Hero />
      <What />
      <Compare />
      <Services />
      <Claude />
      <Vendor />
      <Proof />
      <Team team={team} />
      <Faq />
      <Audit />
      <Guides covers={covers} />
      <MobileCta />
    </div>
  )
}
