import { withSocial } from '@/lib/seo'
import Link from 'next/link'
import { supabase as sb, getTestimonials } from '@/lib/supabase'
import { withPostOverrides, withStandalonePosts } from '@/components/blog/registry'
import HubHero from '@/components/knowledge-hub/HubHero'
import { JsonLd } from '@/components/pages/blocks'
import { breadcrumbSchema } from '@/lib/schema'
import { redirect } from 'next/navigation'
import { cutAtWord } from '@/lib/text'
import { polishText } from '@/lib/textFixes'
import { imgProps } from '@/lib/imageUrl'
import { TYPE_COLORS } from '@/lib/typeColors'
import { RESOURCES, SHOW_TEMPLATES } from '@/lib/nav'


// The title, description and hero line only mention templates while the Templates switch (SHOW_TEMPLATES in nav.js) is on.
export const metadata = withSocial({
  title: { absolute: `AI for Manufacturing Knowledge Hub — Guides & ${SHOW_TEMPLATES ? 'Templates' : 'Insights'} | StratAI™` },
  description: `StratAI's Knowledge Hub — practical guides and ${SHOW_TEMPLATES ? 'templates' : 'insights'} on AI for manufacturing companies. From AI lean manufacturing to generative AI — built for Indian mid-market manufacturers.`,
  keywords: [
    'ai for manufacturing blog', 'ai lean manufacturing', 'ai cost savings manufacturing',
    'generative ai for manufacturers', 'ai digital twin manufacturing', 'ai roi for manufacturers',
    'ai adoption for manufacturers', 'ai production planning', 'manufacturing ai knowledge hub',
  ],
}, '/knowledge-hub/')

// Active content = Blog, plus Templates while the Templates switch is on (Case Studies were taken off this page on 2 Dec 2026; they live at /case-studies/).
// All others show "Upcoming". Templates are hidden since 2026-12-17: see SHOW_TEMPLATES in nav.js (the data stays in the database).
const ACTIVE_TYPES = ['blog', ...(SHOW_TEMPLATES ? ['template'] : [])]

const HUB_TYPES = [
  { key: 'blog',        label: 'Blog',         desc: 'Insights and practical guides on AI transformation',   active: true  },
  { key: 'template',    label: 'Templates',     desc: 'Ready-to-use frameworks for AI projects',              active: SHOW_TEMPLATES },
  { key: 'ebook',       label: 'E-Books',       desc: 'Deep-dive downloadable guides',                        active: false },
  { key: 'whitepaper',  label: 'Whitepapers',   desc: 'Technical and strategic papers',                       active: false },
  { key: 'webinar',     label: 'Webinars',      desc: 'Live sessions and recorded Q&As',                      active: false },
  { key: 'video',       label: 'Videos',        desc: 'Demos, walkthroughs, and recorded sessions',           active: false },
  { key: 'podcast',     label: 'Podcast',       desc: 'Conversations on AI strategy',                         active: false },
]

// Handbook and Testimonials sit under Knowledge Hub in the menu (2026-12-17), so they are also in the filter bar and the
// "Browse by type" grid. They are pages of their own, not filters: each links away (the Handbook, on its own site, in a new tab).
// Name, address and description come from the menu in nav.js, so the two never disagree.
const MORE_LINKS = RESOURCES.learn
  .filter(r => r.external || r.href === '/testimonials/')
  .map(r => ({ key: r.external ? 'handbook' : 'testimonial', label: r.name, desc: r.desc, href: r.href, external: !!r.external }))

// Four cards: 4 across, 2 by 2, then 1. Three cards (Templates hidden): 3 across, then 1. Either way no grey empty cell.
const BROWSE_CSS = `
.kh-browse{grid-template-columns:minmax(0,1fr)}
@media (min-width:560px){.kh-browse{grid-template-columns:repeat(2,minmax(0,1fr))}.kh-browse.kh-n3{grid-template-columns:minmax(0,1fr)}}
@media (min-width:700px){.kh-browse.kh-n3{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (min-width:980px){.kh-browse{grid-template-columns:repeat(4,minmax(0,1fr))}.kh-browse.kh-n3{grid-template-columns:repeat(3,minmax(0,1fr))}}
`

