import Link from 'next/link'
import AuditForm from '../solutions/AuditForm'
import HeroForm from '../services-hub/HeroForm'
import MobileCta from '../services-hub/MobileCta'
import { Pieces } from '../industry-page/IndustryPage'
import { IH_CSS } from './styles'
import LeakPicker from './LeakPicker'
import { isOutsideLink } from '@/lib/outsideLinks'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const PHONE_DISPLAY = '+91 89253 13148'
const PHONE_TEL = 'tel:+918925313148'

// A link to a source page: an outside page opens in a new tab, one of our own pages stays in the same tab.
const Src = ({ s }) => (isOutsideLink(s[1]) ? <>{s[0]}</> : /^https?:/.test(s[1]) ? <a href={s[1]} {...ext}>{s[0]}</a> : <Link href={s[1]}>{s[0]}</Link>)

function Head({ eyebrow, h2, id, children }) {
  return (
    <>
      {eyebrow && <span className="sp-eyebrow">{eyebrow}</span>}
      <h2 className="sp-h2" id={id}>{h2}</h2>
      {children}
    </>
  )
}

function Hero({ c: { HERO, SECTORS, META, SOURCE, PAGE_LABEL, SECTOR_OPTIONS } }) {
  return (
    <section className="sv-herodark ip-hero ih-hero" id="sv-hero" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › Industries</nav>
        <div className="sv-hero-grid">
          <div>
            {/* The page's one H1 is the keyword line, shown under the brand headline with the look of the sub line; the brand headline keeps the look of the big headline (as a paragraph), same as the Services and industry pages. */}
            <p className="sp-h1">{HERO.h1[0]}<em>{HERO.h1[1]}</em></p>
            <h1 className="sv-sub" id="sp-h1">{HERO.sub}</h1>
            <p className="sp-lead"><Pieces list={HERO.lead} /></p>
            <div className="ih-jump">
              <p id="ih-jump">{HERO.jump}</p>
              <ul aria-labelledby="ih-jump">{SECTORS.jump.map(([t, slug]) => <li key={slug}><a href={`#ind-${slug}`}>{t}</a></li>)}</ul>
            </div>
            <div className="sp-btns">{HERO.buttons.map(([t, h]) => <a key={h} href={h} className="sp-btn sp-btn-line">{t}</a>)}</div>
            <p className="sp-reviewed">Reviewed by <Link href="/about-us/">{HERO.reviewer}</Link>, {HERO.reviewerRole}{HERO.reviewerAfter} · Updated {META.updated}</p>
          </div>
          <HeroForm eyebrow={HERO.form.eyebrow} heading={HERO.form.heading} sub={HERO.form.sub} source={SOURCE} subject={PAGE_LABEL} showCompany={false} selectLabel={HERO.form.selectLabel} selectOptions={SECTOR_OPTIONS} button={HERO.form.button} whatsapp={HERO.form.whatsapp} />
        </div>
      </div>
    </section>
  )
}

function Card({ s }) {
  const [big, label, src] = s.fact
  const parts = big.split(' vs ') // "37.5% vs 5.3%": the "vs" is set smaller and in orange
  return (
    <article className="ih-card" id={`ind-${s.slug}`}>
      <div className="ih-top"><span className="ih-n" aria-hidden="true">{s.n}</span><span className="ih-where">{s.where}</span></div>
      <h3>{s.h3}</h3>
      <div className="ih-fact">
        <b>{parts.length === 2 ? <>{parts[0]} <i>vs</i> {parts[1]}</> : big}</b>
        <span>{label}</span>
        <em>Source: <Src s={src} /></em>
      </div>
      <ol className="ih-flow" aria-label={`${s.h3}: the process`}>{s.flow.map(f => <li key={f}>{f}</li>)}</ol>
      <p className="b"><strong>What we build:</strong> {s.build}</p>
      <div className="mk-chips">{s.systems.map(x => <span key={x} className="mk-chip">{x}</span>)}</div>
      <Link href={`/industries/${s.slug}/`} className="sp-a">{s.link}</Link>
    </article>
  )
}

function Sectors({ c: { SECTORS: S } }) {
  const [a, b, d] = S.chainCards
  return (
    <section className="sp-paper sp-sec" id="sectors" aria-labelledby="ih-sectors">
      <div className="sp-wrap">
        <div className="ih-head"><Head eyebrow={S.eyebrow} h2={S.h2} id="ih-sectors"><p className="sp-lead">{S.p}</p></Head></div>
        <p className="ih-label">{S.chain}</p>
        <div className="ih-row3">
          <Card s={a} />
          <div className="ih-arrow" aria-hidden="true"><span>{S.links[0]}</span></div>
          <Card s={b} />
          <div className="ih-arrow" aria-hidden="true"><span>{S.links[1]}</span></div>
          <Card s={d} />
        </div>
        <p className="ih-label">{S.own}</p>
        <div className="ih-row2">{S.ownCards.map(s => <Card key={s.slug} s={s} />)}</div>
        <div className="ih-other">
          <div>
            <p className="k">{S.other.kicker}</p>
            <h3>{S.other.h3}</h3>
            <p className="t"><Pieces list={S.other.p} /></p>
          </div>
          <a href={S.other.button[1]} className="sp-btn">{S.other.button[0]}</a>
        </div>
      </div>
    </section>
  )
}

