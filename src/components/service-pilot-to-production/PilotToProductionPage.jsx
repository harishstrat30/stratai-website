import Link from 'next/link'
import HeroForm from '../services-hub/HeroForm'
import MobileCta from '../services-hub/MobileCta'
import { Pieces } from '../industry-page/IndustryPage'
import PilotCheck from './PilotCheck'
import StuckCost from './StuckCost'
import { AUDIT_HREF } from '@/lib/nav'
import { PD_CSS } from './styles'
import {
  NAME, SOURCE, PAGE_LABEL, FORM_LABEL, FORM_OPTIONS, WA_PILOT, HERO, WHAT, PROBLEM, BAND_QUIET, CHECK, SOLVE, FLOOR, STANDARD, RESCUE, TEAM, PROOF, BAND_VALUE,
  COST, PROCESS, VENDOR, BAND_ASK, FAQ, FINAL,
} from './content'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Head({ eyebrow, h2, id, children }) {
  return (
    <>
      {eyebrow && <span className="sp-eyebrow">{eyebrow}</span>}
      <h2 className="sp-h2" id={id}>{h2}</h2>
      {children}
    </>
  )
}

// A call-to-action band. The text is a paragraph, not a heading, as on the AI production planning page.
function Band({ text, button, dark }) {
  const href = button[1] === 'audit' ? AUDIT_HREF : button[1]
  return (
    <div className={'hr-band pp-band' + (dark ? ' dark' : '')}>
      <p className="pp-bt-text">{text}</p>
      <div className="sp-btns"><a href={href} className="sp-btn" {...(/^https?:/.test(href) ? ext : {})}>{button[0]}</a></div>
    </div>
  )
}

function Hero() {
  return (
    <section className="sv-herodark ip-hero" id="sv-hero" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/services/">Services</Link> › {NAME}</nav>
        <div className="sv-hero-grid">
          <div>
            <p className="sp-h1">{HERO.brand[0]}<em>{HERO.brand[1]}</em></p>
            <h1 className="sv-sub" id="sp-h1">{HERO.h1}</h1>
            <p className="sp-lead">{HERO.lead}</p>
            <ul className="hr-ticks pp-ticks">{HERO.ticks.map(t => <li key={t}>{t}</li>)}</ul>
            <div className="sp-btns">{HERO.buttons.map(([t, h], i) => <a key={h} href={h} className={'sp-btn' + (i > 0 ? ' sp-btn-line' : '')}>{t}</a>)}</div>
            <p className="sp-reviewed">Reviewed by <Link href="/about-us/">{HERO.reviewer}</Link>, {HERO.reviewerRole}{HERO.reviewerAfter}</p>
          </div>
          <HeroForm eyebrow={HERO.form.eyebrow} heading={HERO.form.heading} source={SOURCE} subject={PAGE_LABEL} button={HERO.form.button} whatsapp={WA_PILOT} selectLabel={FORM_LABEL} selectOptions={FORM_OPTIONS} />
        </div>
      </div>
    </section>
  )
}