// Brand orange is too light for small text on white: blog text uses the darker ink orange; colour fills keep the brand orange.
const typeInk = key => (key === 'blog' ? 'var(--orange-ink)' : TYPE_COLORS[key])
// Text on a filled type chip: black on the brand orange, white on the other colours.
const typeOn = key => (key === 'blog' ? 'var(--on-orange)' : '#fff')

async function getBlogPosts() {
  const { data } = await sb
    .from('v_published_posts')
    .select('id,title,slug,excerpt,published_at,read_time_minutes,category_name,category_slug,featured_image_public_url')
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(100)
  return withPostOverrides(withStandalonePosts(data ?? [])).map(p => ({
    ...p, type: 'blog',
    cover_image: p.featured_image_public_url || `/blog-covers/${p.slug}.webp`,
    duration: p.read_time_minutes ? `${p.read_time_minutes} min read` : null,
  }))
}

// Counts for the hero card: how many testimonials, of which kind, and the companies (published ones, in the order of the Testimonials page).
// If the lookup fails the hero simply leaves that row out.
async function getTestimonialCounts() {
  try {
    const { testimonials, total } = await getTestimonials({ limit: 50 })
    const of = type => testimonials.filter(t => t.type === type).length
    const companies = [...new Set(testimonials.map(t => t.company).filter(Boolean))]
    return { total, video: of('video'), text: of('text'), audio: of('audio'), companies }
  } catch {
    return null
  }
}

async function getTemplates() {
  const { data } = await sb
    .from('resources')
    .select('id,title,slug,excerpt,published_at,read_time_minutes,resource_type,is_gated')
    .eq('resource_type', 'template')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(20)
  return (data ?? []).map(r => ({
    ...r,
    type: r.resource_type,
    duration: r.read_time_minutes ? `${r.read_time_minutes} min read` : null,
  }))
}

// Where each content type lives. Blog has its own page, so its chip links straight to it.
function typeHref(key) {
  if (key === 'blog') return '/blog/'
  return `/knowledge-hub/?type=${key}`
}

