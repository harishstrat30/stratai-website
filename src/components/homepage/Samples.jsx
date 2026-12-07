// The small "SAMPLE VIEW" pictures on the home page cards: made-up example screens of what each system or service
// looks like in use. They are plain HTML and SVG (no images), hidden from screen readers, and their figures are illustrative.

const Pill = ({ t, tone = 'ok' }) => <em className={`hp-p ${tone}`}>{t}</em>

const Frame = ({ title, children }) => (
  <div className="hp-sv" aria-hidden="true">
    <span className="hp-sv-tag">SAMPLE<span className="hp-sv-more"> VIEW</span></span>
    <div className="hp-sv-f">
      <div className="hp-sv-h"><i /><strong>{title}</strong></div>
      {children}
    </div>
  </div>
)

// A row with a bold name, a muted detail and a status pill.
const Row = ({ a, b, pill, tone }) => (
  <div className="hp-r">
    <b>{a}</b>
    {b ? <small>{b}</small> : <span />}
    {pill && <Pill t={pill} tone={tone} />}
  </div>
)
// A row with the name and detail stacked on the left.
const Row2 = ({ a, b, pill, tone }) => (
  <div className="hp-r hp-r2">
    <div><b>{a}</b><small>{b}</small></div>
    {pill && <Pill t={pill} tone={tone} />}
  </div>
)

const Stat = ({ label, value, delta }) => (
  <div className="hp-stat">
    <small>{label}</small>
    <strong>{value}</strong>
    {delta && <span>{delta}</span>}
  </div>
)

const Bars = ({ v, h = 42 }) => (
  <div className="hp-bars" style={{ minHeight: h }}>
    {v.map((x, i) => <i key={i} className={i === v.length - 1 ? 'o' : ''} style={{ height: `${x}%` }} />)}
  </div>
)

