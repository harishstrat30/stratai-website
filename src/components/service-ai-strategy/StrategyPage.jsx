import Link from 'next/link'
import AuditNext from '@/components/solutions/AuditNext'
import { Sample } from '../homepage/Samples'
import AuditForm from '../solutions/AuditForm'
import HeroForm from '../services-hub/HeroForm'
import { STRATEGY_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, META, HERO, WHAT, DELIVERABLES, PROCESS, READINESS, LEADS, VENDOR, PROOF, TEAM, FAQ, AUDIT, GUIDES, OTHERS,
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
    <section className="sv-herodark" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/services/">Services</Link> › AI strategy consulting</nav>
        <div className="sv-hero-grid">
          <div>
            {/* The page's one H1 is the keyword line, shown under the brand headline with the look of the sub line; the brand headline keeps the look of the big headline (as a paragraph). */}
            <p className="sp-h1">An AI strategy you build — <em>not file away.</em></p>
            <h1 className="sv-sub" id="sp-h1">{HERO.sub}</h1>
            <p className="sp-lead"><b>StratAI’s {HERO.intro}</b> {HERO.intro2}</p>
            <div className="st-tags" style={{ marginTop: '22px' }}>{HERO.tags.map(t => <span key={t} className="st-tag">{t}</span>)}</div>
            <div className="sp-btns">
              <a href="#deliverables" className="sp-btn sp-btn-line">See what you get</a>
              <a href="#process" className="sp-btn sp-btn-line">How it works</a>
            </div>
            <p className="sp-reviewed">Reviewed by <Link href="/about-us/">{HERO.reviewer}</Link>, {HERO.reviewerRole}</p>
          </div>
          <HeroForm eyebrow={HERO.formEyebrow} heading={HERO.formH} source="services-ai-strategy" subject="AI strategy consulting page" />
        </div>
      </div>
    </section>
  )
}

function What() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="st-what-l">
      <div className="sp-wrap st-two">
        {[['l', WHAT.left], ['r', WHAT.right]].map(([k, c]) => (
          <div key={k}>
            <h2 id={`st-what-${k}`}>{c.h2}</h2>
            <p className="b">{c.lead}</p>
            <p className="p">{c.p}<Link href={c.link[1]}>{c.link[0]}</Link>.</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Deliverables() {
  return (
    <section className="sp-cream sp-sec" id="deliverables" aria-labelledby="st-del">
      <div className="sp-wrap">
        <Head eyebrow={DELIVERABLES.eyebrow} h2={DELIVERABLES.h2} p={DELIVERABLES.p} id="st-del" />
        <div className="st-cards">
          {DELIVERABLES.items.map(d => (
            <article className="st-card" key={d.h}>
              <Sample id={d.sample} />
              <div className="st-cb"><h3>{d.h}</h3><p>{d.p}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="sp-paper sp-sec" id="process" aria-labelledby="st-proc">
      <div className="sp-wrap">
        <Head eyebrow={PROCESS.eyebrow} h2={PROCESS.h2} p={PROCESS.p} id="st-proc" />
        <div className="st-steps">
          {PROCESS.steps.map(s => (
            <article className="st-step" key={s.h}>
              <div className="t">{s.tag}</div>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
              <Link href={s.href} className="sp-a">{s.link}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Readiness() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="st-ready">
      <div className="sp-wrap st-ready">
        <div>
          <span className="sp-eyebrow">{READINESS.eyebrow}</span>
          <h2 className="sp-h2" id="st-ready">{READINESS.h2}</h2>
          <p className="sp-lead">{READINESS.p}</p>
          <div className="lk">{READINESS.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
        </div>
        <ol className="st-q">{READINESS.questions.map((q, i) => <li key={q}><b>{i + 1}</b>{q}</li>)}</ol>
      </div>
    </section>
  )
}

function Leads() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="st-leads">
      <div className="sp-wrap">
        <Head eyebrow={LEADS.eyebrow} h2={LEADS.h2} p={LEADS.p} id="st-leads" />
        <div className="st-sys">
          {LEADS.systems.map(([n, t, h]) => <Link key={h} href={h} className="st-sysc"><h3>{n}</h3><span>{t}</span></Link>)}
        </div>
        <p className="st-ind"><b>{LEADS.industryH}</b>{LEADS.industries.map(([n, h], i) => <span key={h}>{i > 0 && ' · '}<Link href={h}>{n}</Link></span>)}</p>
      </div>
    </section>
  )
}

function Vendor() {
  return (
    <section className="sp-dark sp-sec sv-vendor" aria-labelledby="st-vendor">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{VENDOR.eyebrow}</span>
        <h2 className="sp-h2" id="st-vendor">{VENDOR.h2}</h2>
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

function Proof({ team }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="st-proof">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{PROOF.eyebrow}</span>
        <h2 className="sp-h2" id="st-proof">{PROOF.h2}</h2>
        <div className="st-proof">
          {PROOF.items.map(c => (
            <Link href={c.href} className="sp-case" key={c.href}>
              <span className="tg">{c.tag}</span>
              <h3>{c.h}</h3>
              <span className="go">{PROOF.link}</span>
            </Link>
          ))}
          <figure className="st-quote">
            <blockquote>“{PROOF.quote}”</blockquote>
            <figcaption><b>{PROOF.by}</b>, {PROOF.byRole}</figcaption>
          </figure>
        </div>
        <div className="st-lead">
          <h3>{TEAM.h}</h3>
          <div className="st-lead-row">
          <div className="st-members">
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
          </div>
          <div className="st-meet">
            <b>{TEAM.cta.h}</b>
            <p>{TEAM.cta.p}</p>
            <a href={TEAM.cta.href} className={"sp-btn" + (/^Book your free AI audit/.test(TEAM.cta.label) ? " audit-btn" : "")}>{TEAM.cta.label}</a>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="sp-faq">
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
          <AuditNext />
        </div>
        <AuditForm source="services-ai-strategy" subject="AI strategy consulting page" label={AUDIT.label} options={AUDIT.options} notesLabel={AUDIT.notesLabel} />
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
      </div>
    </section>
  )
}

function Others() {
  return (
    <section className="sp-paper sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-labelledby="st-others">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="st-others" style={{ fontSize: 'var(--fs-h2)' }}>{OTHERS.h2}</h2>
        <div className="st-others">{OTHERS.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
        <div className="sp-links"><Link href={OTHERS.back[1]} className="sp-a">{OTHERS.back[0]}</Link></div>
      </div>
    </section>
  )
}

export default function StrategyPage({ team = [], covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: STRATEGY_CSS }} />
      <Hero />
      <What />
      <Deliverables />
      <Process />
      <Readiness />
      <Leads />
      <Vendor />
      <Proof team={team} />
      <Faq />
      <Audit />
      <Guides covers={covers} />
      <Others />
    </div>
  )
}
