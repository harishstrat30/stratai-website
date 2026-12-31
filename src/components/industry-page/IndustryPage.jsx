import Link from 'next/link'
import { Sample } from '../homepage/Samples'
import AuditForm from '../solutions/AuditForm'
import HeroForm from '../services-hub/HeroForm'
import MobileCta from '../services-hub/MobileCta'
import { INDUSTRY_CSS } from './styles'
import { Calculator, ClassTabs, ProcessMap, Readiness } from './Interactive'
import { isOutsideLink } from '@/lib/outsideLinks'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const PHONE_DISPLAY = '+91 89253 13148'
const PHONE_TEL = 'tel:+918925313148'

// A link to a source page: an outside page opens in a new tab, one of our own pages (a case study) stays in the same tab.
// (outside pages are named as plain text, no link: see src/lib/outsideLinks.js)
const SrcLink = ({ s }) => (isOutsideLink(s[1]) ? <>{s[0]}</> : /^https?:/.test(s[1]) ? <a href={s[1]} {...ext}>{s[0]}</a> : <Link href={s[1]}>{s[0]}</Link>)

// Text pieces: a string, [label, href] for a link, { r: n } for a [n] link to the Sources list, { s: [label, href] } for a
// "(Source: label)" link straight to the source, { b: 'text' } for bold.
export function Pieces({ list }) {
  return list.map((p, i) => {
    if (typeof p === 'string') return p
    if (Array.isArray(p)) return isOutsideLink(p[1]) ? <span key={i}>{p[0]}</span> : /^https?:/.test(p[1]) ? <a key={i} href={p[1]} className="sp-a" {...ext}>{p[0]}</a> : <Link key={i} href={p[1]} className="sp-a">{p[0]}</Link>
    if (p.r) return <sup key={i} className="ip-r"><a href={`#src-${p.r}`} aria-label={`Source ${p.r}`}>[{p.r}]</a></sup>
    if (p.s) return <span key={i} className="ip-s">(Source: <SrcLink s={p.s} />)</span>
    return <b key={i}>{p.b}</b>
  })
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

function Hero({ d }) {
  const { HERO, NAME, META } = d
  return (
    <section className="sv-herodark ip-hero" id="sv-hero" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/industries/">Industries</Link> › {NAME}</nav>
        <div className="sv-hero-grid">
          <div>
            {/* The page's one H1 is the keyword line, shown under the brand headline with the look of the sub line; the brand headline keeps the look of the big headline (as a paragraph), same as the Services pages. */}
            <p className="sp-h1">{HERO.h1[0]}<em>{HERO.h1[1]}</em></p>
            <h1 className="sv-sub" id="sp-h1">{HERO.sub}</h1>
            <p className="sp-lead"><Pieces list={HERO.lead} /></p>
            <ul className="ip-hstats">{HERO.stats.map(([n, l]) => <li key={n}><b>{n}</b><span>{l}</span></li>)}</ul>
            <div className="sp-btns">{HERO.buttons.map(([t, h]) => <a key={h} href={h} className="sp-btn sp-btn-line">{t}</a>)}</div>
            <p className="sp-reviewed">Reviewed by <Link href="/about-us/">{HERO.reviewer}</Link>, {HERO.reviewerRole}{HERO.reviewerAfter} · Updated {META.updated}</p>
          </div>
          <HeroForm eyebrow={HERO.form.eyebrow} heading={HERO.form.heading} sub={HERO.form.sub} source={d.SOURCE} subject={d.PAGE_LABEL} companyLabel={HERO.form.companyLabel} companyPlaceholder={HERO.form.companyPlaceholder} button={HERO.form.button} whatsapp={HERO.form.whatsapp} />
        </div>
      </div>
    </section>
  )
}

// "37.5% vs 5.3%": the "vs" is set smaller and in orange, as on the Industries hub cards
const bigNumber = n => {
  const parts = n.split(' vs ')
  return parts.length === 2 ? <>{parts[0]} <i>vs</i> {parts[1]}</> : n
}

function Numbers({ d: { NUMBERS: N } }) {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ip-numbers">
      <div className="sp-wrap">
        <div className="ip-numhead">
          <Head eyebrow={N.eyebrow} h2={N.h2} id="ip-numbers"><p className="ip-p"><Pieces list={N.p} /></p></Head>
        </div>
        <ul className="ip-nums">{N.items.map(([n, l, src]) => <li key={n}><b>{bigNumber(n)}</b><span><Pieces list={l} /></span>{src && <em className="ip-sn">Source: <SrcLink s={src} /></em>}</li>)}</ul>
        {N.note && <p className="ip-fn"><Pieces list={N.note} /></p>}
      </div>
    </section>
  )
}