const Line = ({ pts, h = 40 }) => {
  const lo = Math.min(...pts), hi = Math.max(...pts)
  const xy = pts.map((p, i) => `${((i / (pts.length - 1)) * 100).toFixed(1)},${(34 - ((p - lo) / (hi - lo || 1)) * 28).toFixed(1)}`).join(' ')
  return (
    <svg className="hp-line" viewBox="0 0 100 40" preserveAspectRatio="none" style={{ minHeight: h }}>
      <polygon points={`0,40 ${xy} 100,40`} fill="currentColor" fillOpacity=".12" />
      <polyline points={xy} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const HBars = ({ items }) => items.map(([label, v], i) => (
  <div className="hp-hb" key={label}>
    <span>{label}</span>
    <u><i className={i === 0 ? 'o' : ''} style={{ width: `${v}%` }} /></u>
    <b>{v}</b>
  </div>
))

// A bar row with a text value ("5 days", "41%") and a tone for the bar: r = red, g = green, none = grey.
const TBars = ({ items }) => items.map(([label, pct, text, tone]) => (
  <div className="hp-hb" key={label}>
    <span>{label}</span>
    <b className={tone}>{text}</b>
    <u><i className={tone} style={{ width: `${pct}%` }} /></u>
  </div>
))

const Foot = ({ children }) => <div className="hp-foot">{children}</div>

const SAMPLES = {
  // ── Solutions ──
  quality: () => (
    <Frame title="Defect inspection">
      <Stat label="Rejection rate · Line 2" value="2.1%" delta="▼ 1.4 pts vs last month" />
      <Bars v={[88, 100, 74, 70, 56, 52, 38]} h={26} />
      <Row2 a="Batch 4471" b="Crack at rim" pill="Flagged" tone="risk" />
      <Row2 a="Batch 4472" b="No defect" pill="Passed" />
    </Frame>
  ),
  oee: () => (
    <Frame title="Machine OEE">
      <Stat label="OEE · ring frames" value="78%" delta="▲ 6 pts this quarter" />
      <Line pts={[52, 56, 54, 61, 66, 64, 72, 78]} h={26} />
      <Row2 a="RF-07" b="Bearing temp rising" pill="Service" tone="warn" />
      <Row2 a="RF-12" b="Normal" pill="Running" />
    </Frame>
  ),
  tracker: () => (
    <Frame title="Order tracker">
      <Stat label="On-time delivery · this month" value="94%" delta="▲ 7 pts vs last month" />
      <Bars v={[62, 70, 66, 78, 84, 88, 94]} h={26} />
      <Row2 a="PO-2384" b="Ship 14 Dec" pill="At risk" tone="warn" />
      <Row2 a="PO-2392" b="Ship 19 Dec" pill="Delayed" tone="risk" />
    </Frame>
  ),
  leads: () => (
    <Frame title="Lead scoring">
      <Stat label="Hot leads this week" value="18" delta="▲ 5 vs last week" />
      <Line pts={[6, 8, 7, 10, 12, 11, 15, 18]} h={26} />
      <Row2 a="Export buyer · EU" b="Score 92 of 100" pill="Hot" />
      <Row2 a="Retail chain · TN" b="Score 81 of 100" pill="Warm" tone="warn" />
    </Frame>
  ),
  // The ranked-list version of the lead scoring panel, for the shorter panels on the Zoho CRM page
  leadlist: () => (
    <Frame title="Lead scoring">
      <small className="hp-cap">Hot leads this week</small>
      <HBars items={[['Export buyer · EU', 92], ['Retail chain · TN', 81], ['Distributor · KA', 64], ['OEM · Pune', 48]]} />
    </Frame>
  ),
  quotes: () => (
    <Frame title="Quote comparison">
      <Stat label="Projected saving · this PO" value="₹2.4 L" delta="▼ 4.1% vs last buy" />
      <Bars v={[100, 97, 99, 95, 96, 92, 90]} h={26} />
      <Row2 a="Supplier A" b="₹182/kg · 7 days" pill="Best" />
      <Row2 a="Supplier C" b="₹176/kg · 21 days" pill="Risk" tone="risk" />
    </Frame>
  ),

  // ── Industries ──
  spinning: () => (
    <Frame title="Yarn quality">
      <Stat label="Imperfections per km · 40s count" value="18" delta="▼ 22% vs last month" />
      <Bars v={[72, 100, 66, 58, 44, 50, 30]} h={26} />
      <Row2 a="Ring frame 14" b="Neps rising" pill="Check" tone="warn" />
      <Row2 a="Ring frame 09" b="Within limits" pill="Normal" />
    </Frame>
  ),
  garment: () => (
    <Frame title="Style-wise WIP">
      <Stat label="Style 2231 · Tee, complete" value="88%" delta="▲ on plan for 18 Dec" />
      <Bars v={[24, 41, 52, 63, 72, 80, 88]} h={26} />
      <Row2 a="Style 2240 · Polo" b="72% · ship 18 Dec" pill="On plan" />
      <Row2 a="Style 2246 · Hoodie" b="41% · ship 15 Dec" pill="Behind" tone="risk" />
    </Frame>
  ),
  jewellery: () => (
    <Frame title="Catalogue search">
      <Stat label="Average lookup time" value="8 sec" delta="▼ from 4 min by hand" />
      <div className="hp-tiles"><i className="on" /><i /><i /><i /></div>
      <Row2 a="Temple necklace · 22k" b="38.2 g" pill="Match" />
      <Row2 a="Haram set · 22k" b="39.6 g" pill="Match" />
    </Frame>
  ),
  d2c: () => (
    <Frame title="Marketplace sales">
      <Stat label="Revenue · last 30 days" value="₹48.6 L" delta="▲ 12% vs prior" />
      <Line pts={[30, 34, 33, 40, 46, 44, 55, 62]} h={22} />
      <Row2 a="Amazon" b="Buy box 94%" pill="Healthy" />
      <Row2 a="Flipkart" b="Stock 6 days" pill="Reorder" tone="warn" />
    </Frame>
  ),
  meddev: () => (
    <Frame title="Service desk">
      <Stat label="Answered by AI · this month" value="71%" delta="▲ 9 pts vs last month" />
      <Line pts={[40, 44, 47, 52, 55, 61, 66, 71]} h={26} />
      <Row2 a="TKT-1187" b="Pairing issue" pill="AI answered" tone="info" />
      <Row2 a="TKT-1190" b="Battery drain" pill="Escalated" tone="risk" />
    </Frame>
  ),

  // ── Services ──
  usecases: () => (
    <Frame title="Use cases ranked by P&L">
      <HBars items={[['Defect detection', 94], ['Order delay alerts', 81], ['Quote automation', 73], ['Demand forecast', 58]]} />
      <Foot>Output of the free AI audit</Foot>
    </Frame>
  ),
  agent: () => (
    <Frame title="Production agent — chat">
      <div className="hp-chat">
        <p className="me">Which orders ship late this week?</p>
        <p className="ai">3 orders at risk: PO-2384, 2392, 2397</p>
        <p className="me">Draft buyer emails for them</p>
        <p className="ai">Done — 3 drafts ready for review</p>
      </div>
    </Frame>
  ),
  kb: () => (
    <Frame title="Knowledge assistant">
      <div className="hp-q">What is the SOP for dye-lot mismatch?</div>
      <ol className="hp-steps">
        <li>Hold the lot and tag it QC-HOLD</li>
        <li>Re-test shade under D65 light</li>
        <li>Inform merchandiser within 2 hours</li>
      </ol>
      <div className="hp-src">Source: QA-SOP-014, page 3</div>
    </Frame>
  ),
  kanban: () => (
    <Frame title="Zoho CRM — AI pipeline">
      <div className="hp-kb">
        <div><small>QUALIFIED</small><i>Arun Textiles</i><i>KV Mills</i><i>Sri Exports</i></div>
        <div><small>PROPOSAL</small><i>Apex Cast</i><i>Velan Foods</i></div>
        <div><small>WON</small><i className="on">Sri Pumps</i></div>
      </div>
    </Frame>
  ),
  whatsapp: () => (
    <Frame title="WhatsApp reorder reminder">
      <div className="hp-kpis">
        <Stat label="Sent" value="12,480" />
        <Stat label="Read" value="86%" />
        <Stat label="Orders" value="1,034" delta="▲ 8.3% conv." />
      </div>
      <Bars v={[22, 30, 48, 60, 50, 68, 100]} h={34} />
    </Frame>
  ),
  repricing: () => (
    <Frame title="E-commerce AI — repricing">
      <Row2 a="Cold-pressed oil 1L" b="₹389 → ₹379" pill="Repriced" tone="info" />
      <Row2 a="Herbal shampoo" b="₹249 hold" pill="Optimal" />
      <Row2 a="Face pack 100g" b="Low stock" pill="Reorder" tone="warn" />
      <Row2 a="Hair oil 200ml" b="₹199 → ₹209" pill="Repriced" tone="info" />
    </Frame>
  ),

  // ── Zoho CRM AI page ──
  blueprint: () => (
    <Frame title="Blueprint · Enquiry to order">
      <div className="hp-flow">
        <i>Enquiry</i><b>→</b><i>Sample</i><b>→</b><i>Quote</i><b>→</b><i className="on">Order</i>
      </div>
      <div className="hp-flow2"><span>→ ERP</span></div>
      <Foot>Approvals at each step, so no quote is forgotten</Foot>
    </Frame>
  ),
  migration: () => (
    <Frame title="Migration check · Excel → Zoho CRM">
      <Row a="Accounts imported" pill="4,812" />
      <Row a="Duplicates merged" pill="366" tone="info" />
      <Row a="Fields mapped" pill="42 / 42" />
    </Frame>
  ),
  deluge: () => (
    <Frame title="Custom module · Dealer visits">
      <pre className="hp-sv-code">{`if (deal.Stage == "Quote Sent") {
  zoho.crm.createRecord("Tasks", task);
}`}</pre>
      <Foot>Deluge workflow · auto follow-up</Foot>
    </Frame>
  ),
  connected: () => (
    <Frame title="Connected systems">
      <Row a="IndiaMART leads" pill="✓" />
      <Row a="WhatsApp" pill="✓" />
      <Row a="Website forms" pill="✓" />
      <div className="hp-pills"><Pill t="ERP sync" tone="info" /><Pill t="Zoho Books" tone="info" /><Pill t="Shopify" tone="info" /></div>
    </Frame>
  ),
  adoption: () => (
    <Frame title="Adoption · last 30 days">
      <Row a="Sales users active daily" pill="18 / 20" />
      <Row a="Calls logged in CRM" pill="1,240" />
      <Row a="Deals without next step" pill="6" tone="warn" />
    </Frame>
  ),
  forecast: () => (
    <Frame title="Pipeline forecast · this month">
      <div className="hp-kpis">
        <Stat label="Likely to close" value="₹1.84 Cr" />
        <Stat label="At risk" value="₹42 L" />
      </div>
      <Row2 a="Deal · KV Mills" b="No activity 12 d" pill="At risk" tone="risk" />
      <Row2 a="Deal · Velan Foods" b="Proposal viewed" pill="Likely" />
    </Frame>
  ),

  // ── E-commerce AI page ──
  ads: () => (
    <Frame title="Sponsored Products · last 7 days">
      <Row a="ACOS" pill="18.4% ▼" />
      <Row a="TACOS" pill="7.9% ▼" />
      <Row a="Wasted spend paused" pill="₹21,600" tone="warn" />
    </Frame>
  ),
  listing: () => (
    <Frame title="Listing score · ASIN B0XXXX">
      <TBars items={[['Listing score', 72, '72', 'g']]} />
      <div className="hp-pills"><Pill t="Title ✓" /><Pill t="Bullets ✓" /><Pill t="A+ missing" tone="warn" /><Pill t="3 keywords" tone="warn" /></div>
    </Frame>
  ),
  approve: () => (
    <Frame title="Today’s repricing list · awaiting approval">
      <Row2 a="Hair oil 200 ml" b="₹199 → ₹209" />
      <Row2 a="Face pack 100 g" b="Hold ₹249" />
      <div className="hp-mbs"><span className="o">Approve all</span><span>Review</span></div>
    </Frame>
  ),
  stockout: () => (
    <Frame title="Stock-out risk · next 21 days">
      <TBars items={[['Shampoo 1L', 24, '5 days', 'r'], ['Oil 500 ml', 57, '12 days', ''], ['Soap pack', 100, '21+', 'g']]} />
    </Frame>
  ),
  returns: () => (
    <Frame title="Top return reasons · AI-grouped">
      <TBars items={[['Leaking cap', 41, '41%', 'r'], ['Smaller than expected', 23, '23%', ''], ['Late delivery', 14, '14%', '']]} />
    </Frame>
  ),
  margin: () => (
    <Frame title="Contribution margin per SKU">
      <small className="hp-cap">After fees, ads, returns</small>
      <TBars items={[['Oil 1L', 31, '31%', 'g'], ['Gift box', 12, '12%', ''], ['Trial pack', 6, '−6%', 'r']]} />
    </Frame>
  ),

  // ── Marketing automation page ──
  journey: () => (
    <Frame title="Journey builder — abandoned cart">
      <div className="hp-jb">
        <div className="a"><small>Trigger</small><b>Added to cart</b></div>
        <div className="c"><small>WhatsApp</small><b>Cart reminder</b></div>
        <div><small>Wait</small><b>1 hour</b></div>
        <div className="b"><small>Email</small><b>+24 h, 5% off</b></div>
        <div><small>If</small><b>Not purchased</b></div>
        <div className="b"><small>SMS</small><b>COD → prepaid</b></div>
      </div>
    </Frame>
  ),
  rfm: () => (
    <Frame title="Customer segments">
      <small className="hp-cap">RFM segments · AI-scored</small>
      <HBars items={[['Champions', 38], ['Loyal', 62], ['At risk', 44], ['Lapsed 90+ d', 27]]} />
    </Frame>
  ),

  // ── AI strategy consulting page ──
  readiness: () => (
    <Frame title="AI readiness scorecard">
      <HBars items={[['Data capture', 62], ['Systems & ERP', 71], ['Leadership intent', 88], ['Team skills', 45]]} />
      <Foot>Scored during the free audit</Foot>
    </Frame>
  ),
  datamap: () => (
    <Frame title="Data & systems map">
      <Row a="ERP · orders, BOM" b="Clean" pill="Ready" />
      <Row a="Machine data" b="Partial" pill="Capture" tone="warn" />
      <Row a="QC records" b="Paper" pill="Digitise" tone="risk" />
      <Row a="CRM · enquiries" b="Clean" pill="Ready" />
    </Frame>
  ),
  roadmap: () => (
    <Frame title="AI transformation roadmap">
      <div className="hp-gantt hp-gantt6">
        <div className="gh"><span /><b>M1</b><b>M2</b><b>M3</b><b>M4</b><b>M5</b><b>M6</b></div>
        <div><span>Quick win: defect AI</span><i className="o" style={{ gridColumn: '2 / 4' }} /></div>
        <div><span>Order-delay alerts</span><i style={{ gridColumn: '3 / 5' }} /></div>
        <div><span>Quote automation</span><i style={{ gridColumn: '5 / 7' }} /></div>
        <div><span>Demand forecast</span><i style={{ gridColumn: '6 / 8' }} /></div>
      </div>
    </Frame>
  ),

  // ── How we work ──
  audit: () => (
    <Frame title="AI audit report — ranked use cases">
      <Row a="1. Defect detection" b="Quality" pill="High" />
      <Row a="2. Order delay alerts" b="Delivery" pill="High" />
      <Row a="3. Quote automation" b="Procurement" pill="Medium" tone="warn" />
      <Row a="4. Demand forecast" b="Planning" pill="Medium" tone="warn" />
    </Frame>
  ),
  gantt: () => (
    <Frame title="Deep dive — 4-week plan">
      <div className="hp-gantt">
        <div className="gh"><span /><b>W1</b><b>W2</b><b>W3</b><b>W4</b></div>
        <div><span>Processes</span><i style={{ gridColumn: '2 / 4' }} /></div>
        <div><span>Data &amp; ERP</span><i style={{ gridColumn: '3 / 5' }} /></div>
        <div><span>Systems &amp; people</span><i style={{ gridColumn: '4 / 6' }} /></div>
        <div><span>Management readout</span><i className="o" style={{ gridColumn: '5 / 6' }} /></div>
      </div>
    </Frame>
  ),
  tracker2: () => (
    <Frame title="P&L impact tracker">
      <Stat label="Monthly saving vs baseline" value="₹18.4 L" delta="▲ month 5 of retainer" />
      <Line pts={[8, 10, 12, 15, 21, 27, 36, 48]} h={26} />
      <Row a="Quality AI" b="Since month 2" pill="Live" />
      <Row a="Delivery AI" b="Since month 4" pill="Live" />
    </Frame>
  ),

  // ── How we work page ──
  prioritise: () => (
    <Frame title="Prioritisation — P&L impact vs effort">
      <div className="hp-plot">
        <span className="zone">BUILD FIRST</span>
        <i className="d on" style={{ left: '22%', top: '24%' }} /><em style={{ left: '22%', top: '24%' }}>Defect AI</em>
        <i className="d" style={{ left: '30%', top: '40%' }} /><em style={{ left: '30%', top: '40%' }}>Quote auto</em>
        <i className="d" style={{ left: '66%', top: '30%' }} /><em style={{ left: '66%', top: '30%' }}>Delay alerts</em>
        <i className="d" style={{ left: '30%', top: '68%' }} /><em style={{ left: '30%', top: '68%' }}>Forecast</em>
        <i className="d" style={{ left: '78%', top: '72%' }} /><em style={{ left: '78%', top: '72%' }}>Chatbot</em>
        <u className="ax y">P&amp;L impact ↑</u>
        <u className="ax x">Effort →</u>
      </div>
    </Frame>
  ),
  rollout: () => (
    <Frame title="Build — Quality AI rollout">
      <Row a="Architecture & data flows" b="Month 2" pill="Done" />
      <Row a="Configure & test on live data" b="Month 3" pill="Done" />
      <Row a="Phased rollout · Line 1–2" b="Month 4" pill="Live" tone="info" />
      <Row a="Line 3–6 + training" b="Month 5" pill="Next" tone="warn" />
    </Frame>
  ),
  plimpact: () => (
    <Frame title="P&L impact tracker">
      <Stat label="Monthly saving vs baseline" value="₹18.4 L" delta="▲ month 6 of retainer" />
      <Line pts={[8, 10, 12, 15, 21, 27, 36, 48]} h={26} />
      <Row a="Quality AI" b="Since month 4" pill="Live" />
      <Row a="Delivery AI" b="Designing" pill="System 2" tone="info" />
    </Frame>
  ),

  // ── Case studies ──
  buying: () => (
    <Frame title="Buying house visibility">
      <Row a="Tirupur · Unit 3" b="Line 4 · 82%" pill="On plan" />
      <Row a="Dhaka · Unit 7" b="Line 2 · 61%" pill="Behind" tone="risk" />
      <Row a="Izmir · Unit 2" b="Line 1 · 77%" pill="On plan" />
      <Line pts={[30, 32, 31, 38, 42, 40, 50, 56]} h={24} />
    </Frame>
  ),
  orders: () => (
    <Frame title="Order intelligence">
      <Row a="Retailer A" b="24 designs · 1.2 kg" pill="Confirmed" />
      <Row a="Retailer B" b="11 designs · 0.6 kg" pill="Pending" tone="warn" />
      <Row a="Retailer C" b="Design match 92%" pill="Suggested" tone="info" />
      <Foot>Catalogue lookup time <strong>8 sec</strong></Foot>
    </Frame>
  ),
  domain: () => (
    <Frame title="Domain map — where AI fits">
      <HBars items={[['Customer support', 90], ['Service logistics', 74], ['Sales follow-up', 66], ['Inventory', 52]]} />
      <Foot>Fit score from process interviews</Foot>
    </Frame>
  ),
  segments: () => (
    <Frame title="Customer segments">
      <div className="hp-seg">
        <div className="hp-donut" />
        <div>
          <Row a="Loyal" b="Reorder due" pill="Nudge" tone="info" />
          <Row a="New" b="2nd order" pill="Offer" tone="warn" />
          <Row a="Lapsed" b="90+ days" pill="Win back" tone="risk" />
        </div>
      </div>
    </Frame>
  ),
}

export function Sample({ id }) {
  const render = SAMPLES[id]
  return render ? render() : null
}
