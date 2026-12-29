import Link from 'next/link'
import HeroForm from '../services-hub/HeroForm'
import MobileCta from '../services-hub/MobileCta'
import { Pieces } from '../industry-page/IndustryPage'
import BottleneckTable from './BottleneckTable'
import RoiCalculator from './RoiCalculator'
import { AUDIT_HREF } from '@/lib/nav'
import { PP_CSS } from './styles'
import {
  NAME, SOURCE, PAGE_LABEL, FORM_LABEL, FORM_OPTIONS, WA_ORDER, HERO, WHAT, PROBLEM, BAND_LATE, TRY, BUILD, PLANNER, PROOF, BAND_DATES, ROI, PROCESS, FAQ, FINAL,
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

// A call-to-action band. The text is a paragraph, not a heading: the mockup's heading count (11 H2, 28 H3) has no heading for these bands.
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
          <HeroForm eyebrow={HERO.form.eyebrow} heading={HERO.form.heading} source={SOURCE} subject={PAGE_LABEL} button={HERO.form.button} whatsapp={WA_ORDER} selectLabel={FORM_LABEL} selectOptions={FORM_OPTIONS} />
        </div>
      </div>
    </section>
  )
}

function What() {
  return (
    <section className="sp-paper hr-top" aria-labelledby="pp-what">
      <div className="sp-wrap">
        <div className="pp-what">
          <div>
            <h2 id="pp-what">{WHAT.h2}</h2>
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
    <section className="sp-cream sp-sec" aria-labelledby="pp-problem">
      <div className="sp-wrap">
        <Head eyebrow={PROBLEM.eyebrow} h2={PROBLEM.h2} id="pp-problem"><p className="sp-lead">{PROBLEM.p}</p></Head>
        <div className="ip-steps pp-day">
          {PROBLEM.day.map(([t, h, p]) => <article className="ip-st" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}
        </div>
        <div className="pp-cost">
          <div>
            <h3>{PROBLEM.costH}</h3>
            <p><Pieces list={PROBLEM.cost} /></p>
          </div>
          <ul className="pp-otif">{PROBLEM.stats.map(([n, l, kind]) => <li key={n} className={kind}><b>{n}</b><span>{l}</span></li>)}</ul>
        </div>
        <Band text={BAND_LATE.h2} button={BAND_LATE.button} />
      </div>
    </section>
  )
}

function Try() {
  return (
    <section className="sp-paper sp-sec" id="bottleneck" aria-labelledby="pp-try">
      <div className="sp-wrap">
        <Head eyebrow={TRY.eyebrow} h2={TRY.h2} id="pp-try"><p className="sp-lead">{TRY.p}</p></Head>
        <BottleneckTable />
        <div className="pp-gold">
          <figure>
            <blockquote>“{TRY.quote}”</blockquote>
            <figcaption>{TRY.quoteBy}<i>{TRY.quoteBook}</i></figcaption>
          </figure>
          <p><Pieces list={TRY.after2} /></p>
        </div>
      </div>
    </section>
  )
}

function Build() {
  return (
    <section className="sp-cream sp-sec hr-table" aria-labelledby="pp-build">
      <div className="sp-wrap">
        <Head eyebrow={BUILD.eyebrow} h2={BUILD.h2} id="pp-build"><p className="sp-lead">{BUILD.p}</p></Head>
        <div className="sp-table">
          <table>
            <thead><tr>{BUILD.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{BUILD.rows.map(r => <tr key={r[0]}><td><b>{r[0]}</b></td><td><Pieces list={r[1]} /></td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="ip-steps pp-three">
          {BUILD.cards.map(([h, p]) => <article className="ip-st" key={h}><h3>{h}</h3><p><Pieces list={p} /></p></article>)}
        </div>
      </div>
    </section>
  )
}

function Planner() {
  const Card = ({ c, no }) => (
    <div className={'pp-fitc' + (no ? ' no' : '')}>
      <h3>{c.h3}</h3>
      <ul>{c.items.map(t => <li key={t}>{t}</li>)}</ul>
    </div>
  )
  return (
    <section className="sp-dark sp-sec" aria-labelledby="pp-planner">
      <div className="sp-wrap pp-pl">
        <div>
          <h2 className="sp-h2" id="pp-planner">{PLANNER.h2}</h2>
          <p className="sp-lead">{PLANNER.p}</p>
          <figure className="pp-plq">
            <blockquote>“{PLANNER.quote}”</blockquote>
            <figcaption>{PLANNER.by}</figcaption>
          </figure>
        </div>
        <div>
          <div className="pp-fit"><Card c={PLANNER.worth} /><Card c={PLANNER.notYet} no /></div>
          <p className="pp-fitfoot"><Pieces list={PLANNER.foot} /></p>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-paper sp-sec" id="proof" aria-labelledby="pp-proof">
      <div className="sp-wrap">
        <Head eyebrow={PROOF.eyebrow} h2={PROOF.h2} id="pp-proof"><p className="sp-lead">{PROOF.p}</p></Head>
        <div className="pp-proofs">
          {PROOF.items.map(c => (
            <article className={'pp-pc ' + c.tone} key={c.tag}>
              <small className="tag">{c.tag}</small>
              <div className="big">{c.big[0]} <span aria-hidden="true">→</span><span className="pp-sr"> to </span> <b>{c.big[1]}</b></div>
              <h3>{c.h3}</h3>
              <p>{c.p}</p>
              {c.steps && <ol>{c.steps.map(([b, t]) => <li key={b}><b>{b}</b>{t}</li>)}</ol>}
              {c.quote && <blockquote>“{c.quote}”<cite>{c.by}</cite></blockquote>}
              <Link href={c.link[1]} className="sp-a">{c.link[0]}</Link>
            </article>
          ))}
        </div>
        <Band text={BAND_DATES.h2} button={BAND_DATES.button} dark />
      </div>
    </section>
  )
}

function Roi() {
  return (
    <section className="sp-cream sp-sec" id="roi" aria-labelledby="pp-roi">
      <div className="sp-wrap pp-roi">
        <div>
          <Head eyebrow={ROI.eyebrow} h2={ROI.h2} id="pp-roi"><p className="pp-roi-p"><Pieces list={ROI.p} /></p></Head>
          <p className="ip-p" style={{ marginTop: '16px' }}><Pieces list={ROI.p2} /></p>
        </div>
        <RoiCalculator />
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="pp-process">
      <div className="sp-wrap">
        <Head eyebrow={PROCESS.eyebrow} h2={PROCESS.h2} id="pp-process"><p className="sp-lead"><Pieces list={PROCESS.p} /></p></Head>
        <div className="ip-steps pp-five">{PROCESS.steps.map(([t, h, p]) => <article className="ip-st" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}</div>
        <div className="pp-need">
          <div><h3>{PROCESS.needH}</h3><p><Pieces list={PROCESS.need} /></p></div>
          <div>
            <h3>{PROCESS.industryH}</h3>
            <p>{PROCESS.industries.map(([t, h], i) => <span key={h}>{i > 0 && ' · '}<Link href={h} className="sp-a">{t}</Link></span>)}</p>
          </div>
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

function Final() {
  return (
    <section className="pp-final" aria-labelledby="pp-final">
      <div className="sp-wrap pp-fin">
        <div>
          <h2 id="pp-final">{FINAL.h2}</h2>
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

export default function ProductionPlanningPage() {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: PP_CSS }} />
      <Hero />
      <What />
      <Problem />
      <Try />
      <Build />
      <Planner />
      <Proof />
      <Roi />
      <Process />
      <Faq />
      <Final />
      <MobileCta />
    </div>
  )
}
