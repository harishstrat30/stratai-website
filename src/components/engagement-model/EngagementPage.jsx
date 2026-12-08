import Link from 'next/link'
import AuditNext from '@/components/solutions/AuditNext'
import AuditProof from '@/components/solutions/AuditProof'
import { Sample } from '../homepage/Samples'
import BookAuditForm from '../ui/BookAuditForm'
import { BOOK_AUDIT_CSS } from '../ui/bookAuditStyles'
import MobileCta from '../services-hub/MobileCta'
import { ENGAGE_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, META, HERO, HORIZON, GLANCE, ROADMAP, JOURNEY, STAGES, RETAINER, TIMELINE, CHANGE, NEED, PROOF, FAQ, AUDIT, NEXT, GUIDES,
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

function Horizon() {
  return (
    <figure className="hw-hz" role="img" aria-label={HORIZON.alt}>
      <div className="hw-hz-h" aria-hidden="true"><b>{HORIZON.title}</b><span>{HORIZON.tag}</span></div>
      <div className="hw-hz-bars" aria-hidden="true">
        {HORIZON.bars.map(b => <i key={b.m} className={b.tone} style={{ height: `${b.h}%` }} />)}
      </div>
      <div className="hw-hz-lab" aria-hidden="true">
        {HORIZON.bars.map(b => <div key={b.m}><b>{b.m}</b><small>{b.l}</small></div>)}
      </div>
      <div className="hw-hz-leg" aria-hidden="true">
        {HORIZON.legend.map(([t, l]) => <span key={t} className={t}>{l}</span>)}
      </div>
    </figure>
  )
}

function Hero() {
  return (
    <section className="sv-herodark hw-hero" id="sv-hero" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › How we work</nav>
        <div className="sv-hero-grid">
          <div>
            <span className="sp-eyebrow">{HERO.eyebrow}</span>
            <h1 className="sp-h1" id="sp-h1">From first conversation to <em>P&amp;L impact.</em></h1>
            <p className="sv-sub">{HERO.sub}</p>
            <p className="sp-lead"><b>{HERO.flow}</b>{HERO.flow2}</p>
            <div className="sp-btns">
              <a href="#audit" className="sp-btn audit-btn">Book your free AI audit</a>
              <a href="#stages" className="sp-btn sp-btn-line">See the 5 stages</a>
            </div>
          </div>
          <Horizon />
        </div>
      </div>
    </section>
  )
}

function Glance() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="hw-glance">
      <div className="sp-wrap">
        <Head eyebrow={GLANCE.eyebrow} h2={GLANCE.h2} p={GLANCE.p} id="hw-glance" />
        <div className="sp-table hw-glance">
          <table>
            <thead><tr>{GLANCE.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {GLANCE.rows.map(([n, name, dur, fee, get]) => (
                <tr key={n}>
                  <td><i>{n}</i><b>{name}</b></td>
                  <td>{dur}</td>
                  <td><span className={`hw-fee ${fee.toLowerCase()}`}>{fee}</span></td>
                  <td>{get}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Roadmap() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="hw-roadmap">
      <div className="sp-wrap ec-two">
        <div>
          <h2 id="hw-roadmap">{ROADMAP.h2}</h2>
          <p className="b">{ROADMAP.lead}</p>
          <p className="p"><Pieces list={ROADMAP.p} /></p>
        </div>
        <div className="hw-rcard">
          <h3>{ROADMAP.card.h3}</h3>
          <ul>{ROADMAP.card.items.map((it, i) => <li key={i}><Pieces list={it} /></li>)}</ul>
        </div>
      </div>
    </section>
  )
}

function Stage({ s, i }) {
  const [label, href, kind] = s.cta
  const cls = 'sp-btn' + (kind === 'line' ? ' sp-btn-line' : '') + (/^Book your free AI audit/.test(label) ? ' audit-btn' : '')
  return (
    <section id={s.id} className={`sp-sys hw-stage ${i % 2 ? 'sp-cream rev' : 'sp-paper'}`} aria-labelledby={`${s.id}-h`}>
      <div className="sp-wrap sp-sys-grid">
        <div>
          <span className="sp-kicker">{s.kicker}</span>
          <h3 id={`${s.id}-h`}>{s.h3}</h3>
          <p className="sp-slead">{s.lead}</p>
          <ul>{s.bullets.map(b => <li key={b}>{b}</li>)}</ul>
          <p className="hw-out"><b>Outcome:</b> {s.outcome}</p>
          <div className="sp-btns">
            {href.startsWith('#') ? <a href={href} className={cls}>{label}</a> : <Link href={href} className={cls}>{label}</Link>}
            {s.decision && <span className="hw-dec">Decision point: <b>{s.decision}</b></span>}
          </div>
          {s.more && <p style={{ margin: '16px 0 0' }}><Link href={s.more[1]} className="sp-a">{s.more[0]} →</Link></p>}
        </div>
        <div className="sp-visual"><Sample id={s.sample} /></div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <>
      <section className="sp-paper sp-sec hw-jhead" id="stages" aria-labelledby="hw-journey">
        <div className="sp-wrap">
          <Head eyebrow={JOURNEY.eyebrow} h2={JOURNEY.h2} p={JOURNEY.p} id="hw-journey" />
          {/* the five stages in one row, each linking to its section below */}
          <nav className="hw-steps" aria-label="The 5 stages">
            <ol>
              {STAGES.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span className="hw-st-n">Stage {i + 1}</span>
                    <b>{s.h3.split(':')[0]}</b>
                    <small>{s.kicker.split(' · ').slice(1).join(' · ')}</small>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>
      {STAGES.map((s, i) => <Stage key={s.id} s={s} i={i} />)}
    </>
  )
}

function Retainer() {
  return (
    <section className="sp-dark sp-sec" aria-labelledby="hw-ret">
      <div className="sp-wrap hw-ret">
        <div>
          <span className="sp-eyebrow">{RETAINER.eyebrow}</span>
          <h2 id="hw-ret">{RETAINER.h2}</h2>
          <p className="l"><b>{RETAINER.lead}</b>{RETAINER.lead2}</p>
          <p className="p"><Pieces list={RETAINER.p} /></p>
        </div>
        <div className="sv-vendor-wrap sv-vendor">
          <table>
            <thead>
              <tr>
                <th scope="col"><span className="hw-sr">Aspect</span></th>
                <th scope="col">{RETAINER.head[1]}</th>
                <th scope="col" className="us">{RETAINER.head[2]}</th>
              </tr>
            </thead>
            <tbody>{RETAINER.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function TimelineChange() {
  return (
    <section className="sp-cream sp-sec">
      <div className="sp-wrap hw-duo">
        <article className="hw-card" aria-labelledby="hw-time">
          <span className="sp-eyebrow">{TIMELINE.eyebrow}</span>
          <h2 id="hw-time">{TIMELINE.h2}</h2>
          <p><b>{TIMELINE.lead}</b>{TIMELINE.p}</p>
          <p className="m"><Pieces list={TIMELINE.p2} /></p>
        </article>
        <article className="hw-card" aria-labelledby="hw-change">
          <span className="sp-eyebrow">{CHANGE.eyebrow}</span>
          <h2 id="hw-change">{CHANGE.h2}</h2>
          <ul>{CHANGE.items.map(([b, t]) => <li key={b}><b>{b}</b>{t}</li>)}</ul>
          <p className="m"><Pieces list={CHANGE.p} /></p>
        </article>
      </div>
    </section>
  )
}

function Need() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="hw-need">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{NEED.eyebrow}</span>
        <h2 className="sp-h2" id="hw-need">{NEED.h2}</h2>
        <p className="sp-lead"><Pieces list={NEED.p} /></p>
        <div className="hw-need">
          {NEED.items.map(([h, p]) => <article className="hw-nc" key={h}><h3>{h}</h3><p>{p}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="hw-proof">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{PROOF.eyebrow}</span>
        <h2 className="sp-h2" id="hw-proof">{PROOF.h2}</h2>
        <div className="hw-proof">
          {PROOF.cases.map(c => (
            <Link href={c.href} className="hw-case" key={c.href}>
              <Sample id={c.sample} />
              <div className="in"><span className="tg">{c.tag}</span><h3>{c.h}</h3></div>
            </Link>
          ))}
          <figure className="mk-quote">
            <blockquote>“{PROOF.quote}”</blockquote>
            <figcaption><b>{PROOF.by}</b>, {PROOF.byRole}</figcaption>
          </figure>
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
    <section className="sp-dark sp-sec" aria-labelledby="sp-audit">
      <div className="sp-wrap sp-audit">
        <div>
          <span className="sp-eyebrow">{AUDIT.eyebrow}</span>
          <h2 className="sp-h2" id="sp-audit">{AUDIT.h2}</h2>
          <p className="sp-lead">{AUDIT.p}</p>
          <ul className="hw-checks">{AUDIT.bullets.map(b => <li key={b}>{b}</li>)}</ul>
          <div className="sp-rather">
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={WHATSAPP} {...ext}>WhatsApp us</a>
          </div>
          <AuditNext />
        </div>
        {/* every "Book your free AI audit" link (#audit) lands on the form itself */}
        <div className="sp-audit-r">
          <BookAuditForm id="audit" source="engagement-model" subject="How we work page" level="h3" />
          <AuditProof />
        </div>
      </div>
    </section>
  )
}

function NextAndGuides() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="hw-next">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="hw-next" style={{ fontSize: 'var(--fs-h2)', marginBottom: 0 }}>{NEXT.h2}</h2>
        <div className="hw-next">
          {NEXT.items.map(([k, t, h]) => <Link key={h} href={h} className="hw-nx"><small>{k}</small><b>{t}</b></Link>)}
        </div>
        <h2 className="sp-h2" id="hw-guides" style={{ marginTop: '64px', marginBottom: 0 }}>{GUIDES.h2}</h2>
        <div className="hw-guides">
          {GUIDES.items.map(g => (
            <Link href={`/blog/${g.slug}/`} className="hw-guide" key={g.slug}>
              <small>{g.tag}</small>
              <h3>{g.t}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function EngagementPage() {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: ENGAGE_CSS + BOOK_AUDIT_CSS }} />
      <Hero />
      <Glance />
      <Roadmap />
      <Journey />
      <Retainer />
      <TimelineChange />
      <Need />
      <Proof />
      <Faq />
      <Audit />
      <NextAndGuides />
      <MobileCta />
    </div>
  )
}
