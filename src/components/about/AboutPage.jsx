import Link from 'next/link'
import AuditNext from '@/components/solutions/AuditNext'
import AuditForm from '../solutions/AuditForm'
import { ABOUT_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, EMAIL, MAP_SRC, MAP_LINK, META, HERO, GLANCE, STORY, FIVE, LEVELS, NUMBERS, TEAM, CLIENTS, CREDENTIALS, WHERE, FAQ, AUDIT, EXPLORE,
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
    <section className="sv-herodark" aria-labelledby="sp-h1">
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › About us</nav>
        <div className="sv-hero-grid">
          <div>
            <span className="sp-eyebrow">{HERO.eyebrow}</span>
            <h1 className="sp-h1" id="sp-h1">We build AI that factory floors <em>actually use.</em></h1>
            <p className="sv-sub">{HERO.sub}</p>
            <p className="sp-lead"><b>{HERO.lead}</b>{HERO.lead2}</p>
            <div className="sp-btns">
              <a href="#team" className="sp-btn sp-btn-line">Meet the team</a>
              <a href="#audit" className="sp-btn">Start with a conversation</a>
            </div>
            <p className="sp-reviewed">{HERO.maintained} · Updated <time dateTime={META.updatedISO}>{META.updated}</time></p>
          </div>
          <aside className="sv-card ab-glance" aria-labelledby="ab-glance">
            <h2 id="ab-glance">{GLANCE.h2}</h2>
            <dl>
              {GLANCE.rows.map(([k, v, href]) => (
                <div style={{ display: 'contents' }} key={k}>
                  <dt>{k}</dt>
                  <dd>{href ? <Link href={href}>{v}</Link> : v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ab-story">
      <div className="sp-wrap ec-two">
        <div>
          <span className="sp-eyebrow">{STORY.eyebrow}</span>
          <h2 id="ab-story">{STORY.h2}</h2>
          <p className="b">{STORY.lead}</p>
          <p className="p">{STORY.p}</p>
        </div>
        <div className="ab-bel">
          <h3>{STORY.believe.h3}</h3>
          {STORY.believe.items.map(([b, t]) => <p key={b}><b>{b}</b>{t}</p>)}
        </div>
      </div>
    </section>
  )
}

function Five() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ab-five">
      <div className="sp-wrap">
        <div className="ab-fhead">
          <div>
            <span className="sp-eyebrow">{FIVE.eyebrow}</span>
            <h2 className="sp-h2" id="ab-five" style={{ margin: 0 }}>{FIVE.h2}</h2>
          </div>
          <p className="sp-lead"><b>{FIVE.lead}</b>{FIVE.lead2}</p>
        </div>
        <div className="ab-five">
          {FIVE.items.map(([h, p], i) => <article className="ab-fc" key={h}><i>{String(i + 1).padStart(2, '0')}</i><h3>{h}</h3><p>{p}</p></article>)}
        </div>
        <p className="ab-quote">“{FIVE.quote}”</p>
      </div>
    </section>
  )
}

function Levels() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="ab-levels">
      <div className="sp-wrap ab-lvgrid">
        <div className="ab-lvtext">
          <span className="sp-eyebrow">{LEVELS.eyebrow}</span>
          <h2 className="sp-h2" id="ab-levels">{LEVELS.h2}</h2>
          <p className="sp-lead"><Pieces list={LEVELS.p} /></p>
          <p className="ab-lvlink"><Link href={LEVELS.link[1]} className="sp-a">{LEVELS.link[0]}</Link></p>
        </div>
        <div className="ab-lv">
          {LEVELS.items.map(([h, p], i) => <div className={`ab-bar b${i + 1}`} key={h}><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div>
    </section>
  )
}

function Numbers() {
  return (
    <section className="sp-dark sp-sec" aria-labelledby="ab-nums">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{NUMBERS.eyebrow}</span>
        <h2 className="sp-h2" id="ab-nums" style={{ margin: 0 }}>{NUMBERS.h2}</h2>
        <div className="ab-nums">
          {NUMBERS.items.map(([n, l, s]) => <div className="ab-num" key={l}><b>{n}</b><strong>{l}</strong><span>{s}</span></div>)}
        </div>
        <p className="ab-numtext"><b>{NUMBERS.lead}</b>{NUMBERS.p}<Link href={NUMBERS.link[1]} className="sp-a">{NUMBERS.link[0]}</Link></p>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="sp-cream sp-sec" id="team" aria-labelledby="ab-team">
      <div className="sp-wrap">
        <Head eyebrow={TEAM.eyebrow} h2={TEAM.h2} p={TEAM.p} id="ab-team" />
        <div className="ab-team">
          {TEAM.members.map(m => (
            <article className="ab-tc" key={m.key}>
              <div className="ab-ph">
                <img src={m.photo} alt={m.alt} width={m.w} height={m.h} loading="lazy" decoding="async" />
              </div>
              <h3>{m.name}</h3>
              <p className="role">{m.role}</p>
              <p className="bio">{m.bio}</p>
              <div className="mk-chips">{m.tags.map(t => <span key={t} className="mk-chip">{t}</span>)}</div>
              <div className="lk">
                <a href={m.linkedin} {...ext}>LinkedIn profile</a>
                {m.more && <Link href={m.more[1]}>{m.more[0]}</Link>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClientsCredentials() {
  return (
    <section className="sp-dark sp-sec">
      <div className="sp-wrap ab-cc">
        <div aria-labelledby="ab-clients">
          <span className="sp-eyebrow">{CLIENTS.eyebrow}</span>
          <h2 className="sp-h2" id="ab-clients">{CLIENTS.h2}</h2>
          <p className="sp-lead">{CLIENTS.p}</p>
          <div className="ab-cl" style={{ marginTop: '24px' }}>
            {CLIENTS.items.map(([n, s, logo, w, h]) => (
              <div key={n}>
                <div className="ab-clt"><b>{n}</b><span>{s}</span></div>
                <span className={w / h >= 3.5 ? 'ab-clg wide' : 'ab-clg'}><img src={logo} width={w} height={h} alt="" loading="lazy" decoding="async" /></span>
              </div>
            ))}
          </div>
          <p className="ab-ind">
            {CLIENTS.industryH}{' '}
            {CLIENTS.industries.map(([n, h], i) => <span key={h}>{i > 0 && ' · '}<Link href={h}>{n}</Link></span>)}
          </p>
        </div>
        <div aria-labelledby="ab-cred">
          <span className="sp-eyebrow">{CREDENTIALS.eyebrow}</span>
          <h2 className="sp-h2" id="ab-cred">{CREDENTIALS.h2}</h2>
          <div className="ab-cr">
            {CREDENTIALS.items.map(c => (
              <article key={c.h3}>
                <i className={c.dark ? 'dk' : undefined} aria-hidden="true">{c.mark}</i>
                <div>
                  <h3>{c.h3}</h3>
                  <p>{c.p}<Link href={c.link[1]}>{c.link[0]}</Link></p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Where() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="ab-where">
      <div className="sp-wrap ab-wh">
        <div>
          <span className="sp-eyebrow">{WHERE.eyebrow}</span>
          <h2 className="sp-h2" id="ab-where">{WHERE.h2}</h2>
          <p className="l"><b>{WHERE.lead}</b>{WHERE.lead2}</p>
          <p className="p">{WHERE.p}</p>
          <div className="ab-addr">
            <b>{WHERE.card.name}</b>
            <address>{WHERE.card.address}</address>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <Link href="/contact/">Contact page</Link> · <a href={MAP_LINK} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
          </div>
        </div>
        <div className="ab-map">
          <iframe src={MAP_SRC} title="StratAI office on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <svg className="ab-pin" viewBox="0 0 24 32" aria-hidden="true" focusable="false"><path d="M12 0C5.4 0 0 5.2 0 11.6 0 20 12 32 12 32s12-12 12-20.4C24 5.2 18.6 0 12 0z" fill="#FD6907" /><circle cx="12" cy="11.5" r="4.5" fill="#fff" /></svg>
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
            <Link href={AUDIT.engage[1]} className="sp-a">{AUDIT.engage[0]}</Link>
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={WHATSAPP} {...ext}>WhatsApp us</a>
          </div>
          <AuditNext />
        </div>
        <AuditForm source="about-us" subject="About page" options={[]} notesLabel={AUDIT.notesLabel} button="Book your free AI audit" />
      </div>
    </section>
  )
}

function Explore() {
  return (
    <section className="sp-cream sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-labelledby="ab-explore">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="ab-explore" style={{ fontSize: 'var(--fs-h2)', margin: 0 }}>{EXPLORE.h2}</h2>
        <div className="ab-ex">
          {EXPLORE.items.map(([k, t, h]) => <Link key={h} href={h}><small>{k}</small><b>{t}</b></Link>)}
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: ABOUT_CSS }} />
      <Hero />
      <Story />
      <Five />
      <Levels />
      <Numbers />
      <Team />
      <ClientsCredentials />
      <Where />
      <Faq />
      <Audit />
      <Explore />
    </div>
  )
}