function Margin({ d: { MARGIN: M } }) {
  const max = Math.max(...M.chart.rows.map(r => r[1]))
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ip-margin">
      <div className="sp-wrap ip-two">
        <div>
          <Head eyebrow={M.eyebrow} h2={M.h2} id="ip-margin" />
          <p className="ip-lead">{M.lead}</p>
          <ul className="ip-bul">{M.bullets.map((b, i) => <li key={i}><Pieces list={b} /></li>)}</ul>
          {M.after && <p className="ip-p"><Pieces list={M.after} /></p>}
        </div>
        <div className="ip-cmp">
          <h3 className={M.chart.source ? 'hs' : undefined}><Pieces list={M.chart.title} /></h3>
          {M.chart.source && <p className="ip-csrc">Source: <SrcLink s={M.chart.source} /></p>}
          {M.chart.rows.map(([label, v, show, hot]) => (
            <div className={'ip-bar' + (hot ? ' hot' : '')} key={label}>
              <div><span>{label}</span><b>{show}</b></div>
              <u><i style={{ width: `${(v / max) * 100}%` }} /></u>
            </div>
          ))}
          {M.chart.minis && (
            <dl className="ip-mini">
              {M.chart.minis.map(([label, from, to]) => <div key={label}><dt>{label}</dt><dd>{from} <span aria-hidden="true">→</span><span className="ip-sr"> to </span> <b>{to}</b></dd></div>)}
            </dl>
          )}
          {M.chart.notes.map((n, i) => <p key={i} className={i > 0 || M.chart.minis ? 's' : ''}>{typeof n === 'string' ? n : <Pieces list={n} />}</p>)}
        </div>
      </div>
    </section>
  )
}

function Calc({ d: { CALC: C } }) {
  return (
    <section className="sp-paper sp-sec" id="calc" aria-labelledby="ip-calc">
      <div className="sp-wrap ip-calcgrid">
        <div>
          <Head eyebrow={C.eyebrow} h2={C.h2} id="ip-calc"><p className="ip-p">{Array.isArray(C.p) ? <Pieces list={C.p} /> : C.p}</p></Head>
          <p className="ip-p" style={{ marginTop: '16px' }}><Pieces list={C.p2} /></p>
          <a href="#audit" className="sp-btn">{C.button}</a>
        </div>
        <Calculator kind={C.kind} />
      </div>
    </section>
  )
}

function Day({ d: { DAY: D } }) {
  const Card = ({ c, after }) => (
    <div className={'ip-dcard' + (after ? ' after' : '')}>
      <h3>{c.h3}</h3>
      {c.rows.map(([t, x]) => <div className="ip-dr" key={t + x}><time>{t}</time><span>{x}</span></div>)}
    </div>
  )
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ip-day">
      <div className="sp-wrap">
        <Head eyebrow={D.eyebrow} h2={D.h2} id="ip-day"><p className="sp-lead">{D.p}</p></Head>
        <div className="ip-day"><Card c={D.before} /><Card c={D.after} after /></div>
        <p className="ip-dclose"><Pieces list={D.close} /></p>
      </div>
    </section>
  )
}

function Flow({ d: { MAP: M } }) {
  return (
    <section className="sp-paper sp-sec" id="map" aria-labelledby="ip-map">
      <div className="sp-wrap">
        <Head eyebrow={M.eyebrow} h2={M.h2} id="ip-map"><p className="sp-lead">{M.p}</p></Head>
        <ProcessMap stages={M.stages} labels={M.labels} active={M.active} />
        <p className="ip-note" style={{ marginTop: '22px', fontSize: '15px' }}><Pieces list={M.note} /></p>
      </div>
    </section>
  )
}

