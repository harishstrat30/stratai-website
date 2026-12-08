import Link from 'next/link'
import AuditNext from '@/components/solutions/AuditNext'
import { Sample } from '../homepage/Samples'
import AuditForm from './AuditForm'
import { SOLUTIONS_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, META, HERO, WHAT, COMPARE, SYSTEMS, INDUSTRY_MATRIX, BUILT, PROOF, TEAM, FAQ, AUDIT, GUIDES,
} from './content'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const initials = (n = '') => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()

// Text pieces: a plain string, or [label, href] for a link.
function Pieces({ list, cls }) {
  return list.map((p, i) => (typeof p === 'string' ? p : <Link key={i} href={p[1]} className={cls}>{p[0]}</Link>))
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
    <section className="sp-dark" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › Solutions</nav>
        <span className="sp-eyebrow">{HERO.eyebrow}</span>
        <h1 className="sp-h1" id="sp-h1">Manufacturing AI solutions that each fix one <em>P&amp;L line.</em></h1>
        <p className="sp-lead"><b>StratAI</b> {HERO.intro}</p>
        <p className="sp-ask">{HERO.askH}</p>
        <div className="sp-chips">{HERO.chips.map(([t, h]) => <a key={t} href={h} className="sp-chip">{t}</a>)}</div>
        <div className="sp-btns">
          <a href="#audit" className="sp-btn">Find my first system — free audit</a>
          <a href="#compare" className="sp-btn sp-btn-line">Compare all five</a>
        </div>
        <p className="sp-reviewed">
          <Link href="/claude-partner/">Anthropic Registered Partner</Link>
        </p>
      </div>
    </section>
  )
}

