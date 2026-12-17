import { canonicalUrl } from '@/lib/seo'
import { ogImages } from '@/lib/og'
import { rewriteInternalLinks } from '@/lib/urlRules'
import { polishHtml, polishText } from '@/lib/textFixes'
import { fitMeta } from '@/lib/seoFit'
import { harmonizeStyles } from '@/components/blog/prepareHtml'
import { caseStudySchema, blogPostSchema, breadcrumbSchema, faqSchema, serializeSchema } from '@/lib/schema'
import { supabase as sb, getTestimonials } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import AuthorBlock from '@/components/ui/AuthorBlock'
import DiagnosticForm from '../DiagnosticForm'
import { CS_CSS, mono, display, orangeLink, CaseCard, firstSentence, caseCover } from '../shared'
import { attachCovers } from '../covers'
import { withClient, CLIENTS } from '../clients'
import ClientVideo, { CLIENT_VIDEO_CSS } from '../ClientVideo'
import { WHATSAPP_HREF, POST_CASES } from '../content'
import { CASE_STRUCTURE, buildFallback } from '../structure'
import { CASE_FAQS, withoutFaqSection } from '../faqs'
import { SECTIONS_CSS, CaseParts, Scoreboard, ChapterBar, KeyTakeaways, visibleParts } from '../Sections'

export async function generateStaticParams() {
  const { data } = await sb.from('case_studies').select('slug').eq('status','published')
  return (data || []).map(r => ({ slug: r.slug }))
}

const CASE_STUDIES_SEO = {
  'jewellery-manufacturer-ai-catalogue-order-management': {
    title: 'AI Implementation for Jewellery Manufacturer — Catalogue & Order Management Case Study | StratAI™',
    description: 'How StratAI implemented AI for a jewellery manufacturer to automate catalogue management and order processing — measurable results in a high-SKU manufacturing environment.',
  },
  'manufacturing-ai-p-and-l-impact': {
    title: 'Manufacturing AI Case Study — Measurable P&L Impact for Mid-Market Manufacturer | StratAI™',
    description: 'StratAI case study: how a mid-market manufacturer achieved measurable P&L impact through AI implementation across quality, throughput, and procurement operations.',
  },
  // NOTE: the four client case studies (Symphony, jewellery, Tirupur, B-ARM) are NOT listed here any more. Their meta title and description
  // were written into the CMS on 2026-12-15 (case_studies / posts `meta_title`, `meta_description`), so the CMS is the single source.
  // An entry in this table beats the CMS, so do not add one for a page that is edited in the CMS.
}

async function getCaseStudyFull(slug) {
  const { data } = await sb
    .from('case_studies')
    .select('*, authors(name, slug, role, credentials, bio, linkedin_url, avatar_url)')
    .eq('slug', slug)
    .single()
  // Flatten author fields onto the object
  if (data?.authors) {
    const a = data.authors
    data.author_name         = a.name
    data.author_slug         = a.slug
    data.author_role         = a.role
    data.author_credentials  = a.credentials
    data.author_bio          = a.bio
    data.author_linkedin_url = a.linkedin_url
    data.author_avatar_url   = a.avatar_url
  }
  return data ? (await attachCovers([data]))[0] : data
}

// Long-form case studies stored as blog posts (see POST_CASES in ../content.js).
async function getPostAsCaseStudy(slug) {
  const extra = POST_CASES[slug]
  if (!extra) return null
  const { data } = await sb.from('v_published_posts').select('*').eq('slug', slug).maybeSingle()
  if (!data) return null
  return withClient({ ...data, ...extra, __fromPost: true, summary: data.summary || data.excerpt })
}

async function getAnyCaseStudy(slug) {
  return (await getCaseStudyFull(slug)) || (await getPostAsCaseStudy(slug))
}

async function getAllCaseStudies() {
  const { data } = await sb
    .from('case_studies')
    .select('id,title,slug,client,industry,challenge,kpis,tags,sort_order')
    .eq('status', 'published')
    .order('sort_order', { ascending: true })
  return attachCovers(data || [])
}

