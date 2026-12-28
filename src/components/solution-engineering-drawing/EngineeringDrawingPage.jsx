import Link from 'next/link'
import AuditForm from '../solutions/AuditForm'
import DrawingHeroForm from './DrawingHeroForm'
import MobileCta from '../services-hub/MobileCta'
import YouTubeFacade from '../ui/YouTubeFacade'
import { Pieces } from '../industry-page/IndustryPage'
import { AUDIT_HREF, PHONE_DISPLAY, PHONE_TEL } from '@/lib/nav'
import { ED_CSS } from './styles'
import {
  NAME, SOURCE, PAGE_LABEL, META, VIDEO, FORM_OPTIONS, HERO, WHAT, TAKEAWAYS, STATS, PROBLEM, FAMILIAR, BUILD, HOW, SEND, STORY, COMPARE, BENEFITS, WHO, FIT,
  VISIT, WHY, PROOF, TURN, PROCESS, TRY, FAQ, GLOSSARY, GUIDES, RELATED, FINAL, SOURCES, WA_DRAWING,
} from './content'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

// A button from the content file: 'audit' stands for the free audit page (AUDIT_HREF, as the spec asks), anything else is a link (WhatsApp links open in a new tab).
function Btn({ b, line }) {
  const href = b[1] === 'audit' ? AUDIT_HREF : b[1]
  return <a href={href} className={'sp-btn' + (line ? ' sp-btn-line' : '')} {...(/^https?:/.test(href) ? ext : {})}>{b[0]}</a>
}

function Head({ eyebrow, h2, id, children }) {
  return (
    <>
      {eyebrow && <span className="sp-eyebrow">{eyebrow}</span>}
      <h2 className="sp-h2" id={id}>{h2}</h2>
      {children}
    </>
  )
}

function Quote({ q, dark }) {
  return (
    <figure className={'ed-q' + (dark ? ' dk' : '')}>
      <i aria-hidden="true">“</i>
      <blockquote>{q.text}</blockquote>
      <figcaption>— {q.by} <span>{q.title}</span>{q.year}</figcaption>
      <p>{q.after}</p>
    </figure>
  )
}

function Band({ id, eyebrow, h2, p, buttons, dark }) {
  return (
    <section className="sp-paper ed-bandsec" aria-labelledby={id}>
      <div className="sp-wrap">
        <div className={'ed-band' + (dark ? ' dark' : '')}>
          <div>
            {eyebrow && <span className="sp-eyebrow">{eyebrow}</span>}
            <h2 id={id}>{h2}</h2>
            <p>{p}</p>
          </div>
          <div className="sp-btns">{buttons.map((b, i) => <Btn key={b[0]} b={b} line={i > 0} />)}</div>
        </div>
      </div>
    </section>
  )
}

function Hero() {
  return (
    <section className="sv-herodark ip-hero" id="sv-hero" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/solutions/">Solutions</Link> › {NAME}</nav>
        <div className="sv-hero-grid">
          <div>
            <p className="sp-h1">{HERO.brand[0]}<em>{HERO.brand[1]}</em></p>
            <h1 className="sv-sub" id="sp-h1">{HERO.h1}</h1>
            <p className="sp-lead">{HERO.lead}</p>
            <div className="sp-btns">{HERO.buttons.map((b, i) => <Btn key={b[0]} b={b} line={i > 0} />)}</div>
            <ul className="ed-ticks">{HERO.ticks.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
          {VIDEO.url ? (
            <div className="ed-vid">
              <YouTubeFacade url={VIDEO.url} title={VIDEO.title} />
              <p className="ed-vcap">{VIDEO.caption}</p>
            </div>
          ) : VIDEO.file ? (
            <div className="ed-vid">
              {/* nothing but the poster loads until the visitor presses play (preload none) */}
              <video className="ed-video" controls playsInline preload="none" poster={VIDEO.poster} width={VIDEO.width} height={VIDEO.height} aria-label={VIDEO.title}>
                <source src={VIDEO.file} type="video/mp4" />
                Your browser cannot play this video. <a href={VIDEO.file}>Download the engineering drawing AI trailer (MP4)</a>.
              </video>
              <p className="ed-vcap">{VIDEO.caption}</p>
            </div>
          ) : (
            <DrawingHeroForm />
          )}
        </div>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="sp-paper ed-top" aria-labelledby="ed-what">
      <div className="sp-wrap">
        <p className="ed-byline">Written by the StratAI team · Reviewed by <Link href="/about-us/">{HERO.reviewer}, {HERO.reviewerRole}</Link> · Last updated {META.updated}</p>
        <div className="ed-what">
          <div>
            <h2 id="ed-what">{WHAT.h2}</h2>
            <p>{WHAT.p}</p>
          </div>
          <div className="ed-short">
            <h3>{WHAT.shortH}</h3>
            <ul>{WHAT.short.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}</ul>
          </div>
        </div>
        <div className="ed-take">
          <h2>{TAKEAWAYS.h2}</h2>
          <ul>{TAKEAWAYS.items.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
        <ul className="ed-stats">{STATS.map(([n, l, kind]) => <li key={n} className={kind}><b>{n}</b><span>{l}</span></li>)}</ul>
      </div>
    </section>
  )
}

function Problem() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ed-problem">
      <div className="sp-wrap">
        <div className="ed-ph"><Head eyebrow={PROBLEM.eyebrow} h2={PROBLEM.h2} id="ed-problem"><p className="ip-p">{PROBLEM.p}</p></Head></div>
        <ul className="ed-pstats">{PROBLEM.stats.map(([n, t, s]) => <li key={n}><b>{n}</b><p>{t}</p><em>Source: {s}</em></li>)}</ul>
        <Quote q={PROBLEM.quote} />
      </div>
    </section>
  )
}

