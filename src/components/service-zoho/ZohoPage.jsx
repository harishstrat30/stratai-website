import Link from 'next/link'
import AuditNext from '@/components/solutions/AuditNext'
import { Sample } from '../homepage/Samples'
import AuditForm from '../solutions/AuditForm'
import HeroForm from '../services-hub/HeroForm'
import { ZOHO_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, META, HERO, WHAT, SERVICES, SCORING, FORECAST, MANUFACTURERS, INTEGRATIONS, TIMELINE, COMPARISON, PROOF, FAQ, AUDIT, GUIDES, OTHERS,
} from './content'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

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
    <>
      <section className="sv-herodark" aria-labelledby="sp-h1">
        <div className="sp-wrap sp-hero">
          <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/services/">Services</Link> › Zoho CRM AI</nav>
          <div className="sv-hero-grid">
            <div>
              {/* The page's one H1 is the keyword line, shown under the brand headline with the look of the sub line; the brand headline keeps the look of the big headline (as a paragraph). */}
              <p className="sp-h1">A CRM your sales team <em>actually uses.</em></p>
              <h1 className="sv-sub" id="sp-h1">{HERO.sub}</h1>
              <p className="sp-lead"><b>StratAI {HERO.intro}</b> {HERO.intro2}</p>
              <div className="mk-tags" style={{ marginTop: '22px' }}>{HERO.tags.map(t => <span key={t} className="mk-tag">{t}</span>)}</div>
              <div className="sp-btns">
                <a href="#services" className="sp-btn sp-btn-line">What we do in Zoho</a>
                <a href="#timeline" className="sp-btn sp-btn-line">Timeline &amp; cost</a>
              </div>
              <p className="sp-reviewed">Reviewed by <Link href="/about-us/">{HERO.reviewer}</Link>, {HERO.reviewerRole}</p>
            </div>
            <HeroForm eyebrow={HERO.formEyebrow} heading={HERO.formH} source="services-zoho-crm-ai" subject="Zoho CRM AI page" button="Book my free AI audit" />
          </div>
        </div>
      </section>
      <section className="sp-paper ec-statbar" aria-label="Zoho CRM AI in numbers">
        <div className="sp-wrap ec-stats">
          {HERO.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
        </div>
      </section>
    </>
  )
}

