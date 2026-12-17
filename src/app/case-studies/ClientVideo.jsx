import YouTubeFacade from '@/components/ui/YouTubeFacade'
import { polishText } from '@/lib/textFixes'

// The client's video testimonial on a case study page (owner request 2026-12-17).
// The videos are the published "video" testimonials of the CMS (the same rows the /testimonials/ page shows); a case study picks
// its own by the `testimonial` pattern in ./clients.js, matched against the testimonial's company name. A case study with no
// matching video shows nothing. The player is the site's click-to-play YouTubeFacade, so a video nobody plays costs no video
// weight (no YouTube script is loaded until the visitor presses play). The three videos today are vertical YouTube Shorts, which
// the facade already shows in a portrait frame, so the layout is a portrait player beside the quote.

export const CLIENT_VIDEO_CSS = `
.csd-vid{scroll-margin-top:124px}
.csd-vid-grid{display:grid;grid-template-columns:260px minmax(0,1fr);gap:56px;align-items:center}
.csd-vid-text{max-width:640px}
.csd-vid-kicker{font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-ink);margin:0 0 12px}
.csd-vid h2{font-family:var(--font-display);font-size:var(--fs-h2-article);font-weight:600;line-height:1.15;letter-spacing:-0.02em;color:var(--text);margin:0 0 20px}
.csd-vid blockquote{margin:0 0 22px;padding:2px 0 2px 20px;border-left:3px solid var(--orange)}
.csd-vid blockquote p{font-size:var(--fs-h3-sm);line-height:1.7;color:var(--text);font-style:italic;margin:0}
.csd-vid-who{font-size:var(--fs-card);line-height:1.5;color:var(--text2);margin:0}
.csd-vid-who b{display:block;font-family:var(--font-display);font-size:var(--fs-body);font-weight:600;color:var(--text)}
@media (max-width:760px){
  .csd-vid-grid{grid-template-columns:minmax(0,1fr);gap:28px}
  .csd-vid blockquote p{font-size:var(--fs-body)}
}
`

export default function ClientVideo({ testimonial, client }) {
  if (!testimonial?.video_url) return null
  const who = testimonial.client_name
  const place = [testimonial.role, testimonial.company].filter(Boolean).join(', ')
  return (
    <section id="client-video" className="csd-vid csd-band cream" aria-labelledby="client-video-h">
      <div className="cs-wrap">
        <div className="csd-vid-grid">
          <div>
            <YouTubeFacade url={testimonial.video_url} title={`${who}${client ? `, ${client}` : ''}: client testimonial video`} />
          </div>
          <div className="csd-vid-text">
            <p className="csd-vid-kicker">Client testimonial · video</p>
            <h2 id="client-video-h">What the client says</h2>
            {testimonial.quote && (
              <blockquote><p>&ldquo;{polishText(testimonial.quote)}&rdquo;</p></blockquote>
            )}
            <p className="csd-vid-who"><b>{who}</b>{place}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
