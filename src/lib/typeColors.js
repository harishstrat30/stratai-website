// One colour per Knowledge Hub content type, used by the list page and the detail page (they used to carry two
// different maps that disagreed on ebook and podcast). Every value comes from the palette in globals.css, and each
// one carries white text at 4.5:1 or better (the brand orange is the exception and takes black text, see typeOn).
export const TYPE_COLORS = {
  blog: '#FD6907',
  checklist: '#8A5A00',
  handbook: '#1E4F9C',      // card on the Knowledge Hub page that links to the AI Handbook
  testimonial: '#166534',   // card on the Knowledge Hub page that links to Testimonials
  ebook: '#2563EB',
  podcast: '#166534',
  template: '#262626',
  video: '#DC2626',
  webinar: '#1E4F9C',
  whitepaper: '#5D5E60',
}