function What() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="zh-what">
      <div className="sp-wrap ec-two">
        <div>
          <h2 id="zh-what">{WHAT.h2}</h2>
          <p className="b">{WHAT.lead}</p>
          <p className="p">{WHAT.p}<Link href={WHAT.link[1]} className="sp-a">{WHAT.link[0]}</Link>.</p>
        </div>
        <div className="ec-dark">
          <h3>{WHAT.card.h3}</h3>
          <p>{WHAT.card.p1}</p>
          <p>{WHAT.card.p2}</p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="sp-paper sp-sec" id="services" aria-labelledby="zh-services">
      <div className="sp-wrap">
        <div className="ec-chead">
          <div>
            <span className="sp-eyebrow">{SERVICES.eyebrow}</span>
            <h2 className="sp-h2" id="zh-services" style={{ margin: 0 }}>{SERVICES.h2}</h2>
          </div>
          <p className="sp-lead">{SERVICES.p}</p>
        </div>
        <div className="ec-caps">
          {SERVICES.items.map(c => (
            <article className="ec-cap" key={c.h}>
              <Sample id={c.sample} />
              <div className="ec-cb">
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                <div className="mk-chips">{c.chips.map(x => <span key={x} className="mk-chip">{x}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Card({ c, id }) {
  return (
    <article className="ec-pc" aria-labelledby={id}>
      <span className="sp-eyebrow">{c.eyebrow}</span>
      <h2 id={id}>{c.h2}</h2>
      <p className="b"><b>{c.lead[0]}</b>{c.lead[1]}</p>
      <ol className="ec-steps">{c.steps.map((s, i) => <li key={s}><i>{i + 1}</i>{s}</li>)}</ol>
      <div className="sp-visual"><Sample id={c.sample} /></div>
    </article>
  )
}

function ScoringForecast() {
  return (
    <section className="sp-cream sp-sec">
      <div className="sp-wrap ec-pi">
        <Card c={SCORING} id="zh-scoring" />
        <Card c={FORECAST} id="zh-forecast" />
      </div>
    </section>
  )
}

function Manufacturers() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="zh-man">
      <div className="sp-wrap">
        <Head eyebrow={MANUFACTURERS.eyebrow} h2={MANUFACTURERS.h2} p={MANUFACTURERS.p} id="zh-man" />
        <div className="zh-man">
          {MANUFACTURERS.items.map(([h, p]) => <article className="zh-mc" key={h}><h3>{h}</h3><p>{p}</p></article>)}
        </div>
        <p className="st-ind" style={{ marginTop: '26px', fontSize: '15px' }}>
          <b style={{ display: 'block', marginBottom: '8px' }}>{MANUFACTURERS.industryH}</b>
          {MANUFACTURERS.industries.map(([n, h], i) => <span key={h}>{i > 0 && ' · '}<Link href={h} className="sp-a" style={{ fontWeight: 500 }}>{n}</Link></span>)}
        </p>
      </div>
    </section>
  )
}

function Integrations() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="zh-int">
      <div className="sp-wrap">
        <Head eyebrow={INTEGRATIONS.eyebrow} h2={INTEGRATIONS.h2} p={INTEGRATIONS.p} id="zh-int" />
        <div className="sp-table mk-plat">
          <table>
            <thead><tr>{INTEGRATIONS.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{INTEGRATIONS.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mk-platnote"><Pieces list={INTEGRATIONS.note} /></p>
      </div>
    </section>
  )
}

function Timeline() {
  return (
    <section className="sp-paper sp-sec" id="timeline" aria-labelledby="zh-time">
      <div className="sp-wrap">
        <Head eyebrow={TIMELINE.eyebrow} h2={TIMELINE.h2} p={TIMELINE.p} id="zh-time" />
        <div className="mk-steps">
          {TIMELINE.steps.map(([t, h, p]) => <article className="mk-step" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function Comparison() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="zh-cmp">
      <div className="sp-wrap">
        <Head eyebrow={COMPARISON.eyebrow} h2={COMPARISON.h2} p={COMPARISON.p} id="zh-cmp" />
        <div className="sp-table zh-cmp">
          <table>
            <thead><tr>{COMPARISON.head.map((h, i) => <th key={i} scope="col" className={i === 1 ? 'us' : undefined}>{h}</th>)}</tr></thead>
            <tbody>{COMPARISON.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="zh-proof">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{PROOF.eyebrow}</span>
        <h2 className="sp-h2" id="zh-proof">{PROOF.h2}</h2>
        <div className="mk-proof">
          <figure className="mk-quote">
            <span className="tg">{PROOF.tag}</span>
            <blockquote>“{PROOF.quote}”</blockquote>
            <figcaption><b>{PROOF.by}</b>, {PROOF.byRole}</figcaption>
          </figure>
          <div className="sp-visual"><Sample id="kanban" /></div>
          <Link href={PROOF.case.href} className="sp-case">
            <span className="tg">{PROOF.case.tag}</span>
            <h3>{PROOF.case.h}</h3>
            <span className="go">{PROOF.case.link}</span>
          </Link>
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
          <AuditNext />
        </div>
        <AuditForm source="services-zoho-crm-ai" subject="Zoho CRM AI page" label={AUDIT.label} options={AUDIT.options} select2Label={AUDIT.select2Label} select2Options={AUDIT.select2Options} button="Book my free AI audit" />
      </div>
    </section>
  )
}

function Guides({ covers }) {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="sp-guides">
      <div className="sp-wrap">
        <Head h2={GUIDES.h2} id="sp-guides" />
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
    <section className="sp-cream sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-labelledby="zh-others">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="zh-others" style={{ fontSize: 'var(--fs-h2)' }}>{OTHERS.h2}</h2>
        <div className="mk-others">{OTHERS.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
        <div className="sp-links"><Link href={OTHERS.back[1]} className="sp-a">{OTHERS.back[0]}</Link></div>
      </div>
    </section>
  )
}

export default function ZohoPage({ covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: ZOHO_CSS }} />
      <Hero />
      <What />
      <Services />
      <ScoringForecast />
      <Manufacturers />
      <Integrations />
      <Timeline />
      <Comparison />
      <Proof />
      <Faq />
      <Audit />
      <Guides covers={covers} />
      <Others />
    </div>
  )
}