function Build() {
  return (
    <section className="sp-paper sp-sec ed-afterband" aria-labelledby="ed-build">
      <div className="sp-wrap">
        <Head eyebrow={BUILD.eyebrow} h2={BUILD.h2} id="ed-build"><p className="sp-lead">{BUILD.p}</p></Head>
        <div className="ed-caps">
          {BUILD.items.map(([h, p], i) => (
            <article className="ed-cap" key={h}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <h3>{h}</h3>
              <p><Pieces list={p} /></p>
            </article>
          ))}
          <article className="ed-cap dark">
            <div><h3>{BUILD.start.h3}</h3><p>{BUILD.start.p}</p></div>
            <a href={AUDIT_HREF}>{BUILD.start.link}</a>
          </article>
        </div>
      </div>
    </section>
  )
}

function How() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ed-how">
      <div className="sp-wrap">
        <Head eyebrow={HOW.eyebrow} h2={HOW.h2} id="ed-how" />
        <ol className="ed-steps5">{HOW.steps.map(([h, p], i) => <li key={h}><span className="n" aria-hidden="true">{i + 1}</span><h3>{h}</h3><p>{p}</p></li>)}</ol>
        <Quote q={HOW.quote} />
      </div>
    </section>
  )
}

function Story() {
  const Card = ({ c, after }) => (
    <div className={'ip-dcard ed-story' + (after ? ' after' : '')}>
      <h3>{c.h3}</h3>
      {c.rows.map(([t, x]) => <p key={t}><b>{t}</b> — {x}</p>)}
    </div>
  )
  return (
    <section className="sp-paper sp-sec ed-afterband" aria-labelledby="ed-story">
      <div className="sp-wrap">
        <Head eyebrow={STORY.eyebrow} h2={STORY.h2} id="ed-story"><p className="ed-cardsub">{STORY.p}</p></Head>
        <div className="ip-day"><Card c={STORY.before} /><Card c={STORY.after} after /></div>
      </div>
    </section>
  )
}

