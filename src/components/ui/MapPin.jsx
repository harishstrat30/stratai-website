// The soft grey map: Google's embedded map cannot be restyled, so the iframe is desaturated with the CSS filter below and this brand-orange
// pin is drawn over Google's own pin. The embed puts its pin's tip at the exact centre of the frame, so the tip of this pin sits at
// 50% / 50% (+2px, and slightly larger, so it fully covers the grey one). Put it inside a `position: relative` wrapper next to the iframe.
// Used by the About page (as CSS classes in components/about/styles.js), the home pages and the contact page.
export const MAP_GREY = 'none' // was 'grayscale(1) contrast(.95) brightness(1.03)': the grey also dulled Google's own buttons (Open in Maps looked disabled)

export default function MapPin() {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" focusable="false" style={{ position: 'absolute', left: '50%', top: 'calc(50% + 2px)', width: 31, height: 41, transform: 'translate(-50%,-100%)', pointerEvents: 'none' }}>
      <path d="M12 0C5.4 0 0 5.2 0 11.6 0 20 12 32 12 32s12-12 12-20.4C24 5.2 18.6 0 12 0z" fill="#FD6907" />
      <circle cx="12" cy="11.5" r="4.5" fill="#fff" />
    </svg>
  )
}