function Solutions({ d: { SOLUTIONS: S } }) {
  const dot = S.p.indexOf('. ')
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ip-sols">
      <div className="sp-wrap">
        <div className="ip-shead">
          <div><Head eyebrow={S.eyebrow} h2={S.h2} id="ip-sols" /></div>
          <p><b>{S.p.slice(0, dot + 1)}</b> {S.p.slice(dot + 2)}</p>
        </div>
        <div className="ip-sols">
          {S.items.map(c => (
            <article className="ip-sol" key={c.h3}>
              <Sample id={c.sample} />
              <div className="ip-sb">
                <span className="sp-kicker">{c.kicker}</span>
                <h3>{c.h3}</h3>
                <p>{c.p}</p>
                <div className="mk-chips">{c.chips.map(x => <span key={x} className="mk-chip">{x}</span>)}</div>
                <Link href={c.link[1]} className="sp-a">{c.link[0]}</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="ip-note"><Pieces list={S.note} /></p>
      </div>
    </section>
  )
}

// Medical devices only: the four CDSCO risk classes as tabs, with a plain-English note and a "not regulatory advice" line.
function Regulation({ d: { REG: R } }) {
  return (
    <section className="sp-paper sp-sec" id="cdsco" aria-labelledby="ip-reg">
      <div className="sp-wrap ip-reggrid">
        <div>
          <Head eyebrow={R.eyebrow} h2={R.h2} id="ip-reg"><p className="ip-p"><Pieces list={R.p} /></p></Head>
          {R.source && <p className="ip-csrc ip-regsrc">Source: <SrcLink s={R.source} /></p>}
          <p className="ip-p" style={{ marginTop: '18px' }}><Pieces list={R.fits} /></p>
          <p className="ip-fn"><Pieces list={R.disclaimer} /></p>
        </div>
        <ClassTabs classes={R.classes} active={R.active} labels={R.labels} />
      </div>
    </section>
  )
}

// `ordered` makes the bullets a numbered timeline; `quote` is the client quote card; `rnote` is a line under the stats (right-hand column).
function Case({ d: { CASE: C } }) {
  const List = C.ordered ? 'ol' : 'ul'
  return (
    <section className="sp-dark sp-sec" id="case" aria-labelledby="ip-case">
      <div className="sp-wrap ip-case">
        <div>
          <Head eyebrow={C.eyebrow} h2={C.h2} id="ip-case" />
          <p className="b"><Pieces list={C.p} /></p>
          <List>{C.bullets.map((b, i) => <li key={i}><Pieces list={b} /></li>)}</List>
          {C.honest && <p className="hn">{C.honest}</p>}
          <div className="sp-btns">
            <Link href={C.primary[1]} className="sp-btn">{C.primary[0]}</Link>
            <a href="#audit" className="sp-btn sp-btn-line">Get the same audit</a>
          </div>
        </div>
        <div>
          <div className={'ip-cs' + (C.stats.length === 3 ? ' three' : '')}>{C.stats.map(([n, l]) => <div key={n} className={n.length > 14 ? 'long' : ''}><b>{n}</b><span>{l}</span></div>)}</div>
          {C.quote && (
            <figure className="ip-cq">
              <blockquote>“{C.quote.text}”</blockquote>
              <figcaption><b>{C.quote.by}</b> · {C.quote.role}{C.quote.source && <span className="ip-s"> Source: <SrcLink s={C.quote.source} /></span>}</figcaption>
            </figure>
          )}
          {C.rnote && <p className="ip-crn"><Pieces list={C.rnote} /></p>}
        </div>
      </div>
    </section>
  )
}

function Fit({ d: { FIT: F } }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ip-fit">
      <div className="sp-wrap">
        <Head eyebrow={F.eyebrow} h2={F.h2} id="ip-fit"><p className="sp-lead">{Array.isArray(F.p) ? <Pieces list={F.p} /> : F.p}</p></Head>
        <div className="ip-five">{F.items.map(([h, p]) => <article className="ip-fc" key={h}><h3>{h}</h3><p>{p}</p></article>)}</div>
        {F.note && <p className="ip-fn">{F.note}</p>}
      </div>
    </section>
  )
}

function Myths({ d: { MYTHS: M } }) {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ip-myths">
      <div className="sp-wrap">
        <Head eyebrow={M.eyebrow} h2={M.h2} id="ip-myths"><p className="sp-lead">{Array.isArray(M.p) ? <Pieces list={M.p} /> : M.p}</p></Head>
        <div className="ip-myths">
          {M.items.map(([m, r]) => (
            <article className="ip-my" key={m}>
              <small>MYTH</small>
              <h3>{m}</h3>
              <span className="re">REALITY</span>
              <p>{r}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Quiz({ d: { QUIZ: Q } }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ip-quiz">
      <div className="sp-wrap">
        <Head eyebrow={Q.eyebrow} h2={Q.h2} id="ip-quiz"><p className="sp-lead">{Q.p}</p></Head>
        <Readiness questions={Q.questions} button={Q.button} foot={<Pieces list={Q.deeper} />} />
      </div>
    </section>
  )
}

function Glossary({ d: { GLOSSARY: G } }) {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ip-glossary">
      <div className="sp-wrap">
        <Head eyebrow={G.eyebrow} h2={G.h2} id="ip-glossary"><p className="sp-lead">{G.p}</p></Head>
        <dl className="ip-gl">{G.terms.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
      </div>
    </section>
  )
}

function Start({ d: { START: S } }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ip-start">
      <div className="sp-wrap">
        <Head eyebrow={S.eyebrow} h2={S.h2} id="ip-start"><p className="sp-lead"><Pieces list={S.p} /></p></Head>
        <div className="ip-steps">{S.steps.map(([t, h, p]) => <article className="ip-st" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}</div>
      </div>
    </section>
  )
}

function Faq({ d: { FAQ: F } }) {
  return (
    <section className="sp-paper sp-sec" id="faq" aria-labelledby="sp-faq">
      <div className="sp-wrap">
        <div className="sp-faq">
          <Head eyebrow={F.eyebrow} h2={F.h2} id="sp-faq" />
          <div style={{ marginTop: '32px' }}>
            {F.items.map(f => (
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

function Audit({ d }) {
  const A = d.AUDIT
  return (
    <section className="sp-dark sp-sec ip-audit" id="audit" aria-labelledby="sp-audit">
      <div className="sp-wrap sp-audit">
        <div>
          <Head eyebrow={A.eyebrow} h2={A.h2} id="sp-audit"><p className="sp-lead">{A.p}</p></Head>
          <ul className="ip-checks">{A.checks.map(c => <li key={c}>{c}</li>)}</ul>
          <div className="sp-rather">
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={A.whatsapp} {...ext}>WhatsApp us</a>
          </div>
        </div>
        <AuditForm source={d.SOURCE} subject={d.PAGE_LABEL} label={A.form.label} options={A.form.options} companyLabel={A.form.companyLabel} select2Label={A.form.select2Label} select2Options={A.form.select2Options} select2Radio answerLabel={A.form.label} button={A.form.button} />
      </div>
    </section>
  )
}

function Guides({ d: { GUIDES: G }, covers }) {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="sp-guides">
      <div className="sp-wrap">
        <Head h2={G.h2} id="sp-guides" />
        <div className="sp-guides cg">
          {G.items.map(g => (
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

function Others({ d: { OTHERS: O } }) {
  return (
    <section className="sp-cream sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-labelledby="ip-others">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="ip-others" style={{ fontSize: 'var(--fs-h2)' }}>{O.h2}</h2>
        <p className="ip-p">{O.p}</p>
        <div className="mk-others">{O.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}<Link href={O.all[1]}>{O.all[0]}</Link></div>
      </div>
    </section>
  )
}

function Sources({ d: { SOURCES: S } }) {
  return (
    <section className="sp-paper sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-labelledby="ip-sources">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="ip-sources" style={{ fontSize: 'var(--fs-h2-article)' }}>Sources</h2>
        <ol className="ip-src">
          {S.map(([t, u], i) => (
            <li key={u} id={`src-${i + 1}`}>{isOutsideLink(u) ? t : /^https?:/.test(u) ? <a href={u} {...ext}>{t}</a> : <Link href={u}>{t}</Link>}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// `d` is the whole content module of one industry (textile.js, garment.js, jewellery.js, d2c.js or meddev.js). A module that has a REG block gets the
// CDSCO section after the solutions; one with no SOURCES list (D2C and medical devices link each figure to its source in place) has no Sources section.
export default function IndustryPage({ d, covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: INDUSTRY_CSS }} />
      <Hero d={d} />
      <Numbers d={d} />
      <Margin d={d} />
      <Calc d={d} />
      <Day d={d} />
      <Flow d={d} />
      <Solutions d={d} />
      {d.REG && <Regulation d={d} />}
      <Case d={d} />
      <Fit d={d} />
      <Myths d={d} />
      <Quiz d={d} />
      <Glossary d={d} />
      <Start d={d} />
      <Faq d={d} />
      <Audit d={d} />
      <Guides d={d} covers={covers} />
      <Others d={d} />
      {d.SOURCES && <Sources d={d} />}
      <MobileCta />
    </div>
  )
}