function What() {
  return (
    <section className="sp-paper sp-sec sp-what" aria-labelledby="sp-what">
      <div className="sp-wrap sp-two">
        <div>
          <h2 className="sp-h2" id="sp-what">{WHAT.h2}</h2>
          <p className="sp-bold"><b>{WHAT.lead}</b> {WHAT.lead2}</p>
          <p className="sp-p">{WHAT.p} <Link href={WHAT.link[1]} className="sp-a">{WHAT.link[0]}</Link>.</p>
        </div>
        <div className="sp-mini">{WHAT.cards.map(([b, t]) => <div key={b}><b>{b}</b><span>{t}</span></div>)}</div>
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
              {COMPARE.rows.map(([name, slug, problem, data, use, pl]) => (
                <tr key={slug}>
                  <td><Link href={`/solutions/${slug}/`}>{name}</Link></td>
                  <td>{problem}</td><td>{data}</td><td>{use}</td><td className="strong">{pl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function System({ s, i }) {
  const reversed = i % 2 === 1
  return (
    <section className={`sp-sys ${reversed ? 'rev sp-cream' : 'sp-paper'}`} id={s.id} aria-labelledby={`${s.id}-h`}>
      <div className="sp-wrap sp-sys-grid">
        <div>
          <span className="sp-kicker">{s.abbr} · {s.system}</span>
          <h3 id={`${s.id}-h`}>{s.h3}</h3>
          <p className="sp-slead">{s.lead}</p>
          <ul>{s.bullets.map(b => <li key={b}>{b}</li>)}</ul>
          <dl className="sp-dl">
            <dt>Runs on</dt><dd>{s.runsOn}</dd>
            <dt>Strong fit for</dt>
            <dd>{s.fit.map(([n, h], k) => <span key={h}>{k > 0 && ' · '}<Link href={h}>{n}</Link></span>)}</dd>
            <dt>Read more</dt>
            <dd><ul>{s.read.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul></dd>
          </dl>
          <div className="sp-btns">
            <Link href={`/solutions/${s.slug}/`} className="sp-btn">Explore {s.name} →</Link>
            <a href="#audit" className="sp-a">Check if it fits my plant</a>
          </div>
        </div>
        <div className="sp-visual"><Sample id={s.sample} /></div>
      </div>
    </section>
  )
}

function Systems() {
  return (
    <>
      <section className="sp-paper sp-sec" style={{ paddingBottom: '56px' }} aria-labelledby="sp-systems">
        <div className="sp-wrap"><Head eyebrow={SYSTEMS.eyebrow} h2={SYSTEMS.h2} p={SYSTEMS.p} id="sp-systems" /></div>
      </section>
      {SYSTEMS.items.map((s, i) => <System key={s.id} s={s} i={i} />)}
    </>
  )
}

function Matrix() {
  const M = INDUSTRY_MATRIX
  return (
    <section className="sp-cream sp-sec" aria-labelledby="sp-matrix">
      <div className="sp-wrap">
        <Head eyebrow={M.eyebrow} h2={M.h2} p={M.p} id="sp-matrix" />
        <div className="sp-table sp-matrix">
          <table>
            <thead>
              <tr>
                <th scope="col">Industry</th>
                {M.columns.map(([n, h]) => <th key={n} scope="col"><Link href={h}>{n}</Link></th>)}
              </tr>
            </thead>
            <tbody>
              {M.rows.map(([[name, href], cells]) => (
                <tr key={href}>
                  <td><Link href={href}>{name}</Link></td>
                  {cells.map((c, k) => (
                    <td key={k}>{c === 'start' ? <span className="sp-pill start">Start here</span> : c === 'next' ? <span className="sp-pill next">Next</span> : <span className="sp-dash" aria-label="Not a priority">—</span>}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="sp-links"><Link href="/industries/" className="sp-a">{M.all}</Link></div>
      </div>
    </section>
  )
}

function Built() {
  return (
    <section className="sp-dark sp-sec" aria-labelledby="sp-built">
      <div className="sp-wrap">
        <Head eyebrow={BUILT.eyebrow} h2={BUILT.h2} p={BUILT.p} id="sp-built" />
        <div className="sp-steps">
          {BUILT.steps.map(s => (
            <article className="sp-step" key={s.h}>
              <div className="t">{s.tag}</div>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
              <Link href={s.href} className="sp-a">{s.link}</Link>
            </article>
          ))}
        </div>
        <p className="sp-built"><Pieces list={BUILT.built} /></p>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="sp-proof">
      <div className="sp-wrap">
        <Head eyebrow={PROOF.eyebrow} h2={PROOF.h2} p={PROOF.p} id="sp-proof" />
        <div className="sp-cases">
          {PROOF.items.map(c => (
            <Link href={c.href} className="sp-case" key={c.href}>
              <span className="tg">{c.tag}</span>
              <h3>{c.h}</h3>
              <span className="go">{PROOF.link}</span>
            </Link>
          ))}
        </div>
        <figure className="sp-quote">
          <blockquote>“{PROOF.quote}”</blockquote>
          <figcaption className="by"><b>{PROOF.by}</b>, {PROOF.byRole}<Link href={PROOF.story[1]}>{PROOF.story[0]}</Link></figcaption>
        </figure>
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
          <p className="sp-teamtext">{TEAM.p} <Link href={TEAM.partner[1]}>{TEAM.partner[0]}</Link>.</p>
          <Link href={TEAM.link[1]} className="sp-a">{TEAM.link[0]}</Link>
        </div>
        <div className="sp-team">
          {TEAM.members.map(m => {
            const row = team.find(t => (t.name || '').split(' ')[0].toLowerCase() === m.key)
            const photo = m.photo || row?.avatar_url
            return (
              <div className="sp-member" key={m.key}>
                <div className="sp-photo">{photo ? <img src={photo} alt={m.name} width="200" height="200" loading="lazy" decoding="async" /> : <span>{initials(m.name)}</span>}</div>
                <div>
                  <b>{m.name}</b>
                  <p>{m.role}</p>
                  {row?.linkedin_url && <a href={row.linkedin_url} {...ext}>LinkedIn</a>}
                </div>
              </div>
            )
          })}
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
        <AuditForm />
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

export default function SolutionsHub({ team = [], covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: SOLUTIONS_CSS }} />
      <Hero />
      <What />
      <Compare />
      <Systems />
      <Matrix />
      <Built />
      <Proof />
      <Team team={team} />
      <Faq />
      <Audit />
      <Guides covers={covers} />
    </div>
  )
}