function Compare() {
  return (
    <section className="sp-cream sp-sec ed-table" aria-labelledby="ed-compare">
      <div className="sp-wrap">
        <Head eyebrow={COMPARE.eyebrow} h2={COMPARE.h2} id="ed-compare" />
        <div className="sp-table">
          <table>
            <thead><tr>{COMPARE.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{COMPARE.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section className="sp-dark sp-sec" aria-labelledby="ed-ben">
      <div className="sp-wrap">
        <Head eyebrow={BENEFITS.eyebrow} h2={BENEFITS.h2} id="ed-ben" />
        <ul className="ed-bens">{BENEFITS.items.map(([a, h, p]) => <li key={h}><span className="ar" aria-hidden="true">{a}</span><h3>{h}</h3><p>{p}</p></li>)}</ul>
        <Quote q={BENEFITS.quote} dark />
      </div>
    </section>
  )
}

function Who() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ed-who">
      <div className="sp-wrap">
        <Head eyebrow={WHO.eyebrow} h2={WHO.h2} id="ed-who"><p className="ip-p">{WHO.p}</p></Head>
        <div className="ed-who">
          {WHO.items.map(([h, p, link]) => (
            <article className="ed-wc" key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
              {link && <Link href={link[1]}>{link[0]}</Link>}
            </article>
          ))}
        </div>
        <h2 className="ed-fith">{FIT.h2}</h2>
        <div className="ed-fit">
          <div>
            <h3>{FIT.good.h3}</h3>
            <ul>{FIT.good.items.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="no">
            <h3>{FIT.notYet.h3}</h3>
            <ul>{FIT.notYet.items.map(t => <li key={t}>{t}</li>)}</ul>
            <p>{FIT.notYet.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Why() {
  const C = WHY.card
  return (
    <section className="sp-cream sp-sec ed-why-sec" aria-labelledby="ed-why">
      <div className="sp-wrap ed-why">
        <div className="ed-why-l">
          <Head eyebrow={WHY.eyebrow} h2={WHY.h2} id="ed-why" />
          <div className="ed-why-items">{WHY.items.map(([h, p]) => <div key={h}><h3>{h}</h3><p><Pieces list={p} /></p></div>)}</div>
        </div>
        <div className="ed-tcard">
          {C.photo && <img className="ed-tphoto" src={C.photo.src} alt={C.photo.alt} width={C.photo.width} height={C.photo.height} loading="lazy" decoding="async" />}
          {C.photo?.note && <p className="ed-tnote">{C.photo.note}</p>}
          <div className="ed-faces">{C.team.map(([n, src]) => <img key={n} src={src} alt={n} width="52" height="52" loading="lazy" decoding="async" />)}</div>
          <blockquote>“{C.quote}”</blockquote>
          <p>— <Pieces list={C.by} /></p>
          <p>{C.after}</p>
          <p>{C.team.map(([n], i) => <span key={n}>{i > 0 && ' · '}{n}</span>)} — <Link href={C.teamLink[1]} className="sp-a">{C.teamLink[0]}</Link></p>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-paper sp-sec ed-proof" aria-labelledby="ed-proof">
      <div className="sp-wrap">
        <Head eyebrow={PROOF.eyebrow} h2={PROOF.h2} id="ed-proof"><p className="ip-p">{PROOF.p}</p></Head>
        <p className="ip-note" style={{ marginTop: '20px' }}><Pieces list={PROOF.more} /></p>
        <ul className="ed-proofs">
          {PROOF.items.map(([n, t, l]) => <li key={n}><b>{n}</b><span>{t}</span><Link href={l[1]}>{l[0]}</Link></li>)}
        </ul>
        <div className="ed-two">
          <div className="m">
            <h3>{PROOF.measure.h3}</h3>
            <p>{PROOF.measure.p}</p>
            <ul>{PROOF.measure.items.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="p">
            <div><h3>{PROOF.pilot.h3}</h3><p>{PROOF.pilot.p}</p></div>
            <a href={AUDIT_HREF}>{PROOF.pilot.link}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="sp-cream sp-sec ed-tl" aria-labelledby="ed-process">
      <div className="sp-wrap">
        <Head eyebrow={PROCESS.eyebrow} h2={PROCESS.h2} id="ed-process" />
        <div className="ip-steps">{PROCESS.steps.map(([t, h, p]) => <article className="ip-st" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}</div>
        <p className="ip-note" style={{ marginTop: '22px' }}><Link href={PROCESS.link[1]} className="sp-a">{PROCESS.link[0]}</Link></p>
      </div>
    </section>
  )
}

function Try() {
  return (
    <section className="sp-dark sp-sec ip-audit" id="audit" aria-labelledby="ed-try">
      <div className="sp-wrap sp-audit">
        <div>
          <Head eyebrow={TRY.eyebrow} h2={TRY.h2} id="ed-try"><p className="sp-lead">{TRY.p}</p></Head>
          <ul className="ed-lines">
            <li>Visit: {TRY.visit}</li>
            <li>Call: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
            <li>{TRY.nda}</li>
          </ul>
          <div className="sp-rather"><a href={TRY.whatsapp[1]} {...ext}>{TRY.whatsapp[0]}</a></div>
        </div>
        <AuditForm source={SOURCE} subject={PAGE_LABEL} label={TRY.form.label} options={FORM_OPTIONS} answerLabel="Wants AI to" button={TRY.form.button} />
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="sp-paper sp-sec" id="faq" aria-labelledby="sp-faq">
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
        <h2 className="ed-fith" id="ed-terms" style={{ marginTop: '72px' }}>{GLOSSARY.h2}</h2>
        <dl className="ed-terms">{GLOSSARY.terms.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
      </div>
    </section>
  )
}

function Guides() {
  return (
    <section className="sp-cream sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-label="Guides and related solutions">
      <div className="sp-wrap ed-gr">
        <div>
          <h2>{GUIDES.h2}</h2>
          <ul className="ed-gl">{GUIDES.links.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
        </div>
        <div>
          <h2>{RELATED.h2}</h2>
          <div className="ed-rel">{RELATED.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
        </div>
      </div>
    </section>
  )
}

function Final() {
  return (
    <section className="ed-final" aria-labelledby="ed-final">
      <div className="sp-wrap in">
        <div><h2 id="ed-final">{FINAL.h2}</h2><p>{FINAL.p}</p></div>
        <a href={AUDIT_HREF} className="sp-btn">{FINAL.button}</a>
      </div>
    </section>
  )
}

function Sources() {
  return (
    <section className="sp-paper ed-src" aria-labelledby="ed-sources">
      <div className="sp-wrap">
        <h2 id="ed-sources">{SOURCES.h}</h2>
        <p>{SOURCES.text}</p>
      </div>
    </section>
  )
}

export default function EngineeringDrawingPage() {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: ED_CSS }} />
      <Hero />
      <Intro />
      <Problem />
      <Band id="ed-familiar" {...FAMILIAR} />
      <Build />
      <How />
      <Band id="ed-send" dark {...SEND} />
      <Story />
      <Compare />
      <Benefits />
      <Who />
      <Band id="ed-visit" {...VISIT} />
      <Why />
      <Proof />
      <Band id="ed-turn" dark {...TURN} />
      <Process />
      <Try />
      <Faq />
      <Guides />
      <Final />
      <Sources />
      <MobileCta />
    </div>
  )
}