function What() {
  return (
    <section className="sp-paper hr-top" aria-labelledby="pd-what">
      <div className="sp-wrap">
        <div className="pp-what">
          <div>
            <h2 id="pd-what">{WHAT.h2}</h2>
            <p className="pp-answer">{WHAT.answer}</p>
            <p><Pieces list={WHAT.p} /></p>
          </div>
          <div className="hr-short">
            <h3>{WHAT.shortH}</h3>
            <ul>{WHAT.short.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Problem() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="pd-problem">
      <div className="sp-wrap">
        <Head eyebrow={PROBLEM.eyebrow} h2={PROBLEM.h2} id="pd-problem"><p className="sp-lead">{PROBLEM.p}</p></Head>
        <div className="ip-steps pp-day">
          {PROBLEM.day.map(([t, h, p]) => <article className="ip-st" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}
        </div>
        <h3 className="pd-statsh">{PROBLEM.statsH}</h3>
        <ul className="pd-stats">
          {PROBLEM.stats.map(([n, l, s]) => <li key={n}><b>{n}</b><span>{l}</span><small>{s}</small></li>)}
        </ul>
        <p className="pd-statnote">{PROBLEM.note}</p>
        <Band text={BAND_QUIET.h2} button={BAND_QUIET.button} />
      </div>
    </section>
  )
}

function Check() {
  return (
    <section className="sp-paper sp-sec" id="check" aria-labelledby="pd-check">
      <div className="sp-wrap">
        <Head eyebrow={CHECK.eyebrow} h2={CHECK.h2} id="pd-check"><p className="sp-lead">{CHECK.p}</p></Head>
        <PilotCheck />
      </div>
    </section>
  )
}

function Solve() {
  return (
    <section className="sp-cream sp-sec hr-table pd-table" aria-labelledby="pd-solve">
      <div className="sp-wrap">
        <Head eyebrow={SOLVE.eyebrow} h2={SOLVE.h2} id="pd-solve"><p className="sp-lead">{SOLVE.p}</p></Head>
        <div className="sp-table">
          <table>
            <thead><tr>{SOLVE.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{SOLVE.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td><Pieces list={r[2]} /></td></tr>)}</tbody>
          </table>
        </div>
        <p className="pd-rand"><Pieces list={SOLVE.rand} /></p>
      </div>
    </section>
  )
}

function Floor() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="pd-floor">
      <div className="sp-wrap">
        <Head eyebrow={FLOOR.eyebrow} h2={FLOOR.h2} id="pd-floor"><p className="sp-lead">{FLOOR.p}</p></Head>
        <div className="pd-cases">
          {FLOOR.cases.map(c => (
            <article className="pd-case" key={c.h3}>
              <small className="tag">{c.tag}</small>
              <h3>{c.h3}</h3>
              <dl>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <Link href={c.link[1]} className="sp-a">{c.link[0]}</Link>
            </article>
          ))}
        </div>
        <p className="pd-more"><Pieces list={FLOOR.more} /></p>
      </div>
    </section>
  )
}

