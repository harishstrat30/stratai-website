import Link from 'next/link'
import { AUDIT_HREF } from '@/lib/nav'
import { HOME_CSS } from './styles'
import { Sample } from './Samples'
import MapPin from '../ui/MapPin'
import HeroCard from './HeroCard'
import HeroBackdrop from './HeroBackdrop'
import { AuditForm } from './AuditForms'
import {
  PHONE_DISPLAY, PHONE_TEL, EMAIL, WHATSAPP, ADDRESS_LINES, MAP_SRC, MAP_LINK,
  HERO, HERO_CHIPS, HERO_SHIPPED, HERO_PROOF, GLANCE, STATS, CLIENTS, DIFFERENT, SOLUTIONS, INDUSTRIES, SERVICES, HOW, CASES, REVIEWS, TEAM,
  LOCATION, HUB, FAQ, AUDIT,
} from './content'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const initials = (n = '') => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()

function Head({ eyebrow, h2, p, id }) {
  return (
    <>
      {eyebrow && <span className="hp-eyebrow">{eyebrow}</span>}
      <h2 className="hp-h2" id={id}>{h2}</h2>
      {p && <p className="hp-lead">{p}</p>}
    </>
  )
}

// Outline icons for the four outcome chips (16px, drawn in the chip's orange)
const CHIP_ICONS = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.6-4.6M11 8.5v5M8.5 11h5" /></>,
  gauge: <><path d="M4 17a8 8 0 1116 0" /><path d="M12 17l3.6-5" /></>,
  cart: <><circle cx="9" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /><path d="M3 4h2.5l2.2 11h10.2l2-8H6.4" /></>,
  trend: <><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
}

