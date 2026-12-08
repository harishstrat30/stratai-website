import { canonicalUrl } from '@/lib/seo'
import { ogImages } from '@/lib/og'
import { serviceSchema, breadcrumbSchema, faqSchema, serializeSchema } from '@/lib/schema'
import { getServices, getContentImages, getCTAButtons, supabase as sb } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ContactForm from '@/components/ui/ContactForm'
import { SERVICES as MENU_SERVICES } from '@/lib/nav'
import { serviceDbSlug, servicePublicSlug } from '@/lib/serviceSlugs'
import { cutAtWord } from '@/lib/text'
import { fitMeta } from '@/lib/seoFit'
import { rewriteInternalLinks, finalInternalHref } from '@/lib/urlRules'
// The six services show the same names as the menu, the home page and the Services page in the "other services" cards (the database rows
// still say "CRM & Sales Intelligence", "AI Transformation Strategy" and so on).
const SHOWN_TITLE = {
  'ai-strategy-consulting': 'AI strategy consulting',
  'zoho-crm-ai': 'Zoho CRM AI',
  'marketing-automation': 'AI marketing automation',
  'ecommerce-ai': 'E-commerce AI',
}
async function getService(slug) {
  const { data } = await sb.from('services').select('*').eq('slug',serviceDbSlug(slug)).eq('status','published').single()
  return data
}
// These four services have their own designed pages in code (src/app/services/<slug>/page.js). A fixed route wins on a dev server, but in a
// production build a prerender of the same address from this [slug] page (built from the database row) can replace it, which is what put the
// OLD service pages on stratai.io on 2026-12-08. So they are left out of the prerender list here, and the fixed pages are the only ones built.
const FIXED_PAGE_SLUGS = new Set(['ai-strategy-consulting', 'zoho-crm-ai', 'marketing-automation', 'ecommerce-ai'])
export async function generateStaticParams() {
  const { data } = await sb.from('services').select('slug').eq('status','published')
  return (data || []).map(r => servicePublicSlug(r.slug)).filter(s => !FIXED_PAGE_SLUGS.has(s)).map(slug => ({ slug }))
}

const SERVICES_SEO = {
  'ai-quality-control-services': {
    title: 'AI Quality Control Services for Manufacturing — Defect Detection & Vision Inspection | StratAI™',
    description: 'StratAI delivers AI quality control services for manufacturing companies — AI defect detection, AI vision inspection, and root cause analysis to reduce rejection rates and recover margins.',
  },
  'ai-predictive-maintenance': {
    title: 'AI Predictive Maintenance for Manufacturing — OEE Improvement & Downtime Reduction | StratAI™',
    description: 'StratAI implements AI predictive maintenance for manufacturing plants — reducing unplanned downtime, improving OEE, and enabling throughput optimization without capex.',
  },
  'ai-supply-chain-services': {
    title: 'AI Supply Chain Services for Manufacturing — Demand Forecasting & Procurement Optimization | StratAI™',
    description: 'StratAI builds AI supply chain services for mid-market manufacturers — AI demand forecasting, AI MRP integration, supplier performance scoring, and procurement cost reduction.',
  },
  'ai-sales-and-marketing-automation': {
    title: 'AI Sales & Marketing Automation for B2B Manufacturers — Revenue Advantage System | StratAI™',
    description: 'StratAI delivers AI-powered B2B sales and marketing automation for manufacturing companies — lead generation, pipeline intelligence, CRM automation, and revenue growth for mid-market manufacturers.',
  },
  'ai-delivery-and-planning-optimization': {
    title: 'AI Delivery & Production Planning Optimization for Manufacturers | StratAI™',
    description: 'StratAI implements AI delivery optimization for manufacturing companies — AI demand sensing, production scheduling, and on-time delivery systems that reduce customer escalations.',
  },
}

