import Link from 'next/link'
import AuditNext from '@/components/solutions/AuditNext'
import { Sample } from '../homepage/Samples'
import AuditForm from '../solutions/AuditForm'
import HeroForm from '../services-hub/HeroForm'
import { MARKETING_CSS } from './styles'
import {
  PHONE_DISPLAY, PHONE_TEL, WHATSAPP, META, HERO, WHAT, JOURNEYS, CHANNELS, PLATFORMS, AI, WHO, SETUP, RESULTS, COMPLIANCE, PROOF, FAQ, AUDIT, GUIDES, OTHERS,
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
        <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> › <Link href="/services/">Services</Link> › Marketing automation</nav>
        <div className="sv-hero-grid">
          <div>
            {/* The page's one H1 is the keyword line, shown under the brand headline with the look of the sub line; the brand headline keeps the look of the big headline (as a paragraph). */}
            <p className="sp-h1">Marketing that runs itself — <em>and still feels personal.</em></p>
            <h1 className="sv-sub" id="sp-h1">{HERO.sub}</h1>
            <p className="sp-lead"><b>StratAI {HERO.intro}</b> {HERO.intro2}</p>
            <p className="mk-plat-h">{HERO.platformsH}</p>
            <div className="mk-tags">{HERO.platforms.map(p => <span key={p} className="mk-tag">{p}</span>)}</div>
            <div className="sp-btns">
              <a href="#journeys" className="sp-btn sp-btn-line">See the journeys we automate</a>
              <a href="#setup" className="sp-btn sp-btn-line">Cost &amp; setup time</a>
            </div>
            <p className="sp-reviewed">Reviewed by <Link href="/about-us/">{HERO.reviewer}</Link>, {HERO.reviewerRole}</p>
          </div>
          <HeroForm eyebrow={HERO.formEyebrow} heading={HERO.formH} source="services-marketing-automation" subject="Marketing automation page" companyLabel="Brand / company" companyPlaceholder="Brand name" button="Book my free AI audit" />
        </div>
      </div>
    </section>
  )
}