// `blogPage` is set by /blog/, which shows this page's blog view under its own address and heading.
export default async function KnowledgeHubPage({ searchParams, blogPage = false }) {
  const activeType     = searchParams?.type || null
  if (activeType === 'case-study') redirect('/case-studies/')   // old address of the Case Studies tab
  if (activeType === 'template' && !SHOW_TEMPLATES) redirect('/knowledge-hub/')   // old Templates address while Templates are hidden
  const activeCategory = searchParams?.category || null

  // The blog posts are read on every view: the list below uses them on the Blog view and the All view, the hero card on all of them.
  const [posts, testimonials] = await Promise.all([getBlogPosts(), getTestimonialCounts()])
  let content = []
  if (!activeType || activeType === 'blog')         content = [...content, ...posts]
  if (SHOW_TEMPLATES && (!activeType || activeType === 'template')) content = [...content, ...await getTemplates()]

  const activeHubTypes  = HUB_TYPES.filter(t => t.active)
  const upcomingTypes   = HUB_TYPES.filter(t => !t.active)
  const currentType     = HUB_TYPES.find(t => t.key === activeType)
  const isUpcoming      = activeType && !ACTIVE_TYPES.includes(activeType)
  const isBlogView      = activeType === 'blog'

  // Group blog posts by category, ordered by post count (desc), matching the reference layout
  const byCategory = {}
  posts.forEach(item => {
    const key = item.category_slug || 'uncategorized'
    if (!byCategory[key]) byCategory[key] = { slug: key, name: item.category_name || 'Uncategorized', posts: [] }
    byCategory[key].posts.push(item)
  })
  const categories = Object.values(byCategory).sort((a, b) => b.posts.length - a.posts.length)
  const blogCategories = isBlogView ? categories : []

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <JsonLd data={breadcrumbSchema(blogPage
        ? [{ name: 'Home', url: '/' }, { name: 'Knowledge hub', url: '/knowledge-hub/' }, { name: 'Blog', url: '/blog/' }]
        : [{ name: 'Home', url: '/' }, { name: 'Knowledge hub', url: '/knowledge-hub/' }])} />

      {/* Hero: the same layout as the About, Services and Industries pages (see components/knowledge-hub) */}
      <HubHero blogPage={blogPage} posts={posts} categories={categories} testimonials={testimonials} />

      {/* Filter bar — active types only */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)', position: 'sticky', top: '67px', zIndex: 100 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '12px 24px', display: 'flex', gap: '4px', overflowX: 'auto' }}>
          <Link href="/knowledge-hub/" style={{
            padding: '7px 16px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-mono)', fontSize: '12px',
            fontWeight: 600, letterSpacing: '0.07em', textDecoration: 'none', whiteSpace: 'nowrap',
            background: !activeType ? 'var(--text)' : 'transparent',
            color: !activeType ? '#fff' : 'var(--text2)',
            border: !activeType ? '1px solid var(--text)' : '1px solid var(--border)',
          }}>ALL</Link>

          {activeHubTypes.map(t => (
            <Link key={t.key} href={typeHref(t.key)} style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '7px 14px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-mono)', fontSize: '12px',
              fontWeight: 600, letterSpacing: '0.07em', textDecoration: 'none', whiteSpace: 'nowrap',
              background: activeType === t.key ? TYPE_COLORS[t.key] : 'transparent',
              color: activeType === t.key ? typeOn(t.key) : 'var(--text2)',
              border: activeType === t.key ? `1px solid ${TYPE_COLORS[t.key]}` : '1px solid var(--border)',
            }}>
              {t.label.toUpperCase()}
            </Link>
          ))}

          {/* Handbook and Testimonials: pages of their own, so these links leave the hub and never show as "selected" */}
          {MORE_LINKS.map(m => {
            const pill = {
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '7px 14px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-mono)', fontSize: '12px',
              fontWeight: 600, letterSpacing: '0.07em', textDecoration: 'none', whiteSpace: 'nowrap',
              background: 'transparent', color: 'var(--text2)', border: '1px solid var(--border)',
            }
            return m.external ? (
              <a key={m.key} href={m.href} target="_blank" rel="noopener noreferrer" aria-label={`${m.label}, opens in a new tab`} style={pill}>
                {m.label.toUpperCase()}<span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link key={m.key} href={m.href} style={pill}>{m.label.toUpperCase()}</Link>
            )
          })}
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(28px,4vw,48px) clamp(16px,4vw,24px)' }}>

        {/* Browse grid — shown when no filter */}
        {!activeType && (
          <div style={{ marginBottom: '56px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', letterSpacing: '0.1em', marginBottom: '20px' }}>BROWSE BY TYPE</div>
            {/* auto-fit would leave a grey empty cell at the widths in between, so the columns are set by card count (see BROWSE_CSS) */}
            <style>{BROWSE_CSS}</style>
            <div className={`kh-browse kh-n${activeHubTypes.length + MORE_LINKS.length}`} style={{ display: 'grid', gap: '1px', background: 'var(--border)' }}>
              {/* Active types */}
              {activeHubTypes.map(t => (
                <Link key={t.key} href={typeHref(t.key)} style={{
                  display: 'block', padding: '28px 24px', background: 'var(--bg)',
                  textDecoration: 'none', color: 'inherit', position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: TYPE_COLORS[t.key] }} />
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text)', marginBottom: '6px' }}>{t.label}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', lineHeight: '1.5' }}>{t.desc}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: typeInk(t.key), marginTop: '12px', letterSpacing: '0.06em', fontWeight: 600 }}>BROWSE →</div>
                </Link>
              ))}

              {/* Handbook and Testimonials (same look; the Handbook opens its own site in a new tab) */}
              {MORE_LINKS.map(m => {
                const card = { display: 'block', padding: '28px 24px', background: 'var(--bg)', textDecoration: 'none', color: 'inherit', position: 'relative', overflow: 'hidden' }
                const body = (
                  <>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: TYPE_COLORS[m.key] }} />
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text)', marginBottom: '6px' }}>{m.label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', lineHeight: '1.5' }}>{m.desc}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: typeInk(m.key), marginTop: '12px', letterSpacing: '0.06em', fontWeight: 600 }}>BROWSE <span aria-hidden="true">{m.external ? '↗' : '→'}</span></div>
                  </>
                )
                return m.external ? (
                  <a key={m.key} href={m.href} target="_blank" rel="noopener noreferrer" aria-label={`${m.label}: ${m.desc} (opens in a new tab)`} style={card}>{body}</a>
                ) : (
                  <Link key={m.key} href={m.href} style={card}>{body}</Link>
                )
              })}
            </div>
          </div>
        )}

        {/* Upcoming state */}
        {isUpcoming && (
          <div style={{ textAlign: 'center', padding: '80px 24px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--text3)', background: 'var(--bg3)', border: '1px solid var(--border)', padding: '4px 12px', borderRadius: 'var(--r-pill)', display: 'inline-block', marginBottom: '16px' }}>UPCOMING</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2)', fontWeight: 600, letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '12px' }}>{currentType?.label} — Coming Soon</h2>
            <p style={{ fontSize: '15px', color: 'var(--text2)', maxWidth: '420px', margin: '0 auto 28px', lineHeight: 1.7 }}>
              Our team is working on {currentType?.label.toLowerCase()} content. Check back soon — or follow us on LinkedIn for updates.
            </p>
            <Link href="/knowledge-hub/" style={{ display: 'inline-flex', padding: '13px 24px', lineHeight: 1.2, borderRadius: 'var(--r-btn)', background: 'var(--orange)', fontSize: 'var(--fs-card)', fontWeight: 600, color: 'var(--on-orange)', textDecoration: 'none' }}>
              ← Back to All Content
            </Link>
          </div>
        )}

        {/* Blog view — grouped by category */}
        {!isUpcoming && isBlogView && (
          <div>
            {content.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em' }}>
                NO CONTENT YET IN THIS CATEGORY
              </div>
            ) : (
              <>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', letterSpacing: '0.1em', marginBottom: '20px' }}>
                  {currentType?.label?.toUpperCase()} · {content.length} ITEMS
                </div>

                {/* Category chips */}
                <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', marginBottom: '40px' }}>
                  <Link href="/blog/" style={{
                    padding: '7px 16px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-mono)', fontSize: '12px',
                    fontWeight: 600, letterSpacing: '0.07em', textDecoration: 'none', whiteSpace: 'nowrap',
                    background: !activeCategory ? 'var(--orange)' : 'transparent',
                    color: !activeCategory ? 'var(--on-orange)' : 'var(--text2)',
                    border: !activeCategory ? '1px solid var(--orange)' : '1px solid var(--border)',
                  }}>ALL CATEGORIES</Link>
                  {blogCategories.map(cat => (
                    <Link key={cat.slug} href={`/blog/?category=${cat.slug}`} style={{
                      padding: '7px 16px', borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-mono)', fontSize: '12px',
                      fontWeight: 600, letterSpacing: '0.07em', textDecoration: 'none', whiteSpace: 'nowrap',
                      background: activeCategory === cat.slug ? 'var(--orange)' : 'transparent',
                      color: activeCategory === cat.slug ? 'var(--on-orange)' : 'var(--text2)',
                      border: activeCategory === cat.slug ? '1px solid var(--orange)' : '1px solid var(--border)',
                    }}>{cat.name.toUpperCase()} · {cat.posts.length}</Link>
                  ))}
                </div>

                {blogCategories
                  .filter(cat => !activeCategory || activeCategory === cat.slug)
                  .map(cat => (
                    <div key={cat.slug} style={{ marginBottom: '56px' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: '2px solid var(--orange)', paddingBottom: '12px', marginBottom: '24px' }}>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2-article)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text)' }}>{cat.name}</h2>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--orange-ink)', fontWeight: 600 }}>{cat.posts.length} POSTS</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                        {cat.posts.map(item => <HubCard key={`${item.type}-${item.id}`} item={item} />)}
                      </div>
                    </div>
                  ))}
              </>
            )}
          </div>
        )}

        {/* Non-blog content — flat grid */}
        {!isUpcoming && !isBlogView && (
          <div>
            {content.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em' }}>
                NO CONTENT YET IN THIS CATEGORY
              </div>
            ) : (
              <>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', letterSpacing: '0.1em', marginBottom: '20px' }}>
                  {activeType ? `${currentType?.label?.toUpperCase()} · ${content.length} ITEMS` : `ALL CONTENT · ${content.length} ITEMS`}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                  {content.map(item => <HubCard key={`${item.type}-${item.id}`} item={item} heading="h2" />)}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// `heading` is h3 under a category heading (h2) and h2 in the flat grid that has no category headings, so levels never skip.
function HubCard({ item, heading: Heading = 'h3' }) {
  const color   = TYPE_COLORS[item.type] || 'var(--orange)'
  const ink      = typeInk(item.type) || 'var(--orange-ink)'
  const typeInfo = HUB_TYPES.find(t => t.key === item.type)
  const href     = item.type === 'blog' ? `/blog/${item.slug}/` : `/knowledge-hub/${item.slug}/`

  return (
    <Link href={href} style={{ display: 'block', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 'var(--r-card)', textDecoration: 'none', color: 'inherit', position: 'relative', overflow: 'hidden' }}>
      {item.type === 'blog' ? (
        <div style={{ '--orange-ink': 'var(--orange)', '--text3': '#9A9B9D', position: 'relative', aspectRatio: '16/9', background: 'var(--bg-dark)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', padding: '16px', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.62)' }}>
            {(item.category_name || 'STRATAI').toUpperCase()}
          </div>
          {item.cover_image && (
            <img {...imgProps(item.cover_image, '(max-width: 700px) 100vw, 400px')} alt={item.title} loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          )}
        </div>
      ) : item.cover_image ? (
        <img {...imgProps(item.cover_image, '(max-width: 700px) 100vw, 400px')} alt={item.title} loading="lazy" decoding="async" style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }} />
      ) : (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', background: color }} />
      )}
      <div style={{ padding: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', color: ink, background: `${color}15`, padding: '3px 10px', borderRadius: 'var(--r-pill)', border: `1px solid ${color}30` }}>
          {item.type?.toUpperCase().replace('-', ' ')}
        </span>
        {item.client && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--text3)', background: 'var(--bg3)', padding: '3px 8px', borderRadius: 'var(--r-pill)', border: '1px solid var(--border)' }}>
            {item.client.toUpperCase()}
          </span>
        )}
      </div>
      <Heading style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3-sm)', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.3, color: 'var(--text)', marginBottom: '10px' }}>
        {polishText(item.title)}
      </Heading>
      {item.excerpt && (
        <p style={{ fontSize: 'var(--fs-small)', color: 'var(--text2)', lineHeight: '1.6', marginBottom: '16px' }}>
          {cutAtWord(polishText(item.excerpt), 120)}
        </p>
      )}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
        {item.duration && <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', letterSpacing: '0.05em' }}>{item.duration.toUpperCase()}</span>}
        {item.published_at && <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text3)', letterSpacing: '0.05em' }}>{new Date(item.published_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase()}</span>}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: ink, fontWeight: 600, marginLeft: 'auto' }}>→</span>
      </div>
      </div>
    </Link>
  )
}