function Standard() {
  return (
    <section className="sp-cream sp-sec hr-table pd-table" aria-labelledby="pd-standard">
      <div className="sp-wrap">
        <Head eyebrow={STANDARD.eyebrow} h2={STANDARD.h2} id="pd-standard"><p className="sp-lead">{STANDARD.p}</p></Head>
        <div className="sp-table">
          <table>
            <thead><tr>{STANDARD.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{STANDARD.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Rescue() {
  const Card = ({ c, no }) => (
    <div className={'pp-fitc' + (no ? ' no' : '')}>
      <h3>{c.h3}</h3>
      <ul>{c.items.map(t => <li key={t}>{t}</li>)}</ul>
    </div>
  )
  return (
    <section className="sp-dark sp-sec" aria-labelledby="pd-rescue">
      <div className="sp-wrap pp-pl">
        <div>
          <h2 className="sp-h2" id="pd-rescue">{RESCUE.h2}</h2>
          <p className="sp-lead">{RESCUE.p}</p>
          <figure className="pp-plq">
            <blockquote>“{RESCUE.quote}”</blockquote>
            <figcaption>{RESCUE.by}</figcaption>
          </figure>
        </div>
        <div>
          <div className="pp-fit"><Card c={RESCUE.worth} /><Card c={RESCUE.notYet} no /></div>
          <p className="pp-fitfoot"><Pieces list={RESCUE.foot} /></p>
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="sp-paper sp-sec hr-table pd-table" aria-labelledby="pd-team">
      <div className="sp-wrap">
        <Head eyebrow={TEAM.eyebrow} h2={TEAM.h2} id="pd-team"><p className="sp-lead">{TEAM.p}</p></Head>
        <div className="sp-table">
          <table>
            <thead><tr>{TEAM.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{TEAM.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td><Pieces list={r[2]} /></td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-cream sp-sec" id="proof" aria-labelledby="pd-proof">
      <div className="sp-wrap">
        <Head eyebrow={PROOF.eyebrow} h2={PROOF.h2} id="pd-proof"><p className="sp-lead">{PROOF.p}</p></Head>
        <div className="pp-proofs">
          {PROOF.items.map(c => (
            <article className={'pp-pc ' + c.tone} key={c.tag}>
              <small className="tag">{c.tag}</small>
              <div className="big">{c.big[1] ? <>{c.big[0]} <span aria-hidden="true">→</span><span className="pp-sr"> to </span> <b>{c.big[1]}</b></> : <b>{c.big[0]}</b>}</div>
              <h3>{c.h3}</h3>
              <p>{c.p}</p>
              {c.quote && <blockquote>“{c.quote}”<cite>{c.by}</cite></blockquote>}
              <Link href={c.link[1]} className="sp-a">{c.link[0]}</Link>
            </article>
          ))}
        </div>
        <Band text={BAND_VALUE.h2} button={BAND_VALUE.button} dark />
      </div>
    </section>
  )
}

function Cost() {
  return (
    <section className="sp-paper sp-sec" id="cost" aria-labelledby="pd-cost">
      <div className="sp-wrap pp-roi">
        <div>
          <Head eyebrow={COST.eyebrow} h2={COST.h2} id="pd-cost"><p className="pp-roi-p"><Pieces list={COST.p} /></p></Head>
          <p className="ip-p" style={{ marginTop: '16px' }}><Pieces list={COST.p2} /></p>
        </div>
        <StuckCost />
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="pd-process">
      <div className="sp-wrap">
        <Head eyebrow={PROCESS.eyebrow} h2={PROCESS.h2} id="pd-process"><p className="sp-lead"><Pieces list={PROCESS.p} /></p></Head>
        <div className="ip-steps pp-five">{PROCESS.steps.map(([t, h, p]) => <article className="ip-st" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}</div>
        <div className="pp-need">
          <div><h3>{PROCESS.needH}</h3><p><Pieces list={PROCESS.need} /></p></div>
          <div>
            <h3>{PROCESS.industryH}</h3>
            <p>{PROCESS.industries.map(([t, h], i) => <span key={h}>{i > 0 && ' · '}<Link href={h} className="sp-a">{t}</Link></span>)}</p>
          </div>
        </div>
        <div className="pd-weeks">
          <h3>{PROCESS.weeksH}</h3>
          <div className="ip-steps pp-day">{PROCESS.weeks.map(([t, h, p]) => <article className="ip-st" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}</div>
        </div>
      </div>
    </section>
  )
}

function Vendor() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="pd-vendor">
      <div className="sp-wrap">
        <Head eyebrow={VENDOR.eyebrow} h2={VENDOR.h2} id="pd-vendor"><p className="sp-lead">{VENDOR.p}</p></Head>
        <ol className="pd-qs">{VENDOR.items.map(([q, a]) => <li key={q}><h3>{q}</h3><p>{a}</p></li>)}</ol>
        <Band text={BAND_ASK.h2} button={BAND_ASK.button} />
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

function Final() {
  return (
    <section className="pp-final" aria-labelledby="pd-final">
      <div className="sp-wrap pp-fin">
        <div>
          <h2 id="pd-final">{FINAL.h2}</h2>
          <p>{FINAL.p}</p>
          <div className="sp-btns">
            <a href={AUDIT_HREF} className="sp-btn">{FINAL.button}</a>
            <a href={FINAL.callHref} className="sp-btn sp-btn-line">{FINAL.call}</a>
          </div>
          <p className="pp-fsmall">{FINAL.small}</p>
        </div>
        <figure className="pp-fq">
          <blockquote>“{FINAL.quote}”</blockquote>
          <figcaption>{FINAL.by}</figcaption>
        </figure>
      </div>
    </section>
  )
}

export default function PilotToProductionPage() {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: PD_CSS }} />
      <Hero />
      <What />
      <Problem />
      <Check />
      <Solve />
      <Floor />
      <Standard />
      <Rescue />
      <Team />
      <Proof />
      <Cost />
      <Process />
      <Vendor />
      <Faq />
      <Final />
      <MobileCta />
    </div>
  )
}