function What() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="mk-what">
      <div className="sp-wrap mk-two">
        <div>
          <h2 id="mk-what">{WHAT.h2}</h2>
          <p className="b">{WHAT.lead}</p>
          <p className="p">{WHAT.p}</p>
        </div>
        <div>
          <h2 style={{ fontSize: 'var(--fs-h2-article)' }}>{WHAT.compareH}</h2>
          <div className="mk-cmp mk-cmp-wrap">
            <table>
              <thead><tr>{WHAT.head.map((h, i) => <th key={i} scope="col" className={i === 2 ? 'us' : undefined}>{h}</th>)}</tr></thead>
              <tbody>{WHAT.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

function Journeys() {
  return (
    <section className="sp-cream sp-sec" id="journeys" aria-labelledby="mk-journeys">
      <div className="sp-wrap">
        <Head eyebrow={JOURNEYS.eyebrow} h2={JOURNEYS.h2} p={JOURNEYS.p} id="mk-journeys" />
        <div className="mk-jintro">
          <div className="sp-visual"><Sample id="journey" /></div>
          <p><b>{JOURNEYS.explain[0]}</b>{JOURNEYS.explain[1]}</p>
        </div>
        <div className="mk-jgrid">
          {JOURNEYS.items.map(j => (
            <article className="mk-j" key={j.h}>
              <h3>{j.h}</h3>
              <dl><dt>Trigger</dt><dd>{j.trigger}</dd><dt>Channel</dt><dd>{j.channel}</dd><dt>Goal</dt><dd className="g">{j.goal}</dd></dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// The small phone, inbox and notification mock-ups in the channel cards: plain HTML, made-up example messages, hidden from screen readers.
function Visual({ kind }) {
  if (kind === 'email') return (
    <div className="mk-vis" aria-hidden="true">
      <div className="mk-row on"><b>Your Brand</b>Still thinking? Your cart is saved</div>
      <div className="mk-row"><b>Your Brand</b>How to get the best from your ord…</div>
      <div className="mk-auth"><span>SPF ✓</span><span>DKIM ✓</span><span>DMARC ✓</span></div>
    </div>
  )
  if (kind === 'sms') return (
    <div className="mk-vis" aria-hidden="true">
      <div className="mk-note">AD-YRBRND</div>
      <div className="mk-b">Your COD order #4821 is confirmed. Pay online now &amp; get ₹30 off: yrbr.in/p/4821</div>
      <div className="mk-note blue">DLT template ✓ registered</div>
    </div>
  )
  if (kind === 'push') return (
    <div className="mk-vis" aria-hidden="true">
      <div className="mk-push"><i /><div><b>Back in stock · now</b>The shade you viewed is back. Only 12 left.</div></div>
      <div className="mk-note">Frequency cap: 1 message / day across channels</div>
    </div>
  )
  return (
    <div className="mk-vis" aria-hidden="true">
      <div className="mk-b me">Dealer price for 50 units of model P-200?</div>
      <div className="mk-b or">₹1,840/unit at 50+ units. Shall I raise a quote for your account?</div>
      <div className="mk-note">Hands over to sales if unsure</div>
    </div>
  )
}

function Channels() {
  const w = CHANNELS.whatsapp
  return (
    <section className="sp-paper sp-sec" aria-labelledby="mk-channels">
      <div className="sp-wrap">
        <div className="mk-chhead">
          <div>
            <span className="sp-eyebrow">{CHANNELS.eyebrow}</span>
            <h2 className="sp-h2" id="mk-channels" style={{ margin: 0 }}>{CHANNELS.h2}</h2>
          </div>
          <p className="sp-lead">{CHANNELS.p}</p>
        </div>

        <article className="mk-wa">
          <div>
            <span className="mk-k">{w.kicker}</span>
            <h3>{w.h3}</h3>
            <p className="l">{w.lead[0]}<b>{w.lead[1]}</b>{w.lead[2]}</p>
            <ul>{w.bullets.map(b => <li key={b}>{b}</li>)}</ul>
            <div className="mk-chips">{w.chips.map(c => <span key={c} className="mk-chip">{c}</span>)}</div>
          </div>
          <div className="mk-demo" aria-hidden="true">
            <div className="mk-chat">
              <div className="mk-ch-h"><i />Your Brand <span>✓ Verified</span></div>
              <p className="mk-b">Hi Priya 👋 your cold-pressed oil is probably running low. Reorder in one tap?</p>
              <p className="mk-b btn">Reorder now</p>
              <p className="mk-b me">Yes, same as last time</p>
              <p className="mk-b">Done ✅ Order #4821 ships tomorrow.</p>
            </div>
            <div className="mk-stats">
              <div><small>Read rate</small><b>86%</b></div>
              <div><small>Reorders from journey</small><b>1,034</b></div>
              <div><small>Opt-out rate</small><b className="ok">0.4%</b></div>
            </div>
          </div>
        </article>

        <div className="mk-ch4">
          {CHANNELS.others.map(c => (
            <article className={'mk-chc' + (c.highlight ? ' hi' : '')} key={c.h3}>
              <Visual kind={c.visual} />
              <div className="in">
                <span className="mk-k">{c.kicker}</span>
                <h3>{c.h3}</h3>
                <p>{c.p}</p>
                <div className="mk-chips">{c.chips.map(x => <span key={x} className="mk-chip">{x}</span>)}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="mk-banner">
          <p><b>{CHANNELS.banner.b}</b> {CHANNELS.banner.t}</p>
          <a href="#audit" className="sp-btn">{CHANNELS.banner.cta}</a>
        </div>
      </div>
    </section>
  )
}

function Platforms() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="mk-plat">
      <div className="sp-wrap">
        <Head eyebrow={PLATFORMS.eyebrow} h2={PLATFORMS.h2} p={PLATFORMS.p} id="mk-plat" />
        <div className="sp-table mk-plat">
          <table>
            <thead><tr>{PLATFORMS.head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{PLATFORMS.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mk-platnote"><Pieces list={PLATFORMS.note} /></p>
      </div>
    </section>
  )
}

function AiLayer() {
  return (
    <section className="sp-dark sp-sec" aria-labelledby="mk-ai">
      <div className="sp-wrap">
        <Head eyebrow={AI.eyebrow} h2={AI.h2} p={AI.p} id="mk-ai" />
        <div className="mk-ai">
          <div className="mk-aig">
            {AI.items.map(([h, p]) => <article className="mk-aic" key={h}><h3>{h}</h3><p>{p}</p></article>)}
          </div>
          <div className="sp-visual"><Sample id="rfm" /></div>
        </div>
      </div>
    </section>
  )
}

function Who() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="mk-who">
      <div className="sp-wrap">
        <Head eyebrow={WHO.eyebrow} h2={WHO.h2} p={WHO.p} id="mk-who" />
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
    <section className="sp-cream sp-sec" id="setup" aria-labelledby="mk-setup">
      <div className="sp-wrap">
        <Head eyebrow={SETUP.eyebrow} h2={SETUP.h2} p={SETUP.p} id="mk-setup" />
        <div className="mk-steps">
          {SETUP.steps.map(([t, h, p]) => <article className="mk-step" key={h}><div className="t">{t}</div><h3>{h}</h3><p>{p}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function ResultsCompliance() {
  return (
    <section className="sp-paper sp-sec" aria-labelledby="mk-results">
      <div className="sp-wrap mk-rc">
        <div>
          <span className="sp-eyebrow">{RESULTS.eyebrow}</span>
          <h2 className="sp-h2" id="mk-results" style={{ fontSize: 'var(--fs-h2)' }}>{RESULTS.h2}</h2>
          <p className="sp-lead" style={{ fontSize: '16px' }}>{RESULTS.p}</p>
          <div className="mk-res">{RESULTS.rows.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}</div>
        </div>
        <div>
          <span className="sp-eyebrow">{COMPLIANCE.eyebrow}</span>
          <h2 className="sp-h2" style={{ fontSize: 'var(--fs-h2)' }}>{COMPLIANCE.h2}</h2>
          <ul className="mk-comp">{COMPLIANCE.items.map(([b, t]) => <li key={b}><b>{b}</b>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="mk-proof">
      <div className="sp-wrap">
        <span className="sp-eyebrow">{PROOF.eyebrow}</span>
        <h2 className="sp-h2" id="mk-proof">{PROOF.h2}</h2>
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
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={WHATSAPP} {...ext}>WhatsApp us</a>
          </div>
          <AuditNext />
        </div>
        <AuditForm source="services-marketing-automation" subject="Marketing automation page" label={AUDIT.label} options={AUDIT.options} companyLabel={AUDIT.companyLabel} checksLabel={AUDIT.checksLabel} checks={AUDIT.checks} button="Book my free AI audit" />
      </div>
    </section>
  )
}

function Guides({ covers }) {
  return (
    <section className="sp-cream sp-sec" aria-labelledby="sp-guides">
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
    <section className="sp-paper sp-sec" style={{ paddingTop: '56px', paddingBottom: '64px' }} aria-labelledby="mk-others">
      <div className="sp-wrap">
        <h2 className="sp-h2" id="mk-others" style={{ fontSize: 'var(--fs-h2)' }}>{OTHERS.h2}</h2>
        <div className="mk-others">{OTHERS.links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div>
        <div className="sp-links"><Link href={OTHERS.back[1]} className="sp-a">{OTHERS.back[0]}</Link></div>
      </div>
    </section>
  )
}

export default function MarketingPage({ covers = {} }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: MARKETING_CSS }} />
      <Hero />
      <What />
      <Journeys />
      <Channels />
      <Platforms />
      <AiLayer />
      <Who />
      <Setup />
      <ResultsCompliance />
      <Proof />
      <Faq />
      <Audit />
      <Guides covers={covers} />
      <Others />
    </div>
  )
}
