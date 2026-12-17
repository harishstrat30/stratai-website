import Link from 'next/link'
import { cutAtWord } from '@/lib/text'
import { polishText } from '@/lib/textFixes'
import { imgProps } from '@/lib/imageUrl'
import { RESOURCES } from '@/lib/nav'
import { HUB_HERO_CSS } from './styles'

// Departments in the AI Handbook index (handbook.stratai.io/aiagents, section 01 "Use cases": The Owner's Desk to Organisation & AI Workforce).
// Counted on 2026-12-17. The Handbook is a separate site, so this number is kept here; change it when a department is added there.
const HANDBOOK_DEPARTMENTS = 13

const HANDBOOK = RESOURCES.learn.find(r => r.external)
const TESTIMONIALS = RESOURCES.learn.find(r => r.href === '/testimonials/')

const dateFmt = iso => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

// The same hero as the About, Services and Industries pages: near-black band, breadcrumb, orange label, headline with one orange phrase,
// then a white card on the right. Every number comes from the live blog and testimonial data (the Handbook count is the constant above).
// `blogPage` is true on /blog/, which shows the hub's blog view under its own address.
export default function HubHero({ blogPage = false, posts = [], categories = [], testimonials = null }) {
  const articles = posts.length
  const latest = posts[0] || null
  const latestHref = latest ? `/blog/${latest.slug}/` : '/blog/'

  // "3 on video, 3 written" and up to three company names, taken from the published testimonials (the first ones by sort order)
  let tLine = null
  if (testimonials && testimonials.total > 0) {
    const kinds = [
      testimonials.video && `${testimonials.video} on video`,
      testimonials.text && `${testimonials.text} written`,
      testimonials.audio && `${testimonials.audio} audio`,
    ].filter(Boolean)
    const names = testimonials.companies.slice(0, 3)
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]
    tLine = `${kinds.join(', ')}${list ? `, including ${list}` : ''}.`
  }

  return (
    <section className="sv-herodark kh-hero" aria-labelledby="kh-h1">
      <style dangerouslySetInnerHTML={{ __html: HUB_HERO_CSS }} />
      <div className="sp-wrap sp-hero">
        <nav className="sp-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> › {blogPage ? <><Link href="/knowledge-hub/">Knowledge hub</Link> › Blog</> : 'Knowledge hub'}
        </nav>
        <div className="sv-hero-grid">
          <div>
            <span className="sp-eyebrow">{blogPage ? 'Blog' : 'Knowledge hub'}</span>
            {blogPage
              ? <h1 className="sp-h1" id="kh-h1">AI for manufacturing: <em>blog and insights.</em></h1>
              : <h1 className="sp-h1" id="kh-h1">AI for manufacturing, <em>explained plainly.</em></h1>}
            <p className="sv-sub">
              {blogPage
                ? 'AI in manufacturing, explained plainly.'
                : 'The AI for manufacturing knowledge hub: guides, the AI Handbook and what clients say.'}
            </p>
            <p className="sp-lead">
              {blogPage ? (
                <>
                  <b>Practical posts for Indian mid-market manufacturers.</b>{' '}
                  {articles ? `${articles} articles` : 'Articles'} on AI strategy, the shop floor, ERP data and sales, with the P&amp;L impact spelled out.
                </>
              ) : (
                <>
                  <b>Everything StratAI has written on AI for manufacturing, in one place.</b>{' '}
                  {articles ? `${articles} articles` : 'Articles'} on strategy, the shop floor and ERP data, an AI Handbook with agent use cases for {HANDBOOK_DEPARTMENTS} departments, and what clients say about working with us.
                </>
              )}
            </p>

            {/* Topic chips on the hub only: /blog/ shows its own category chips right below the hero */}
            {!blogPage && categories.length > 0 && (
              <div className="kh-topics">
                <p className="kh-label">Browse by topic</p>
                <div className="sp-chips">
                  {categories.map(c => (
                    <Link key={c.slug} href={`/blog/?category=${c.slug}`} className="sp-chip">
                      {c.name}<i>{c.posts.length}</i>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="sp-btns">
              {blogPage
                ? <Link href={latestHref} className="sp-btn">Read the latest article</Link>
                : <Link href="/blog/" className="sp-btn">{articles ? `Browse all ${articles} articles` : 'Browse all articles'}</Link>}
              {HANDBOOK && (
                <a href={HANDBOOK.href} target="_blank" rel="noopener noreferrer" className="sp-btn sp-btn-line" aria-label="Open the AI Handbook (opens in a new tab)">
                  Open the AI Handbook<span className="kh-ext" aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>

          <aside className="sv-card kh-card" aria-labelledby="kh-card-h">
            <h2 id="kh-card-h">What’s inside</h2>
            <ul className="kh-rows">
              <li>
                <Link href="/blog/" className="kh-row">
                  <span className="kh-n">{articles}</span>
                  <span>
                    <span className="kh-t">Blog articles</span>
                    <span className="kh-d">{categories.length ? `In ${categories.length} topics, from AI strategy to the shop floor and ERP data.` : 'From AI strategy to the shop floor and ERP data.'}</span>
                  </span>
                  <span className="kh-go" aria-hidden="true">→</span>
                </Link>
              </li>
              {HANDBOOK && (
                <li>
                  <a href={HANDBOOK.href} target="_blank" rel="noopener noreferrer" className="kh-row" aria-label={`AI Handbook, ${HANDBOOK_DEPARTMENTS} departments (opens in a new tab)`}>
                    <span className="kh-n">{HANDBOOK_DEPARTMENTS}</span>
                    <span>
                      <span className="kh-t">AI Handbook departments</span>
                      <span className="kh-d">AI agent use cases, from the owner’s desk to compliance.</span>
                    </span>
                    <span className="kh-go" aria-hidden="true">↗</span>
                  </a>
                </li>
              )}
              {TESTIMONIALS && tLine && (
                <li>
                  <Link href={TESTIMONIALS.href} className="kh-row">
                    <span className="kh-n">{testimonials.total}</span>
                    <span>
                      <span className="kh-t">Client testimonials</span>
                      <span className="kh-d">{tLine}</span>
                    </span>
                    <span className="kh-go" aria-hidden="true">→</span>
                  </Link>
                </li>
              )}
            </ul>

            {latest && (
              <div className="kh-last">
                <h3>Latest article</h3>
                <Link href={latestHref}>
                  {latest.cover_image && (
                    <img {...imgProps(latest.cover_image, '112px')} alt="" width="112" height="63" decoding="async" />
                  )}
                  <span>
                    <span className="kh-lt">{cutAtWord(polishText(latest.title), 90)}</span>
                    <span className="kh-lm">{[latest.duration, latest.published_at && dateFmt(latest.published_at)].filter(Boolean).join(' · ')}</span>
                  </span>
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
