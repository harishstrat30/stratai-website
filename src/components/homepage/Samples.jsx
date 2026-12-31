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

// A small 2D engineering drawing for the Engineering Drawing AI card: a stepped shaft in side view with its centre line and an
// orange dimension line, next to its end view (circles, bolt holes, centre cross). Plain SVG lines, no text, made-up part.
const Drawing = ({ h = 26 }) => (
  <svg className="hp-dwg" viewBox="0 0 240 70" preserveAspectRatio="xMidYMid meet" style={{ minHeight: h }} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
    {/* side view: stepped shaft */}
    <path d="M10 26 H34 V16 H46 V10 H104 V16 H116 V26 H152 V38 H116 V48 H104 V54 H46 V48 H34 V38 H10 Z" />
    <path d="M46 10 V54 M104 10 V54" strokeWidth="1" />
    {/* centre lines */}
    <path d="M4 32 H158 M200 4 V60 M172 32 H228" strokeWidth=".9" strokeDasharray="8 2.5 1.5 2.5" />
    {/* end view */}
    <circle cx="200" cy="32" r="24" />
    <circle cx="200" cy="32" r="11" />
    <circle cx="200" cy="32" r="17.5" strokeWidth=".9" strokeDasharray="3 2.5" />
    <circle cx="200" cy="14.5" r="2.4" strokeWidth="1" /><circle cx="200" cy="49.5" r="2.4" strokeWidth="1" />
    <circle cx="182.5" cy="32" r="2.4" strokeWidth="1" /><circle cx="217.5" cy="32" r="2.4" strokeWidth="1" />
    {/* dimension lines in orange */}
    <g style={{ color: 'var(--orange-ink)' }} stroke="currentColor" strokeWidth="1.2">
      <path d="M46 56.5 V67 M104 56.5 V67 M46 63 H104 M46 63 l4 -2.2 M46 63 l4 2.2 M104 63 l-4 -2.2 M104 63 l-4 2.2" />
      <path d="M176 58 V67 M224 58 V67 M176 63 H224 M176 63 l4 -2.2 M176 63 l4 2.2 M224 63 l-4 -2.2 M224 63 l-4 2.2" />
    </g>
  </svg>
)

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

  // The AI pilot to production card on the Services hub (made-up examples, like the other sample views)
  pilot: () => (
    <Frame title="Pilot check">
      <small className="hp-cap">Pilots reviewed · <b>3</b> straight answers</small>
      <Row2 a="Order reader · not in the ERP" b="Connect it, name an owner" pill="Fix it" />
      <Row2 a="Defect camera · wrong data" b="Rebuild smaller" pill="Restart it" tone="warn" />
      <Row2 a="Assistant · no clear job" b="A simple rule will do" pill="Stop it" tone="risk" />
    </Frame>
  ),

  // The Engineering Drawing AI card on the home page (made-up figures, like the other sample views)
  drawing: () => (
    <Frame title="Drawing to quote">
      <small className="hp-cap">Quote turnaround · <b>1 day</b>, from 4 days by hand</small>
      <Drawing h={26} />
      <Row2 a="Pump casing · rev C" b="3D model + BOM ready" pill="Review" tone="warn" />
      <Row2 a="Shaft · rev A" b="Quote draft ready" pill="Approved" />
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

  // ── HR AI page and cards (made-up figures, as in the mockup's before/after story) ──
  hrforecast: () => (
    <Frame title="HR AI — Monday forecast">
      <Row2 a="Ring frames, 6 am" b="38 likely to extend leave" pill="Plan cover" tone="warn" />
      <Row2 a="Doffers" b="3 on the attrition watchlist" pill="HR to talk" tone="info" />
      <Row2 a="Payslip questions" b="Answered on WhatsApp" pill="Done" />
    </Frame>
  ),

  // The AI production planning consulting card on the home page (made-up figures, like the table on the service page)
  planning: () => (
    <Frame title="Production plan · load">
      <TBars items={[['Cutting', 92, '92%', ''], ['Stitching', 100, '125%', 'r'], ['Finishing', 91, '91%', '']]} />
      <Row2 a="Urgent order added" b="Stitching is over capacity" pill="Replan" tone="warn" />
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

  // ── Garment manufacturing industry page ──
  ipGQuality: () => (
    <Frame title="Quality AI — voice QC & measurement">
      <div className="hp-kpis ip-kpi2">
        <Stat label="Measurement time / piece" value="1:45" delta="▼ from 3:45" />
        <Stat label="DHU · Line 6" value="3.8" delta="▼ 1.2 this week" />
      </div>
      <Row a="PO 4471 · chest" b="+1.5 cm" pill="Out of tol." tone="risk" />
      <Row a="PO 4471 · length" b="Within tol." pill="Pass" />
      <Row a="PO 4480 · AQL 2.5" b="2 majors" pill="Pass" />
    </Frame>
  ),
  ipGDelivery: () => (
    <Frame title="Delivery AI — orders across factories">
      <Row a="Unit 3 · PO 2381" b="Sewing 82%" pill="On track" />
      <Row a="Unit 7 · PO 2384" b="Cutting late 3d" pill="At risk" tone="warn" />
      <Row a="Unit 11 · PO 2390" b="Finishing" pill="On track" />
      <Row a="Unit 2 · PO 2392" b="Fabric delayed" pill="Delayed" tone="risk" />
      <Row a="Unit 5 · PO 2397" b="PP sample OK" pill="On track" />
    </Frame>
  ),
  ipGThroughput: () => (
    <Frame title="Throughput AI — line efficiency">
      <Stat label="Line efficiency · today" value="58%" delta="▲ 6 pts vs last month" />
      <Bars v={[46, 52, 50, 58, 62, 60, 78]} h={30} />
      <Row a="Line 4 · collar attach" b="Bottleneck" pill="Balance" tone="warn" />
      <Row a="Line 9" b="Balanced" pill="OK" />
    </Frame>
  ),
  ipGDocument: () => (
    <Frame title="Document AI — POs, tech packs, packing lists">
      <Row a="Buyer PO · 1,240 pcs" b="Read in 40 s" pill="Extracted" tone="info" />
      <Row a="Tech pack · spec sheet" b="42 POMs" pill="Extracted" tone="info" />
      <Row a="Packing list vs PO" b="Qty mismatch" pill="Check" tone="warn" />
      <Row a="Commercial invoice" b="Matches PO" pill="OK" />
    </Frame>
  ),

  // ── Textile spinning industry page ──
  ipTQuality: () => (
    <Frame title="Quality AI — yarn quality watch">
      <Stat label="IPI / km · 40s combed" value="62" delta="▼ 18 vs last month" />
      <Bars v={[100, 94, 89, 84, 80, 76, 66]} h={40} />
      <Row a="Ring frame 14" b="U% drifting" pill="Check" tone="risk" />
      <Row a="Autoconer 3" b="Cuts normal" pill="OK" />
    </Frame>
  ),
  ipTThroughput: () => (
    <Frame title="Throughput AI — ring frame OEE">
      <Stat label="Spindle utilisation" value="94.2%" delta="▲ 2.1 pts" />
      <Line pts={[22, 28, 46, 38, 58, 66, 76]} h={40} />
      <Row a="RF-22" b="End breaks ▲ 38%" pill="Service" tone="warn" />
      <Row a="Simplex 4" b="Normal" pill="Running" />
    </Frame>
  ),
  ipTProcurement: () => (
    <Frame title="Procurement AI — cotton buying">
      <Stat label="Mixing cost per kg of yarn" value="₹208" delta="▼ ₹4 vs last mixing" />
      <Row a="Shankar-6 · lot A" b="2.9 mic · 29 mm" pill="Buy" />
      <Row a="MCU-5 · lot B" b="Price ▲ 3%" pill="Wait" tone="info" />
      <Row a="Imported · lot C" b="Lead 45 days" pill="Risk" tone="warn" />
    </Frame>
  ),
  ipTEnergy: () => (
    <Frame title="Power per kg — UKG by department">
      <div className="hp-bars" style={{ minHeight: 64 }}>
        {[56, 44, 38, 32, 100, 52].map((h, i) => <i key={i} className={i === 4 ? 'o' : ''} style={{ height: `${h}%` }} />)}
      </div>
      <div className="ip-lbl">{['Blow', 'Card', 'Draw', 'Simplex', 'Ring', 'Winding'].map(l => <span key={l}>{l}</span>)}</div>
      <div className="hp-foot"><strong>Ring frame</strong> draws the most power — target first</div>
    </Frame>
  ),

  // ── Jewellery manufacturing industry page ──
  ipJCatalogue: () => (
    <Frame title="Catalogue AI — design search">
      <div className="hp-q">“22k temple necklace, under 40 g, kemp stones”</div>
      <div className="hp-tiles"><i className="on" /><i /><i /><i /></div>
      <div className="hp-foot ip-ft"><span><strong>4 matches</strong> of 64,000 · 38.2 g – 39.6 g</span><Pill t="1.8 s" /></div>
    </Frame>
  ),
  ipJOrders: () => (
    <Frame title="Order intelligence — retailer orders">
      <Row a="Retailer A · 24 designs" b="1.2 kg" pill="Confirmed" />
      <Row a="Retailer B · 11 designs" b="0.6 kg" pill="Pending" tone="warn" />
      <Row a="Retailer C · WhatsApp" b="Design match 92%" pill="Suggested" tone="info" />
      <Row a="Retailer D · repeat" b="Last ordered 60 d" pill="Remind" tone="warn" />
    </Frame>
  ),
  ipJDelivery: () => (
    <Frame title="Delivery AI — order to dispatch">
      <Row a="ORD 812 · casting" b="Due 12 Dec" pill="On track" />
      <Row a="ORD 815 · karigar K-14" b="Due 10 Dec" pill="At risk" tone="risk" />
      <Row a="ORD 819 · hallmarking" b="HUID pending" pill="Waiting" tone="warn" />
      <Row a="ORD 821 · polishing" b="Due 15 Dec" pill="On track" />
    </Frame>
  ),
  ipJMetal: () => (
    <Frame title="Metal accounting — gold loss by stage">
      <div className="hp-bars" style={{ minHeight: 64 }}>
        {[52, 100, 44, 60, 26].map((h, i) => <i key={i} className={i === 1 ? 'o' : ''} style={{ height: `${h}%` }} />)}
      </div>
      <div className="ip-lbl">{['Casting', 'Karigar', 'Filing', 'Polish', 'Setting'].map(l => <span key={l}>{l}</span>)}</div>
      <div className="hp-foot"><strong>Karigar job work</strong> shows the highest loss this week</div>
    </Frame>
  ),

  // ── D2C & FMCG manufacturing industry page ──
  ipDRevenue: () => (
    <Frame title="Customer intelligence — one view">
      <Stat label="Customers unified" value="48,210" delta="Shopify + Amazon + WhatsApp" />
      <Row a="Champions" b="Reorder due" pill="Nudge" tone="info" />
      <Row a="At risk" b="No order 75 d" pill="Win back" tone="risk" />
      <Row a="New" b="1st order 4 d ago" pill="Welcome" />
    </Frame>
  ),
  ipDDelivery: () => (
    <Frame title="Delivery AI — COD & RTO control">
      <div className="hp-kpis ip-kpi2">
        <Stat label="RTO rate · COD" value="24.1%" delta="▼ 6.3 pts in 8 weeks" />
        <Stat label="Prepaid share" value="46%" delta="▲ 9 pts" />
      </div>
      <Row a="ORD 55812 · COD" b="Risk high" pill="Confirm" tone="risk" />
      <Row a="ORD 55819 · COD" b="Pin code OK" pill="Ship" />
      <Row a="ORD 55823 · NDR" b="Not reachable" pill="Re-attempt" tone="info" />
    </Frame>
  ),
  ipDWhatsapp: () => (
    <Frame title="WhatsApp journey — reorder">
      <div className="hp-kpis">
        <Stat label="Sent" value="12,480" />
        <Stat label="Read" value="86%" />
        <Stat label="Orders" value="1,034" delta="▲ 8.3% conv." />
      </div>
      <Bars v={[30, 38, 34, 46, 52, 58, 78]} h={34} />
    </Frame>
  ),
  ipDDemand: () => (
    <Frame title="Demand forecast — by channel">
      <Row a="Oil 1L · Blinkit" b="Stock 4 days" pill="Reorder" tone="risk" />
      <Row a="Oil 1L · Amazon" b="Stock 19 days" pill="OK" />
      <Row a="Shampoo · Website" b="Spike +40% wk" pill="Plan" tone="warn" />
      <Row a="Soap pack · GT" b="Expiry in 60 d" pill="Push" tone="info" />
    </Frame>
  ),

  // ── Medical devices industry page ──
  ipMPlanning: () => (
    <Frame title="Procurement AI — one planning engine">
      <Stat label="Marketplace sources joined" value="8" delta="Amazon · Flipkart · Meesho · site" />
      <Row a="BP monitor · Amazon" b="Cover 9 days" pill="Reorder" tone="risk" />
      <Row a="Nebuliser · Flipkart" b="Cover 41 days" pill="Hold" tone="info" />
      <Row a="Thermometer · Meesho" b="Returns ↑ 2.4 pts" pill="Check" tone="warn" />
    </Frame>
  ),
  ipMImport: () => (
    <Frame title="Import vs make — landed cost">
      <div className="hp-kpis ip-kpi2">
        <Stat label="Landed cost · imported" value="₹1,184" />
        <Stat label="Make in India" value="₹1,092" delta="▼ 7.8%" />
      </div>
      <Row a="PO 2291 · 3,000 pcs" b="Lead 52 days" pill="Order now" tone="risk" />
      <Row a="PO 2294 · 1,200 pcs" b="Cover OK" pill="Wait" tone="info" />
    </Frame>
  ),
  ipMQuality: () => (
    <Frame title="Quality AI — reviews, returns, complaints">
      <Stat label="Complaints this week" value="37" delta="▼ 12 vs last week" />
      <Bars v={[100, 88, 74, 62, 58, 52, 37]} h={30} />
      <Row a="Cuff leak · Batch B-0412" b="14 mentions" pill="CAPA" tone="risk" />
      <Row a="App pairing" b="6 mentions" pill="Fix" tone="info" />
    </Frame>
  ),
  ipMRevenue: () => (
    <Frame title="Revenue AI — ACOS and price watch">
      <Stat label="ACOS · BP monitors" value="17.8%" delta="▼ 4.1 pts" />
      <Line pts={[30, 28, 27, 25, 23, 21, 19, 17.8]} h={30} />
      <Row a="Oximeter" b="Competitor −₹90" pill="Review" tone="warn" />
      <Row a="Heating pad" b="Buy Box 96%" pill="OK" />
    </Frame>
  ),
}

export function Sample({ id }) {
  const render = SAMPLES[id]
  return render ? render() : null
}