function Proof({ c: { PROOF: P } }) {
  return (
    <section className="sp-dark sp-sec" id="proof" aria-labelledby="ih-proof">
      <div className="sp-wrap">
        <div className="ih-head"><Head eyebrow={P.eyebrow} h2={P.h2} id="ih-proof"><p className="sp-lead">{P.p}</p></Head></div>
        <div className="ih-proof">
          {P.items.map(x => (
            <article className="ih-pc" key={x.label}>
              <div className={'ih-pt' + (x.tone === 'wip' ? ' wip' : '')}><span className="l">{x.label}</span><span className={'ih-badge' + (x.tone === 'wip' ? ' wip' : '')}>{x.badge}</span></div>
              <b className="big">{x.big}</b>
              <p className="x">{x.text}</p>
              <p className="w">{x.who}</p>
              <p className="ih-src">Source: <Src s={x.src} /></p>
              <Link href={x.link[1]} className="go">{x.link[0]}</Link>
            </article>
          ))}
        </div>
        <p className="ih-after"><Pieces list={P.after} /></p>
      </div>
    </section>
  )
}

function Matrix({ c: { MATRIX: M } }) {
  return (
    <>
      <h3 className="ih-mxh" id="ih-mx-h">{M.h3}</h3>
      <div className="ih-mx">
        <p className="ih-leg">
          <span><i className="ih-dot" aria-hidden="true" /> {M.core}</span>
          <span><i className="ih-dot off" aria-hidden="true" /> {M.avail}</span>
        </p>
        <table aria-labelledby="ih-mx-h">
          <thead>
            <tr>
              <th scope="col">{M.industry}</th>
              {M.systems.map(s => <th scope="col" key={s.slug}><Link href={`/solutions/${s.slug}/`}>{s.name}</Link></th>)}
            </tr>
          </thead>
          <tbody>
            {M.rows.map(([name, slug, cells]) => (
              <tr key={slug}>
                <th scope="row"><Link href={`/industries/${slug}/`}>{name}</Link></th>
                {cells.map((v, i) => (
                  <td key={i}>
                    <i className={'ih-dot' + (v ? '' : ' off')} aria-hidden="true" />
                    <span className="ih-sr">{v ? M.core : M.avail}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function Leak({ c }) {
  const L = c.LEAK
  return (
    <section className="sp-cream sp-sec" id="leak" aria-labelledby="ih-leak">
      <div className="sp-wrap">
        <div className="ih-head"><Head eyebrow={L.eyebrow} h2={L.h2} id="ih-leak"><p className="sp-lead">{L.p}</p></Head></div>
        <LeakPicker L={L} />
        <Matrix c={c} />
      </div>
    </section>
  )
}

function Learn({ c: { LEARN: S } }) {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ih-learn">
      <div className="sp-wrap">
        <div className="ih-head"><Head eyebrow={S.eyebrow} h2={S.h2} id="ih-learn"><p className="sp-lead">{S.p}</p></Head></div>
        <div className="ih-three">
          {S.items.map(([h, p], i) => (
            <article className="ih-lc" key={h}>
              <span className="no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
        <figure className="ih-quote">
          <blockquote>“{S.quote.text}”</blockquote>
          <figcaption><b>{S.quote.by}</b>, {S.quote.role}, in our <Link href={S.quote.in[1]}>{S.quote.in[0]}</Link></figcaption>
        </figure>
        <p className="ih-more"><Pieces list={S.more} /></p>
      </div>
    </section>
  )
}

function Systems({ c: { SYSTEMS: S } }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="systems-h">
      <div className="sp-wrap">
        <Head eyebrow={S.eyebrow} h2={S.h2} id="systems-h"><p className="sp-lead"><Pieces list={S.p} /></p></Head>
        <dl className="ih-syl">
          {S.items.map(([name, slug, d]) => <div key={slug}><dt><Link href={`/solutions/${slug}/`}>{name}</Link></dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

function Faq({ c: { FAQ: F } }) {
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

function Audit({ c: { AUDIT: A, SOURCE, PAGE_LABEL } }) {
  return (
    <section className="sp-dark sp-sec ip-audit" id="audit" aria-labelledby="sp-audit">
      <div className="sp-wrap sp-audit">
        <div>
          <Head eyebrow={A.eyebrow} h2={A.h2} id="sp-audit"><p className="sp-lead">{A.p}</p></Head>
          <ul className="ip-checks">{A.checks.map(x => <li key={x}>{x}</li>)}</ul>
          <div className="sp-rather">
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={A.whatsapp} {...ext}>WhatsApp us</a>
          </div>
        </div>
        <AuditForm source={SOURCE} subject={PAGE_LABEL} label={A.form.label} options={A.form.options} answerLabel={A.form.label} checksLabel={A.form.checksLabel} checks={A.form.checks} button={A.form.button} />
      </div>
    </section>
  )
}

function Guides({ c: { GUIDES: G, SERVICES: V }, covers }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="sp-guides">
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
        <h2 className="sp-h2" id="ih-svc" style={{ marginTop: '64px', fontSize: 'var(--fs-h2)' }}>{V.h2}</h2>
        <div className="ih-svc">
          <p>{V.p}</p>
          <div className="mk-others">{V.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
        </div>
      </div>
    </section>
  )
}

// `c` is the whole content module (./content.js). `covers` maps a guide slug to the cover set in the CMS; a guide without one uses the bundled /public/blog-covers file.
export default function IndustriesHub({ c, covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: IH_CSS }} />
      <Hero c={c} />
      <Sectors c={c} />
      <Proof c={c} />
      <Leak c={c} />
      <Learn c={c} />
      <Systems c={c} />
      <Faq c={c} />
      <Audit c={c} />
      <Guides c={c} covers={covers} />
      <MobileCta />
    </div>
  )
}
