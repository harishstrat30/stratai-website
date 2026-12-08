// Fills the space under "Call / WhatsApp" in the dark audit sections (the form beside it is taller than the text).
// Facts are the site's own: the reply within one working day, the half-day visit, 3-5 use cases ranked by P&L impact, 90%+ retention, 12+ retainer clients.
export default function AuditNext() {
  return (
    <div className="sp-next">
      <h3>What happens after you send this</h3>
      <ol>
        <li><b>Within 1 working day</b><span>A co-founder replies to plan the visit.</span></li>
        <li><b>Half a day with your team</b><span>We walk the plant and map your operation. No fee.</span></li>
        <li><b>3–5 use cases, ranked</b><span>Ordered by P&amp;L impact, yours to keep.</span></li>
      </ol>
      <p className="sp-next-proof"><span><b>90%+</b> client retention</span><span><b>12+</b> clients on retainer</span></p>
    </div>
  )
}