export async function generateMetadata({ params }) {
  const cs = await getAnyCaseStudy(params.slug)
  if (!cs) return { title: 'Case Study not found — StratAI' }
  // Post-backed case studies keep their blog URL as canonical so the two pages are not duplicates. Always with the closing slash.
  const url  = canonicalUrl(cs.canonical_url || `/case-studies/${cs.slug}/`)
  const seoOverride = CASE_STUDIES_SEO[params.slug]
  return fitMeta({
    title:       seoOverride?.title       || cs.meta_title    || cs.title,
    description: seoOverride?.description || cs.meta_description || cs.challenge?.slice(0, 160) || '',
    robots:      cs.robots        || 'index,follow',
    alternates:  { canonical: url },
    openGraph: {
      title:       cs.og_title       || cs.meta_title    || cs.title,
      description: cs.og_description || cs.meta_description || cs.challenge?.slice(0,160) || '',
      url,
      siteName: 'StratAI',
      type: 'article',
      images: ogImages(cs.og_image_url),
    },
    twitter: {
      card:        'summary_large_image',
      title:       cs.og_title       || cs.meta_title    || cs.title,
      description: cs.og_description || cs.meta_description || '',
      images: [cs.og_image_url || '/og'],
    },
  }, `/case-studies/${params.slug}/`)
}

// Page-specific layout (shared card/form styles come from ../shared).
const CSD_CSS = `
.csd-hero-cover{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:var(--r-card);border:1px solid var(--border2);box-shadow:0 18px 44px rgba(0,0,0,.14)}
.csd-narrow{max-width:860px;margin:0 auto}
.csd-narrow .csd-story{margin:0}
.csd-prose{max-width:760px}
.csd-prose h2{margin-top:2.4rem}
.csd-faq{margin:0 0 40px;scroll-margin-top:140px}
.csd-faq h2{font-family:var(--font-display);font-size:var(--fs-h2-article);font-weight:600;line-height:1.2;color:var(--text);margin:0 0 20px}
.csd-faq-list{display:flex;flex-direction:column;gap:12px}
.csd-faq-item{border:1px solid var(--border);border-radius:var(--r-card);background:var(--bg);padding:18px 22px}
.csd-faq-item summary h3{font-family:inherit;font-size:var(--fs-body);font-weight:600;line-height:1.4;letter-spacing:normal;color:var(--text);margin:0}
.csd-faq-item p{font-size:var(--fs-card);line-height:1.7;color:var(--text2);margin:12px 0 0}
`

