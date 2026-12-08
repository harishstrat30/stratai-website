// Fills the space under the form in the dark audit sections. The text column beside the form (with "What happens after you send this")
// is taller than the form on most pages, so this card grows to whatever height is left (container query in solutions/styles.js):
// the client quote when there is room, a one-line promise when there is less, nothing when the gap is small.
// The quote is the site's own testimonial (also on the home, AI strategy and How we work pages).
export default function AuditProof() {
  return (
    <aside className="sp-aq" aria-label="What a client says">
      <figure className="sp-aq-q">
        <blockquote>Their deep understanding of business processes is unmatched. Stratai.io brings clarity and execution that SMEs can truly rely on.</blockquote>
        <figcaption><b>Bharath</b> · Head of Projects, Kovai Pazhamudhir Nilayam</figcaption>
      </figure>
      <p className="sp-aq-t"><span>No fee</span><span>No commitment</span><span>Reply within 1 working day</span></p>
    </aside>
  )
}