export async function generateMetadata({ params }) {
  const svc = await getService(params.slug)
  if (!svc) return { title: 'Service not found — StratAI' }
  // Renamed pages use their new URL as canonical, whatever the row's stored canonical says.
  const url  = canonicalUrl(`/services/${servicePublicSlug(svc.slug)}/`)
  const seoOverride = SERVICES_SEO[params.slug]
  return fitMeta({
    title:       seoOverride?.title       || svc.meta_title    || svc.title,
    description: seoOverride?.description || svc.meta_description || svc.short_description || '',
    robots:      svc.robots        || 'index,follow',
    alternates:  { canonical: url },
    openGraph: {
      title:       svc.og_title       || svc.meta_title    || svc.title,
      description: svc.og_description || svc.meta_description || svc.short_description || '',
      url, siteName: 'StratAI', type: 'website',
      images: ogImages(svc.og_image_url),
    },
    twitter: {
      card:        'summary_large_image',
      title:       svc.og_title       || svc.meta_title    || svc.title,
      description: svc.og_description || svc.meta_description || '',
      images: [svc.og_image_url || '/og'],
    },
  }, `/services/${servicePublicSlug(svc.slug)}/`)
}
export default async function ServicePage({ params }) {
  const [svc, allSvcs, ctas] = await Promise.all([
    getService(params.slug),
    getServices().catch(() => []),
    getCTAButtons().catch(() => ({})),
  ])
  const startCta = ctas.services_start || { text: 'START THIS ENGAGEMENT →', href: '/contact/' }
  if(!svc) notFound()
  const images = svc.id ? await getContentImages('service',svc.id).catch(()=>[]) : []
  // Related: the other services in the menu (the same six pages the header links to)
  const menuSlugs = new Set(MENU_SERVICES.map(m => m.slug))
  const related = allSvcs.filter(s => s.slug !== svc.slug && menuSlugs.has(servicePublicSlug(s.slug))).slice(0,3)
  const pubSlug = servicePublicSlug(svc.slug)
  const faqs = Array.isArray(svc.faqs) ? svc.faqs : []
    const schemas = [
    serviceSchema({ ...svc, slug: pubSlug }),
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services/' },
      { name: svc.title, url: `/services/${pubSlug}/` },
    ]),
    ...(faqs.length > 0 ? [faqSchema(faqs)] : []),
  ].filter(Boolean)

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(s) }} />
      ))}
    <div style={{background:'var(--bg)',minHeight:'100vh'}}>
      {/* Hero */}
      <div style={{padding:'var(--sec-y) 0 var(--sec-y-sm)',background:'var(--bg-dark)','--text':'#fff','--text2':'rgba(255,255,255,.8)','--text3':'#9A9B9D','--orange-ink':'var(--orange)','--border':'rgba(255,255,255,.2)'}}>
        <div style={{maxWidth:'1280px',margin:'0 auto',padding:'0 24px'}}>
          <Link href="/services/" style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--orange-ink)',textDecoration:'none',letterSpacing:'0.08em',display:'inline-flex',alignItems:'center',gap:'6px',marginBottom:'28px'}}>← ALL SERVICES</Link>
          <h1 style={{fontFamily:'var(--font-display)',fontSize:'var(--fs-h1)',fontWeight:600,letterSpacing:'-0.04em',lineHeight:1.1,color:'var(--text)',marginBottom:'18px'}}>{svc.title}</h1>
          {svc.short_description && <p style={{fontSize:'18px',color:'var(--text2)',maxWidth:'560px',lineHeight:'1.65',marginBottom:'28px'}}>{svc.short_description}</p>}
          <Link href={finalInternalHref(startCta.href)} style={{display:'inline-flex',padding: '13px 24px', lineHeight: 1.2,borderRadius: 'var(--r-btn)',border:'1px solid var(--orange)',background:'var(--orange)',fontSize: 'var(--fs-card)',fontWeight: 600,color:'var(--on-orange)',textDecoration:'none'}}>{startCta.text}</Link>
        </div>
      </div>
      {/* Main image */}
      {images[0] && (
        <div style={{maxWidth:'1280px',margin:'0 auto',padding:'0 24px'}}>
          <img src={images[0].public_url} alt={images[0].alt_text||svc.title} style={{width:'100%',aspectRatio:'21/8',objectFit:'cover',display:'block',border:'1px solid var(--border)',borderTop:'none'}} />
        </div>
      )}
      {/* Content */}
      {svc.content?.html && <div style={{maxWidth:'780px',margin:'0 auto',padding:'64px 24px 0'}}><div className="prose" dangerouslySetInnerHTML={{__html:rewriteInternalLinks(svc.content.html)}} /></div>}
      {/* Additional images */}
      {images.length>1 && (
        <div style={{maxWidth:'1280px',margin:'0 auto',padding:'48px 24px 0'}}>
          <div style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text3)',letterSpacing:'0.1em',marginBottom:'18px'}}>GALLERY</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:'10px'}}>
            {images.slice(1).map(img=>(
              <div key={img.id} style={{border:'1px solid var(--border)',borderRadius:'var(--r)',overflow:'hidden'}}>
                <img src={img.public_url} alt={img.alt_text||''} style={{width:'100%',aspectRatio:'4/3',objectFit:'cover',display:'block'}} />
                {img.caption && <div style={{padding:'8px 12px',fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text3)',background:'var(--bg2)'}}>{img.caption}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
      {/* FAQ Section */}
      {faqs.length > 0 && (
        <div style={{maxWidth:'780px',margin:'0 auto',padding:'64px 24px 0'}}>
          <div style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--orange-ink)',letterSpacing:'0.12em',fontWeight:700,marginBottom:'20px'}}>FREQUENTLY ASKED QUESTIONS</div>
          <div style={{display:'flex',flexDirection:'column',gap:'1px',background:'var(--border)'}}>
            {faqs.map((faq, i) => (
              <details key={i} style={{background:'var(--bg)'}}>
                <summary style={{padding:'16px 20px',cursor:'pointer',listStyle:'none',fontFamily:'var(--font-display)',fontSize:'16px',fontWeight:600,letterSpacing:'-0.02em',color:'var(--text)',display:'flex',alignItems:'center',justifyContent:'space-between',userSelect:'none'}}>
                  <span>{faq.question}</span>
                  <span style={{fontFamily:'var(--font-mono)',fontSize:'18px',color:'var(--orange-ink)',flexShrink:0,marginLeft:'12px'}}>+</span>
                </summary>
                <div style={{padding:'14px 20px 16px',fontSize:'15px',color:'var(--text2)',lineHeight:'1.75',borderTop:'1px solid var(--border)'}}>
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      )}
      {/* Related */}
      {related.length>0 && (
        <div style={{maxWidth:'1280px',margin:'0 auto',padding:'64px 24px 0'}}>
          <div style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--text3)',letterSpacing:'0.1em',marginBottom:'18px'}}>OTHER SERVICES</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:'1px',background:'var(--border)'}}>
            {related.map(r=>(
              <Link key={r.id} href={`/services/${servicePublicSlug(r.slug)}/`} style={{display:'flex',gap:'12px',padding:'22px',background:'var(--bg)',textDecoration:'none',color:'inherit',alignItems:'flex-start'}}>
                <div>
                  <div style={{fontFamily:'var(--font-display)',fontSize:'14px',fontWeight:600,letterSpacing:'-0.02em',color:'var(--text)',marginBottom:'5px'}}>{SHOWN_TITLE[servicePublicSlug(r.slug)] || r.title}</div>
                  <div style={{fontSize:'13px',color:'var(--text2)',lineHeight:'1.5'}}>{cutAtWord(r.short_description, 70)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
      {/* Contact */}
      <div className="own-cta" style={{maxWidth:'1280px',margin:'0 auto',padding:'64px 24px 80px'}}>
        <div style={{background:'var(--bg2)',border:'1px solid var(--border)',padding:'48px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'56px',alignItems:'start',borderRadius:'var(--r)'}}>
          <div>
            <div style={{fontFamily:'var(--font-mono)',fontSize:'12px',color:'var(--orange-ink)',letterSpacing:'0.1em',marginBottom:'12px'}}>GET STARTED</div>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:'var(--fs-h2)',fontWeight:600,letterSpacing:'-0.04em',lineHeight:1.15,color:'var(--text)',marginBottom:'14px'}}>Ready to engage?</h2>
            <p style={{color:'var(--text2)',fontSize:'15px',lineHeight:'1.7'}}>Tell us about your business and we&#39;ll design the right engagement.</p>
          </div>
          <ContactForm sourcePage={`service-${pubSlug}`} />
        </div>
      </div>
    </div>
    </>
  )
}