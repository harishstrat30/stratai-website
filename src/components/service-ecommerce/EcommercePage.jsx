import Link from 'next/link'
import AuditNext from '@/components/solutions/AuditNext'
import { Sample } from '../homepage/Samples'
import AuditForm from '../solutions/AuditForm'
import HeroForm from '../services-hub/HeroForm'
import { ECOMMERCE_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, META, HERO, WHAT, CAPABILITIES, PRICING, INVENTORY, MARKETPLACES, WHO, SETUP, RESULTS, PROOF, FAQ, AUDIT, GUIDES, OTHERS,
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
          <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/services/">Services</Link> › E-commerce AI</nav>
          <div className="sv-hero-grid">
            <div>
              {/* The page's one H1 is the keyword line, shown under the brand headline with the look of the sub line; the brand headline keeps the look of the big headline (as a paragraph). */}
              <p className="sp-h1">Grow marketplace sales — <em>without burning margin.</em></p>
              <h1 className="sv-sub" id="sp-h1">{HERO.sub}</h1>
              <p className="sp-lead"><b>StratAI {HERO.intro}</b> {HERO.intro2}</p>
              <p className="mk-plat-h">{HERO.platformsH}</p>
              <div className="mk-tags">{HERO.platforms.map(p => <span key={p} className="mk-tag">{p}</span>)}</div>
              <div className="sp-btns">
                <a href="#capabilities" className="sp-btn sp-btn-line">What the AI does</a>
                <a href="#faq" className="sp-btn sp-btn-line">Cost, SKUs &amp; FAQs</a>
              </div>
              <p className="sp-reviewed">Reviewed by <Link href="/about-us/">{HERO.reviewer}</Link>, {HERO.reviewerRole}</p>
            </div>
            <HeroForm eyebrow={HERO.formEyebrow} heading={HERO.formH} source="services-ecommerce-ai" subject="E-commerce AI page" companyLabel="Brand" companyPlaceholder="Brand name" button="Book my free AI audit" />
          </div>
        </div>
      </section>
      <section className="sp-paper ec-statbar" aria-label="E-commerce AI in numbers">
        <div className="sp-wrap ec-stats">
          {HERO.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
        </div>
      </section>
    </>
  )
}

function What() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ec-what">
      <div className="sp-wrap ec-two">
        <div>
          <h2 id="ec-what">{WHAT.h2}</h2>
          <p className="b">{WHAT.lead}</p>
          <p className="p">{WHAT.p}</p>
        </div>
        <div className="ec-dark">
          <h3>{WHAT.card.h3}</h3>
          <p>{WHAT.card.p}</p>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  return (
    <section className="sp-paper sp-sec" id="capabilities" aria-labelledby="ec-caps">
      <div className="sp-wrap">
        <div className="ec-chead">
          <div>
            <span className="sp-eyebrow">{CAPABILITIES.eyebrow}</span>
            <h2 className="sp-h2" id="ec-caps" style={{ margin: 0 }}>{CAPABILITIES.h2}</h2>
          </div>
          <p className="sp-lead">{CAPABILITIES.p}</p>
        </div>
        <div className="ec-caps">
          {CAPABILITIES.items.map(c => (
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

function PricingInventory() {
  return (
    <section className="sp-cream sp-sec">
      <div className="sp-wrap ec-pi">
        <Card c={PRICING} id="ec-pricing" />
        <Card c={INVENTORY} id="ec-inventory" />
      </div>
    </section>
  )
}

function Marketplaces() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ec-mp">
      <div className="sp-wrap">
        <Head eyebrow={MARKETPLACES.eyebrow} h2={MARKETPLACES.h2} p={MARKETPLACES.p} id="ec-mp" />
        <div className="sp-table mk-plat">
          <table>
            <thead><tr>{MARKETPLACES.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {MARKETPLACES.rows.map(([p, s, w]) => (
                <tr key={p}><td>{p}</td><td><span className={'ec-sup' + (s === 'Native' ? ' native' : '')}>{s}</span></td><td>{w}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mk-platnote"><Pieces list={MARKETPLACES.note} /></p>
      </div>
    </section>
  )
}

function Who() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ec-who">
      <div className="sp-wrap">
        <Head eyebrow={WHO.eyebrow} h2={WHO.h2} id="ec-who" />
        <div className="mk-who">
          {WHO.items.map(c => (
            <article className="mk-wc" key={c.h}>
              <h3>{c.h}</h3>
              <ul>{c.bullets.map(b => <li key={b}>{b}</li>)}</ul>
              <Link href={c.href} className="sp-a">{c.link}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Setup() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ec-setup">
      <div className="sp-wrap">
        <Head eyebrow={SETUP.eyebrow} h2={SETUP.h2} p={SETUP.p} id="ec-setup" />
        <div className="mk-steps">
          {SETUP.steps.map(([t, h, p]) => <article className="mk-step" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function Results() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ec-results">
      <div className="sp-wrap">
        <Head eyebrow={RESULTS.eyebrow} h2={RESULTS.h2} p={RESULTS.p} id="ec-results" />
        <div className="ec-res">{RESULTS.items.map(([b, s]) => <div className="ec-resc" key={b}><b>{b}</b><span>{s}</span></div>)}</div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ec-proof">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{PROOF.eyebrow}</span>
        <h2 className="sp-h2" id="ec-proof">{PROOF.h2}</h2>
        <div className="mk-proof">
          <figure className="mk-quote">
            <span className="tg">{PROOF.tag}</span>
            <blockquote>“{PROOF.quote}”</blockquote>
            <figcaption><b>{PROOF.by}</b>, {PROOF.byRole}</figcaption>
          </figure>
          <div className="sp-visual"><Sample id="segments" /></div>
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
    <section className="sp-cream sp-sec" id="faq" aria-labelledby="sp-faq">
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
        <AuditForm source="services-ecommerce-ai" subject="E-commerce AI page" label={AUDIT.label} options={AUDIT.options} companyLabel={AUDIT.companyLabel} checksLabel={AUDIT.checksLabel} checks={AUDIT.checks} button="Book my free AI audit" />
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
    <section className="sp-cream sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-labelledby="ec-others">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="ec-others" style={{ fontSize: 'var(--fs-h2)' }}>{OTHERS.h2}</h2>
        <div className="mk-others">{OTHERS.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
        <div className="sp-links"><Link href={OTHERS.back[1]} className="sp-a">{OTHERS.back[0]}</Link></div>
      </div>
    </section>
  )
}

export default function EcommercePage({ covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: ECOMMERCE_CSS }} />
      <Hero />
      <What />
      <Capabilities />
      <PricingInventory />
      <Marketplaces />
      <Who />
      <Setup />
      <Results />
      <Proof />
      <Faq />
      <Audit />
      <Guides covers={covers} />
      <Others />
    </div>
  )
}