export default async function CaseStudyPage({ params }) {
  const [cs, allCS, videoTestimonials] = await Promise.all([
    getAnyCaseStudy(params.slug),
    getAllCaseStudies(),
    // the published video testimonials of the CMS; this page keeps the one that belongs to its client (see ../clients.js and ../ClientVideo.jsx)
    getTestimonials({ type: 'video', limit: 50 }).then(r => r.testimonials).catch(() => []),
  ])
  if (!cs) notFound()
  const videoMatch = CLIENTS[cs.slug]?.testimonial
  const clientVideo = videoMatch ? videoTestimonials.find(t => t.video_url && videoMatch.test(t.company || '')) : null

  const kpis   = Array.isArray(cs.kpis) ? cs.kpis : []
  // The six-part structure (client industry, problem, solution, process, results, impact), see ../structure.js.
  const structure = CASE_STRUCTURE[cs.slug] || buildFallback(cs, kpis)
  const parts     = visibleParts(structure)
  // A structure entry may replace CMS fields that do not match the project's own text (see `override` in structure.js).
  const ov = structure.override || {}
  const view = { ...cs, summary: ov.intro ?? cs.summary, tags: ov.tags ?? cs.tags, key_takeaways: ov.takeaways ?? cs.key_takeaways, faqs: CASE_FAQS[cs.slug] ?? ov.faqs ?? cs.faqs, kpis: structure.hideKpis ? [] : cs.kpis, ...(structure.override ? { short_answer: null } : {}) }
  const tags   = Array.isArray(view.tags) ? view.tags : []
  const related = allCS.filter(c => c.slug !== cs.slug).slice(0, 3)
  const faqs          = Array.isArray(view.faqs) ? view.faqs : []
  const keyTakeaways  = Array.isArray(view.key_takeaways) ? view.key_takeaways : []
  const intro = view.summary || firstSentence(cs.challenge, 240)
  // Scoreboard under the hero: the CMS KPIs, each tagged as a result, a baseline, an outlook, etc. so a baseline is never read as a result.
  // A case whose CMS KPIs do not belong to it (hideKpis) shows its own counts from structure.js instead.
  const kindOf = k => structure.kpiKinds?.[String(k.label || '').toUpperCase()]
  const scoreboard = structure.hideKpis
    ? (structure.strip || []).map(s => ({ value: s.value, label: s.label, kind: 'scope' }))
    : kpis.map(k => ({ value: k.value, label: k.label, description: k.description, kind: kindOf(k) }))

  const schemas = [
    cs.__fromPost ? blogPostSchema(view) : caseStudySchema(view),
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Case Studies', url: '/case-studies/' },
      { name: cs.title, url: `/case-studies/${cs.slug}/` },
    ]),
    ...(faqs.length > 0 ? [faqSchema(faqs)] : []),
  ].filter(Boolean)

  const crumb = { fontSize: '13px', color: 'var(--text2)', textDecoration: 'none' }

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(s) }} />
      ))}
      <style dangerouslySetInnerHTML={{ __html: CS_CSS + CSD_CSS + SECTIONS_CSS + (clientVideo ? CLIENT_VIDEO_CSS : '') }} />
      <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section style={{ background: 'var(--bg-dark)', color: '#fff', '--text': '#fff', '--text2': 'rgba(255,255,255,.8)', '--text3': '#9A9B9D', '--orange-ink': 'var(--orange)', '--border': 'rgba(255,255,255,.2)', '--border2': 'rgba(255,255,255,.28)', '--bg': 'rgba(255,255,255,.07)', padding: '28px 0 124px' }}>
          <div className="cs-wrap">
            <nav aria-label="Breadcrumb" style={{ ...crumb, display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '52px' }}>
              <Link href="/" style={crumb}>Home</Link> › <Link href="/case-studies/" style={crumb}>Case Studies</Link> › <span>{cs.client || cs.industry || 'Project'}</span>
            </nav>
            <div className="cs-hero-grid">
              <div>
                <div style={{ ...mono, fontSize: '12px', fontWeight: 600, color: 'var(--orange-ink)', marginBottom: '18px' }}>
                  Case study{cs.industry ? ` · ${cs.industry}` : ''}
                </div>
                <h1 style={{ ...display, fontSize: cs.title.length > 80 ? 'clamp(24px,2.8vw,32px)' : 'var(--fs-h1-article)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15, margin: '0 0 22px' }}>{polishText(cs.title)}</h1>
                {intro && <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'var(--text2)', maxWidth: '600px', margin: '0 0 22px' }}>{intro}</p>}
                {structure.basis && <div className={`csd-basis ${structure.basis}`}>{structure.basisNote}</div>}
                {cs.client && <div style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '18px' }}>Client: {cs.client}{cs.clientAbout ? ` · ${cs.clientAbout}` : ''}</div>}
                {tags.length > 0 && (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {tags.map(t => <span key={t} style={{ padding: '5px 12px', borderRadius: 'var(--r-pill)', border: '1px solid var(--border2)', background: 'var(--bg)', fontSize: '12px', color: 'var(--text2)' }}>{t}</span>)}
                  </div>
                )}
              </div>
              <img className="csd-hero-cover" src={caseCover(cs)} alt={`${cs.title} cover`} decoding="async" width="1280" height="720" />
            </div>
          </div>
        </section>

        {/* ── RESULTS FIRST: scoreboard across the hero edge, then the sticky chapter bar ── */}
        <Scoreboard items={scoreboard} />

        {/* ── KEY TAKEAWAYS: above 01 Client industry (owner request 2026-12-15), same side-heading layout as the six parts ── */}
        <KeyTakeaways items={keyTakeaways} />

        <ChapterBar parts={parts} />

        {/* ── THE SIX PARTS: one full-width band each (content in ../structure.js) ── */}
        <CaseParts structure={structure} parts={parts} />

        {/* ── THE CLIENT'S VIDEO TESTIMONIAL (owner request 2026-12-17): a cream band after 06 Business impact, before the questions.
            Shown only when the CMS has a published video testimonial for this client. ── */}
        {clientVideo && <ClientVideo testimonial={clientVideo} client={cs.client} />}

        {/* ── QUESTIONS AND THE FULL WRITE-UP (the key takeaways now sit above the six parts) ── */}
        <section style={{ padding: 'var(--sec-y) 0 40px' }}>
          <div className="cs-wrap csd-narrow">

            {/* The "Project gallery" (the images the CMS attaches to a case study) was removed on 2026-12-15 at the owner's request; only the
                Symphony page had any (a hero card and a checklist card). The images are still in the database, they are just not shown. */}

            {/* FAQ (owner request 2026-12-17): the card look the site already had ("Questions about this project", the first card open and a
                ▶/▼ marker, see .cs-faq in ../shared.jsx), now on every case study including the blog-backed Symphony one. The markup is the
                heading outline the owner asked for: h2 for the section, an h3 for each question (inside the clickable row) and a paragraph for
                each answer. A closed card keeps its answer in the HTML, so search engines read every answer. Text lives in ../faqs.js; a case
                study without an entry there shows the `faqs` of its CMS row. The same list feeds the FAQPage data above. */}
            {faqs.length > 0 && (
              <section id="faq" className="csd-faq" aria-labelledby="faq-h">
                <h2 id="faq-h">Questions about this project</h2>
                <div className="csd-faq-list">
                  {faqs.map((f, i) => (
                    <details key={i} className="cs-faq csd-faq-item" open={i === 0}>
                      <summary><h3>{f.question}</h3></summary>
                      <p>{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {cs.content?.html && (
                <details className="csd-story">
                  <summary>Full write-up</summary>
                  <div className="csd-story-body">
                    <div className="prose csd-prose" dangerouslySetInnerHTML={{ __html: polishHtml(harmonizeStyles(rewriteInternalLinks(faqs.length > 0 ? withoutFaqSection(cs.content.html) : cs.content.html))) }} />
                  </div>
                </details>
              )}
            </div>

            <Link href="/case-studies/" style={{ ...orangeLink, display: 'block', textAlign: 'center', marginTop: '36px' }}>← All case studies</Link>
          </div>
        </section>

        {/* ── AUTHOR ───────────────────────────────────────────────── */}
        {cs.author_name && (
          <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px 40px' }}>
            <AuthorBlock post={view} />
          </div>
        )}

        {/* ── MORE CASE STUDIES ────────────────────────────────────── */}
        {related.length > 0 && (
          <section style={{ background: 'var(--bg2)', padding: '64px 0' }}>
            <div className="cs-wrap">
              <h2 style={{ ...display, fontSize: 'var(--fs-h2-article)', fontWeight: 600, margin: '0 0 24px', color: 'var(--text)' }}>More AI case studies</h2>
              <div className="cs-grid cg">
                {related.map(r => <CaseCard key={r.id} item={r} />)}
              </div>
            </div>
          </section>
        )}

        {/* ── DIAGNOSTIC FORM ──────────────────────────────────────── */}
        <section id="diagnostic" className="own-cta" style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', background: 'var(--bg-dark)', color: '#fff', padding: '80px 0' }}>
          <div className="cs-wrap cs-cta">
            <div>
              <h2 style={{ ...display, fontSize: 'var(--fs-h2-article)', fontWeight: 600, lineHeight: 1.15, margin: '0 0 18px' }}>Want results like these?</h2>
              <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'rgba(255,255,255,0.72)', margin: '0 0 26px', maxWidth: '460px' }}>Book a free 30-minute plant diagnostic. We will show you which result is within reach for your plant, and what it would take.</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', border: '1px solid rgba(255,255,255,0.28)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 'var(--fs-card)' }}>Chat on WhatsApp</a>
                <Link href="/engagement-model/" style={{ padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', border: '1px solid rgba(255,255,255,0.28)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 'var(--fs-card)' }}>See pricing</Link>
              </div>
            </div>
            <DiagnosticForm source={`case-study-${cs.slug}`} />
          </div>
        </section>
      </div>
    </>
  )
}