function Hero() {
  const trusted = CLIENTS.slice(0, 4).map(c => c.name)
  return (
    <section className="hp-herodark" aria-labelledby="hp-h1">
      <HeroBackdrop />
      {/* The site header has its own partner/phone strip on wide screens, so this one only shows on phones and tablets */}
      <div className="hp-strip">
        <div className="hp-wrap">
          <span><Link href="/claude-partner/">Anthropic Registered Partner</Link></span>
          <span><a href={PHONE_TEL}>{PHONE_DISPLAY}</a> · Coimbatore, Tamil Nadu</span>
        </div>
      </div>
      <div className="hp-wrap hp-hero">
        <div className="hp-hero-grid">
          <div className="hp-hero-main">
            <p className="hp-eyebrow">{HERO.eyebrow}</p>
            <h1 className="hp-h1" id="hp-h1">AI that shows up <span className="hp-nw">in your <em>P&amp;L.</em></span></h1>
            <p className="hp-lead"><b>{HERO.lead}</b> {HERO.body}</p>
            <ul className="hp-chips">
              {HERO_CHIPS.map(c => (
                <li key={c.t}>
                  <Link href={c.href} className="hp-chip">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{CHIP_ICONS[c.icon]}</svg>
                    {c.t}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="hp-shiplabel">{HERO_SHIPPED.label}</p>
            <ul className="hp-ship">
              {HERO_SHIPPED.items.map(s => (
                <li key={s.n}>
                  <b>{s.n}</b>
                  <span>{s.t} · <Link href={s.href}>{s.tag}</Link></span>
                </li>
              ))}
            </ul>
            <p className="hp-proof">
              {HERO_PROOF.map(([n, l], i) => <span key={l}>{i > 0 && ' · '}<b>{n}</b> {l}</span>)}
            </p>
            <Link href="/claude-partner/" className="hp-pbadge"><i aria-hidden="true" />Anthropic Registered Partner</Link>
            <p className="hp-trust">Trusted by {trusted.map((n, i) => <span key={n}>{i > 0 && ' · '}<b>{n}</b></span>)}</p>
          </div>
          {/* the rejection calculator and the free-audit form, joined in one card */}
          <div className="hp-hero-side">
            <HeroCard />
          </div>
        </div>
      </div>
    </section>
  )
}

// "StratAI at a glance": the facts box for readers and AI search engines. It sat inside the hero until the hero was rebuilt on
// 2026-12-15; it now has its own band under the client logos.
function Glance() {
  return (
    <section className="hp-white hp-glance-sec" aria-labelledby="hp-glance-h">
      <div className="hp-wrap">
        <div className="hp-glance">
          <h2 id="hp-glance-h">StratAI at a glance</h2>
          <dl>
            {GLANCE.map(([k, v, href]) => (
              <div key={k}><dt>{k}</dt><dd>{href ? <Link href={href}>{v}</Link> : v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="hp-white hp-statbar" aria-label="StratAI in numbers">
      <div className="hp-wrap hp-stats">
        {STATS.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
      </div>
    </section>
  )
}

// Logos differ a lot in shape (a thin wordmark next to a square badge), so each one is sized to cover about the same
// area rather than the same height: wide logos get a shorter box, squarer ones a taller box.
const LOGO_AREA = 5600
const LOGO_MAX_H = 72
const logoHeight = c => Math.min(LOGO_MAX_H, Math.round(Math.sqrt((LOGO_AREA * c.h) / c.w)))

// The tiles run in an endless loop (CSS only). The track holds the set of tiles four times and slides left by half of
// its width, which is two whole sets, so the jump back to the start is invisible. Only the first set is read by screen readers.
function Clients() {
  const COPIES = 4
  return (
    <section className="hp-cream hp-clients-sec" aria-labelledby="hp-clients-h">
      <div className="hp-wrap">
        <h2 className="hp-clients-label" id="hp-clients-h">Manufacturers and growth businesses we build for</h2>
      </div>
      <div className="hp-marq">
        <div className="hp-track">
          {Array.from({ length: COPIES }, (_, n) => (
            <div className="hp-set" key={n} aria-hidden={n > 0 ? 'true' : undefined}>
              {CLIENTS.map(c => (
                <div className="hp-client" key={c.name}>
                  <div className="hp-logo"><img src={c.logo} alt={n === 0 ? c.name : ''} width={c.w} height={c.h} style={{ height: logoHeight(c) }} loading="lazy" decoding="async" /></div>
                  <small>{c.note}</small>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="hp-wrap">
        <div className="hp-more"><Link href="/testimonials/" className="hp-a">Read what these clients say about working with StratAI →</Link></div>
      </div>
    </section>
  )
}

function Different() {
  const rows = [[DIFFERENT.typical, ''], [DIFFERENT.stratai, 'us']]
  return (
    <section className="hp-dark hp-sec" aria-labelledby="hp-diff">
      <div className="hp-wrap">
        <Head h2={DIFFERENT.h2} p={DIFFERENT.p} id="hp-diff" />
        <div className="hp-cmp">
          {rows.map(([c, cls]) => (
            <div className={cls} key={c.h}><h3>{c.h}</h3><ul>{c.items.map(i => <li key={i}>{i}</li>)}</ul></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Solutions() {
  const B = SOLUTIONS.banner
  return (
    <section className="hp-cream hp-sec" id="solutions" aria-labelledby="hp-sol">
      <div className="hp-wrap">
        <Head eyebrow={SOLUTIONS.eyebrow} h2={SOLUTIONS.h2} p={SOLUTIONS.p} id="hp-sol" />
        <div className="hp-grid hp-g5">
          {SOLUTIONS.items.map(s => (
            <article className="hp-card" key={s.code}>
              <Sample id={s.sample} />
              <div className="hp-cb">
                <div className="hp-code">{s.code}</div>
                <h3>{s.name}</h3>
                <p>{s.p}</p>
                <Link href={s.href} className="hp-a">{s.link}</Link>
              </div>
            </article>
          ))}
        </div>
        <div className="hp-bannerbox">
          <p><b>{B.b}</b> {B.t}</p>
          <div>
            <Link href="/solutions/" className="hp-a">{B.compare}</Link>
            <a href={AUDIT_HREF} className="hp-btn">{B.cta}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="hp-white hp-sec" id="industries" aria-labelledby="hp-ind">
      <div className="hp-wrap">
        <Head eyebrow={INDUSTRIES.eyebrow} h2={INDUSTRIES.h2} id="hp-ind" />
        <div className="hp-grid hp-g5 hp-ind">
          {INDUSTRIES.items.map(i => (
            <Link href={i.href} className="hp-card" key={i.name}>
              <Sample id={i.sample} />
              <div className="hp-cb"><h3>{i.name}</h3><p>{i.p}</p></div>
            </Link>
          ))}
        </div>
        <div className="hp-more"><Link href="/industries/" className="hp-a">{INDUSTRIES.all}</Link></div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="hp-cream hp-sec" id="services" aria-labelledby="hp-svc">
      <div className="hp-wrap">
        <Head eyebrow={SERVICES.eyebrow} h2={SERVICES.h2} p={SERVICES.p} id="hp-svc" />
        <div className="hp-grid hp-g4">
          {SERVICES.items.map(s => (
            <Link href={s.href} className="hp-card" key={s.name}>
              <Sample id={s.sample} />
              <div className="hp-cb"><h3>{s.name}</h3><p>{s.p}</p></div>
            </Link>
          ))}
        </div>
        <div className="hp-more"><Link href="/services/" className="hp-a">{SERVICES.all}</Link></div>
      </div>
    </section>
  )
}

function How() {
  return (
    <section className="hp-white hp-sec" id="how-we-work" aria-labelledby="hp-how">
      <div className="hp-wrap">
        <Head eyebrow={HOW.eyebrow} h2={HOW.h2} id="hp-how" />
        <div className="hp-grid hp-g3">
          {HOW.items.map(s => (
            <article className="hp-card" key={s.name}>
              <Sample id={s.sample} />
              <div className="hp-cb">
                <div className="hp-step">{s.step}</div>
                <h3>{s.name}</h3>
                <p>{s.p}</p>
                <Link href={s.href} className="hp-a">{s.link}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cases() {
  return (
    <section className="hp-dark hp-sec" id="case-studies" aria-labelledby="hp-cases">
      <div className="hp-wrap">
        <Head eyebrow={CASES.eyebrow} h2={CASES.h2} id="hp-cases" />
        <div className="hp-grid hp-g4">
          {CASES.items.map(c => (
            <Link href={`/case-studies/${c.slug}/`} className="hp-card" key={c.slug}>
              <Sample id={c.sample} />
              <div className="hp-cb">
                <div className="hp-cmeta">{c.meta}</div>
                <h3>{c.h}</h3>
                <div className="hp-result">{c.result}</div>
              </div>
            </Link>
          ))}
        </div>
        <div className="hp-more"><Link href="/case-studies/" className="hp-a">{CASES.all}</Link></div>
      </div>
    </section>
  )
}

function Band() {
  const B = CASES.banner
  return (
    <section className="hp-band" aria-label="Book your free AI audit">
      <div className="hp-wrap">
        <div><h2>{B.h}</h2><p>{B.p}</p></div>
        <div className="hp-btns">
          <a href={AUDIT_HREF} className="hp-btn audit-btn">{B.primary}</a>
          <Link href="/case-studies/" className="hp-btn hp-btn-line">{B.secondary}</Link>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="hp-cream hp-sec" aria-labelledby="hp-rev">
      <div className="hp-wrap">
        <Head h2={REVIEWS.h2} id="hp-rev" />
        <div className="hp-grid hp-g3">
          {REVIEWS.items.map(r => (
            <figure className="hp-rev" key={r.who}>
              <blockquote>“{r.q}”</blockquote>
              <figcaption><b>{r.who}</b>, {r.role}</figcaption>
            </figure>
          ))}
        </div>
        <div className="hp-more"><Link href="/testimonials/" className="hp-a">{REVIEWS.all}</Link></div>
      </div>
    </section>
  )
}

function Team({ team }) {
  return (
    <section className="hp-white hp-sec" id="team" aria-labelledby="hp-team">
      <div className="hp-wrap">
        <Head eyebrow={TEAM.eyebrow} h2={TEAM.h2} p={TEAM.p} id="hp-team" />
        <div className="hp-grid hp-g3">
          {TEAM.members.map(m => {
            const row = team.find(t => (t.name || '').split(' ')[0].toLowerCase() === m.key)
            const photo = m.photo || row?.avatar_url
            const linkedin = row?.linkedin_url
            return (
              <article className="hp-member" key={m.key}>
                <div className="hp-photo">{photo ? <img src={photo} alt={m.name} width="200" height="200" loading="lazy" decoding="async" /> : <span>{initials(m.name)}</span>}</div>
                <div>
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
                  {linkedin && <a href={linkedin} className="hp-a" {...ext}>LinkedIn profile</a>}
                </div>
              </article>
            )
          })}
        </div>
        <div className="hp-more"><Link href="/about-us/" className="hp-a">{TEAM.link}</Link></div>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section className="hp-cream hp-sec" aria-labelledby="hp-loc">
      <div className="hp-wrap hp-loc">
        <div>
          <span className="hp-eyebrow">{LOCATION.eyebrow}</span>
          <h2 className="hp-h2" id="hp-loc">{LOCATION.h2}</h2>
          <p className="hp-lead">{LOCATION.p1}</p>
          <p className="hp-lead">{LOCATION.p2} <Link href="/contact/" className="hp-a">{LOCATION.talk}</Link>.</p>
        </div>
        <div className="hp-addr">
          <h3>{LOCATION.org}</h3>
          <address>{ADDRESS_LINES.map(l => <span key={l}>{l}<br /></span>)}</address>
          <div className="row"><a href={PHONE_TEL}>{PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
          <div className="hp-map"><iframe src={MAP_SRC} title="StratAI office on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><MapPin /></div>
          <a className="hp-a hp-maplink" href={MAP_LINK} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </div>
      </div>
    </section>
  )
}

function Hub({ covers }) {
  return (
    <section className="hp-white hp-sec" id="knowledge-hub" aria-labelledby="hp-hub">
      <div className="hp-wrap">
        <Head eyebrow={HUB.eyebrow} h2={HUB.h2} id="hp-hub" />
        <div className="hp-grid hp-g3">
          {HUB.items.map(p => (
            <Link href={`/blog/${p.slug}/`} className="hp-card hp-kh" key={p.slug}>
              <img src={covers[p.slug] || `/blog-covers/${p.slug}.webp`} alt="" width="1280" height="720" loading="lazy" decoding="async" />
              <div className="hp-cb"><small>{p.tag}</small><h3>{p.t}</h3></div>
            </Link>
          ))}
        </div>
        <div className="hp-more">
          <Link href="/knowledge-hub/" className="hp-a">{HUB.hub}</Link>
          <Link href="/blog/" className="hp-a">{HUB.blog}</Link>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const ld = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.more ? `${f.a} ${f.more[0]}.` : f.a } })),
  }
  return (
    <section className="hp-cream hp-sec" aria-labelledby="hp-faq">
      <div className="hp-wrap">
        <div className="hp-faq">
          <div className="hp-faq-head"><Head eyebrow={FAQ.eyebrow} h2={FAQ.h2} id="hp-faq" /></div>
          <div>
            {FAQ.items.map(f => (
              <div className="hp-faq-i" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}{f.more && <> <Link href={f.more[1]}>{f.more[0]}</Link>.</>}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  )
}

function Audit() {
  return (
    <section className="hp-dark hp-sec" id="audit" aria-labelledby="hp-audit">
      <div className="hp-wrap hp-audit">
        <div>
          <span className="hp-eyebrow">{AUDIT.eyebrow}</span>
          <h2 className="hp-h2" id="hp-audit">{AUDIT.h2}</h2>
          <p className="hp-lead">{AUDIT.p}</p>
          <h3>{AUDIT.getH}</h3>
          <ul>{AUDIT.get.map(g => <li key={g}>{g}</li>)}</ul>
          <div className="hp-rather">
            <p>{AUDIT.talkH}</p>
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={WHATSAPP} {...ext}>WhatsApp us</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
        <AuditForm />
      </div>
    </section>
  )
}

export default function HomePage({ team = [], covers = {} }) {
  return (
    <div className="hp">
      <style dangerouslySetInnerHTML={{ __html: HOME_CSS }} />
      <Hero />
      <Stats />
      <Clients />
      <Glance />
      <Different />
      <Solutions />
      <Industries />
      <Services />
      <How />
      <Cases />
      <Band />
      <Reviews />
      <Team team={team} />
      <Location />
      <Hub covers={covers} />
      <Faq />
      <Audit />
    </div>
  )
}
