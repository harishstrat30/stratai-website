// The client behind each case study: its name and a short description.
// The CMS rows were written without the client's name (for example "Mid-sized Jewellery Manufacturer (India)"),
// so the names are kept here by case study slug and applied wherever a case study is loaded (see withClient).
// `client` becomes the plain name (breadcrumb, cards, structured data); `clientAbout` is the description shown
// after it on the case study page. The database is not changed.
// `testimonial` is tested against the company name of the CMS video testimonials (type "video", published), so a client's
// video appears on its case study by itself once the testimonial is added in the CMS (see ./ClientVideo.jsx).
export const CLIENTS = {
  'jewellery-manufacturer-ai-catalogue-order-intelligence': { name: 'Sri Padmaraj Jewellers', about: 'Mid-sized jewellery manufacturer, India', testimonial: /padmaraj/i },
  'tirupur-buying-house-ai-shop-floor-pl-impact': { name: 'Compass Tex', about: 'German buying house, Tirupur, India', testimonial: /compass\s*tex/i },
  'domain-first-principle-ai-transformation': { name: 'B-ARM Technologies', about: 'Consumer medical devices company, India', testimonial: /b[-\s]?arm/i },
  'ai-ecommerce-customer-intelligence-automation': { name: 'Lakshmi Krishna Naturals', about: 'D2C personal care brand, India', testimonial: /lakshmi\s*krishna/i },
  'symphony-furnishings-ai-transformation-case-study': { name: 'Symphony Furnishings', about: 'Furniture manufacturer, Coimbatore', testimonial: /symphony/i },
}

export function withClient(cs) {
  const c = cs && CLIENTS[cs.slug]
  return c ? { ...cs, client: c.name, clientAbout: c.about } : cs
}
