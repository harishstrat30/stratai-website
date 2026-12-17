import { SECTIONS, KIND_LABEL } from './structure'
import { WHAT_EVERY_ONE_SHOWS } from './content'

// Rendering for the six numbered parts of a case study page (content lives in ./structure.js).
// Server components only: no client state, anchors do the navigation.

export const SECTIONS_CSS = `
.csd-sec{scroll-margin-top:124px}
.csd-band{padding:var(--sec-y) 0;background:var(--bg)}
.csd-band.cream{background:var(--bg2)}
.csd-band.dark{background:var(--bg-dark);color:#fff}
.csd-chap{display:grid;grid-template-columns:260px minmax(0,1fr);gap:64px;align-items:start}
.csd-band.wide .csd-chap{grid-template-columns:minmax(0,1fr);gap:34px}
.csd-chap-head{position:sticky;top:142px}
.csd-band.wide .csd-chap-head{position:static;max-width:560px}
.csd-chap-body{min-width:0}
.csd-num{display:block;font-family:var(--font-display);font-size:54px;font-weight:700;letter-spacing:-0.04em;line-height:1;color:var(--orange-lg);margin:0 0 14px}
.csd-sec h2{font-family:var(--font-display);font-size:28px;font-weight:600;letter-spacing:-0.02em;line-height:1.15;margin:0;color:var(--text)}
.csd-chap-head p{margin:12px 0 0;font-size:15px;line-height:1.6;color:var(--text3)}
.csd-lead{font-size:16px;line-height:1.75;color:var(--text2);margin:0 0 22px;max-width:740px}
.csd-sec h3{font-family:var(--font-body);font-size:16px;font-weight:600;line-height:1.35;letter-spacing:-0.005em;color:var(--text);margin:0 0 6px}

.csd-facts{display:grid;grid-template-columns:1fr 1fr;gap:1px;margin:0;background:var(--border);border:1px solid var(--border);border-radius:var(--r-card);overflow:hidden}
.csd-fact{background:var(--bg2);padding:15px 20px}
.csd-fact:last-child:nth-child(odd){grid-column:1/-1}
.csd-fact dt{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text3);margin:0 0 5px}
.csd-fact dd{margin:0;font-size:15px;line-height:1.5;color:var(--text)}

.csd-points{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:14px}
.csd-point{padding:22px;border:1px solid var(--border);border-radius:var(--r-card);background:var(--bg2)}
.csd-point-val{font-family:var(--font-display);font-size:26px;font-weight:700;letter-spacing:-0.02em;line-height:1.1;color:var(--orange-lg);margin:0 0 10px}
.csd-point p{font-size:15px;line-height:1.65;color:var(--text2);margin:0}

.csd-quote{margin:18px 0 0;padding:18px 22px;border-left:3px solid var(--orange);background:var(--orange-light);border-radius:0 var(--r-card) var(--r-card) 0}
.csd-quote p{margin:0 0 8px;font-size:16px;line-height:1.65;color:var(--text)}
.csd-quote cite{font-family:var(--font-mono);font-size:12px;font-style:normal;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--text3)}

.csd-items{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--r-card);overflow:hidden}
.csd-items li{display:flex;gap:16px;align-items:flex-start;padding:20px 22px;background:var(--bg)}
.csd-items li + li{border-top:1px solid var(--border)}
.csd-idx{flex:none;display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:var(--orange-light);border:1px solid var(--orange-border);font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--orange-ink)}
.csd-items p{margin:0;font-size:15px;line-height:1.7;color:var(--text2)}
.csd-take{padding:56px 0 0}
.csd-take .csd-items p{padding-top:3px}

.csd-tag{display:inline-block;margin-left:10px;padding:2px 9px;border-radius:var(--r-pill);border:1px solid var(--border2);background:var(--bg3);font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--text2);vertical-align:middle;white-space:nowrap}
.csd-tag.est{background:var(--orange-light);border-color:var(--orange-border);color:var(--orange-ink)}

.csd-steps{list-style:none;margin:0;padding:0}
.csd-step{display:grid;grid-template-columns:150px minmax(0,1fr);gap:0 8px}
.csd-when{padding:1px 14px 0 0;text-align:right;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.5;color:var(--orange-ink)}
.csd-step-body{position:relative;padding:0 0 28px 26px;border-left:2px solid var(--border2)}
.csd-step:last-child .csd-step-body{padding-bottom:6px;border-left-color:transparent}
.csd-step-body::before{content:'';position:absolute;left:-7px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--bg);border:2px solid var(--orange)}
.csd-step.done .csd-step-body::before{background:var(--orange)}
.csd-step.now .csd-step-body::before{background:var(--orange);box-shadow:0 0 0 4px var(--orange-light)}
.csd-step p{margin:0;font-size:15px;line-height:1.7;color:var(--text2)}
.csd-stat{display:inline-block;margin-left:10px;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;vertical-align:middle;color:var(--text3)}
.csd-stat.now{color:var(--orange-ink)}
.csd-note{margin:20px 0 0;padding:18px 22px;border:1px solid var(--orange-border);border-radius:var(--r-card);background:var(--orange-light)}
.csd-note b{display:block;font-size:15px;color:var(--text);margin:0 0 4px}
.csd-note p{margin:0;font-size:15px;line-height:1.7;color:var(--text2)}

.csd-banner{display:flex;gap:12px;align-items:flex-start;padding:16px 20px;margin:0 0 16px;border-radius:var(--r-card);border:1px solid var(--border2);background:var(--bg3)}
.csd-banner::before{content:'';flex:none;width:9px;height:9px;margin-top:7px;border-radius:50%;background:var(--text3)}
.csd-banner b{display:block;font-size:15px;color:var(--text);margin:0 0 3px}
.csd-banner span{display:block;font-size:15px;line-height:1.65;color:var(--text2)}
.csd-banner.measured{background:var(--orange-light);border-color:var(--orange-border)}
.csd-banner.measured::before{background:var(--orange)}
.csd-tablewrap{overflow-x:auto;border:1px solid var(--border);border-radius:var(--r-card)}
.csd-table{width:100%;min-width:560px;border-collapse:collapse;font-size:15px;background:var(--bg)}
.csd-table th{padding:12px 18px;background:var(--bg3);border-bottom:2px solid var(--orange);text-align:left;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text2)}
.csd-table td{padding:15px 18px;border-bottom:1px solid var(--border);vertical-align:top;line-height:1.55;color:var(--text2)}
.csd-table tr:last-child td{border-bottom:0}
.csd-table td:first-child{width:34%;color:var(--text);font-weight:600}
.csd-table small{display:block;margin-top:4px;font-size:13px;font-weight:400;line-height:1.5;color:var(--text3)}
.csd-table td.after{color:var(--text);font-weight:600}
.csd-table td.after.measured{color:var(--orange-ink)}
.csd-table td.after.pending{color:var(--text3);font-weight:400;font-style:italic;white-space:nowrap}

.csd-impact{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.csd-impact article{padding:20px 22px;border:1px solid var(--border);border-radius:var(--r-card);background:var(--bg)}
.csd-impact article:last-child:nth-child(odd){grid-column:1/-1}
.csd-impact article p{margin:0;font-size:15px;line-height:1.65;color:var(--text2)}
.csd-impact article .csd-tag{display:block;width:max-content;margin:0 0 10px}

.csd-story{margin:48px 0 0;border:1px solid var(--border);border-radius:var(--r-card);background:var(--bg)}
.csd-story summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 22px;font-weight:600;font-size:16px;color:var(--text)}
.csd-story summary::-webkit-details-marker{display:none}
.csd-story summary::after{content:'+';font-size:22px;line-height:1;color:var(--orange-ink)}
.csd-story[open] summary::after{content:'−'}
.csd-story[open] summary{border-bottom:1px solid var(--border)}
.csd-story .csd-story-body{padding:8px 26px 26px}

/* results scoreboard: sits across the bottom edge of the dark hero */
.csd-score-wrap{position:relative;z-index:2;margin-top:-64px}
.csd-score{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:14px}
.csd-score-card{padding:22px 22px 20px;border:1px solid var(--border);border-radius:var(--r-card);background:var(--bg);box-shadow:0 16px 40px rgba(0,0,0,.16)}
.csd-score-kind{margin:0 0 10px;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text3)}
.csd-score-kind.result{color:var(--orange-ink)}
.csd-score-val{font-family:var(--font-display);font-size:28px;font-weight:600;letter-spacing:var(--h-track);line-height:1.08;color:var(--text);overflow-wrap:anywhere}
.csd-score-card:first-child .csd-score-val{color:var(--orange-lg)}
.csd-score-label{margin:9px 0 4px;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-ink)}
.csd-score-card p{margin:0;font-size:13px;line-height:1.5;color:var(--text2)}

/* sticky chapter bar */
.csd-bar{position:sticky;top:66px;z-index:20;margin-top:52px;background:rgba(255,255,255,.95);backdrop-filter:blur(8px);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.csd-bar-in{display:flex;align-items:center;justify-content:space-between;gap:20px}
.csd-bar ol{display:flex;gap:4px;margin:0;padding:9px 0;list-style:none;overflow-x:auto;scrollbar-width:none}
.csd-bar ol::-webkit-scrollbar{display:none}
.csd-bar ol a{display:flex;gap:7px;align-items:baseline;padding:7px 10px;border-radius:var(--r-pill);font-size:13px;line-height:1.3;white-space:nowrap;color:var(--text2);text-decoration:none;transition:background .15s,color .15s}
.csd-bar ol a:hover{background:var(--orange-light);color:var(--text)}
.csd-bar i{font-style:normal;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--orange-ink)}
.csd-bar-cta{flex:none;padding:9px 16px;border-radius:var(--r-btn);background:var(--orange);color:var(--on-orange);font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap}

/* the problem and impact chapters sit on dark bands */
.csd-band.dark .csd-chap-head p,.csd-band.dark .csd-lead,.csd-band.dark .csd-point p,.csd-band.dark .csd-impact article p{color:rgba(255,255,255,.74)}
.csd-band.dark .csd-sec h2,.csd-band.dark h2,.csd-band.dark h3{color:#fff}
.csd-band.dark .csd-point,.csd-band.dark .csd-impact article{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.14)}
.csd-band.dark .csd-point-val{color:var(--orange2);font-size:32px}
.csd-quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:18px}
.csd-quotes .csd-quote{margin:0;display:flex;flex-direction:column;justify-content:space-between}
.csd-band.dark .csd-quote{background:rgba(255,255,255,.06);border-left-color:var(--orange2)}
.csd-band.dark .csd-quote p{color:#fff;font-size:17px}
.csd-band.dark .csd-quote cite{color:rgba(255,255,255,.55)}
.csd-band.dark .csd-tag{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.22);color:rgba(255,255,255,.82)}
.csd-band.dark .csd-tag.est{color:var(--orange);border-color:rgba(253,105,7,.5)}

/* implementation process: a timeline across the page */
@media (min-width:981px){
  .csd-steps{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}
  .csd-step{display:block;padding-right:28px}
  .csd-when{padding:0 0 14px;text-align:left}
  .csd-step-body,.csd-step:last-child .csd-step-body{padding:24px 0 0;border-left:0;border-top:2px solid var(--border2)}
  .csd-step-body::before{left:0;top:-7px}
}

@media (max-width:980px){
  .csd-band{padding:52px 0}
  .csd-chap{grid-template-columns:minmax(0,1fr);gap:26px}
  .csd-chap-head,.csd-band.wide .csd-chap-head{position:static;max-width:none}
  .csd-num{font-size:40px;margin-bottom:10px}
  .csd-score{grid-template-columns:repeat(2,minmax(0,1fr))}
  .csd-score-wrap{margin-top:-52px}
}
@media (max-width:620px){
  .csd-score{grid-template-columns:minmax(0,1fr)}
  .csd-bar-cta{display:none}
}

.csd-basis{display:inline-flex;align-items:center;gap:9px;padding:6px 13px;margin:0 0 20px;border-radius:var(--r-pill);border:1px solid var(--border2);background:var(--bg);font-family:var(--font-mono);font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--text)}
.csd-basis::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--text3)}
.csd-basis.measured::before{background:var(--orange)}

@media (max-width:720px){
  .csd-points,.csd-impact,.csd-facts{grid-template-columns:1fr}
  .csd-table{min-width:0}
  .csd-table thead{display:none}
  .csd-table,.csd-table tbody,.csd-table tr,.csd-table td{display:block;width:auto}
  .csd-table tr{padding:14px 16px;border-bottom:1px solid var(--border)}
  .csd-table tr:last-child{border-bottom:0}
  .csd-table td,.csd-table td:first-child{padding:3px 0;border:0;width:auto}
  .csd-table td:first-child{margin-bottom:6px}
  .csd-table td[data-label]::before{content:attr(data-label);display:block;font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text3);margin-bottom:1px}
  .csd-table td.after.pending{white-space:normal}
  .csd-step{grid-template-columns:1fr}
  .csd-when{text-align:left;padding:0 0 6px 28px}
  .csd-sec h2{font-size:24px}
  .csd-items li{padding:16px 16px}
  .csd-story .csd-story-body{padding:4px 16px 20px}
}
`

const STATUS = { done: 'Done', now: 'In progress', next: 'Next' }
const isEstimate = t => /estimate|outlook/i.test(t || '')

// Each part is a full-width band: its number, title and a one-line description on the left, the content on the right.
// The problem and impact bands are dark, the solution and results bands cream, and the process band spans the page for its timeline.
const BAND = { industry: '', problem: 'dark', solution: 'cream', process: 'wide', results: 'cream', impact: 'dark' }
const BLURB = Object.fromEntries(SECTIONS.map((s, i) => [s.id, WHAT_EVERY_ONE_SHOWS[i]?.text]))

export function Part({ id, n, title, children }) {
  return (
    <section id={id} className={'csd-sec csd-band ' + (BAND[id] || '')} aria-labelledby={`${id}-h`}>
      <div className="cs-wrap csd-chap">
        <header className="csd-chap-head">
          <span className="csd-num">{n}</span>
          <h2 id={`${id}-h`}>{title}</h2>
          {BLURB[id] && <p>{BLURB[id]}</p>}
        </header>
        <div className="csd-chap-body">{children}</div>
      </div>
    </section>
  )
}

// "Key takeaways": a band above the six parts, laid out like them (title and one-line description on the left, the list on the right).
// It has no number because it is not one of the six parts, and it is left out of the chapter bar.
export function KeyTakeaways({ items }) {
  if (!Array.isArray(items) || items.length === 0) return null
  return (
    <section id="takeaways" className="csd-sec csd-band csd-take" aria-labelledby="takeaways-h">
      <div className="cs-wrap csd-chap">
        <header className="csd-chap-head">
          <h2 id="takeaways-h">Key takeaways</h2>
          <p>The main points, in short</p>
        </header>
        <div className="csd-chap-body">
          <ol className="csd-items">
            {items.map((t, i) => (
              <li key={i}>
                <span className="csd-idx">{i + 1}</span>
                <p>{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

const Lead = ({ children }) => (children ? <p className="csd-lead">{children}</p> : null)
const Tag = ({ children }) => (children ? <span className={'csd-tag' + (isEstimate(children) ? ' est' : '')}>{children}</span> : null)

function Quote({ q }) {
  return (
    <blockquote className="csd-quote">
      <p>&ldquo;{q.text}&rdquo;</p>
      <cite>{q.by}</cite>
    </blockquote>
  )
}

function Industry({ d }) {
  return (
    <>
      <Lead>{d.lead}</Lead>
      {d.facts?.length > 0 && (
        <dl className="csd-facts">
          {d.facts.map(([label, value]) => (
            <div key={label} className="csd-fact"><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
    </>
  )
}

function Problem({ d }) {
  const n = d.points?.length || 0
  return (
    <>
      <Lead>{d.lead}</Lead>
      {n > 0 && (
        <div className="csd-points" style={{ '--cols': n === 3 || n >= 5 ? 3 : 2 }}>
          {d.points.map((p, i) => (
            <div key={i} className="csd-point">
              {p.value && <div className="csd-point-val">{p.value}</div>}
              <h3>{p.title}</h3>
              {p.text && <p>{p.text}</p>}
            </div>
          ))}
        </div>
      )}
      {d.quote && <Quote q={d.quote} />}
    </>
  )
}

function Solution({ d }) {
  return (
    <>
      <Lead>{d.lead}</Lead>
      {d.items?.length > 0 && (
        <ol className="csd-items">
          {d.items.map((it, i) => (
            <li key={i}>
              <span className="csd-idx">{i + 1}</span>
              <div>
                <h3>{it.title}<Tag>{it.tag}</Tag></h3>
                {it.text && <p>{it.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}

function Process({ d }) {
  return (
    <>
      <Lead>{d.lead}</Lead>
      <ol className="csd-steps" style={{ '--n': d.steps.length }}>
        {d.steps.map((s, i) => (
          <li key={i} className={'csd-step' + (s.status ? ' ' + s.status : '')}>
            <div className="csd-when">{s.when}</div>
            <div className="csd-step-body">
              <h3>{s.title}{s.status && <span className={'csd-stat ' + s.status}>{STATUS[s.status]}</span>}</h3>
              {s.text && <p>{s.text}</p>}
            </div>
          </li>
        ))}
      </ol>
      {d.note && <div className="csd-note"><b>{d.note.title}</b><p>{d.note.text}</p></div>}
    </>
  )
}

function Results({ d }) {
  const compare = d.mode === 'compare'
  return (
    <>
      <div className={'csd-banner ' + d.tone}><div><b>{d.title}</b>{d.text && <span>{d.text}</span>}</div></div>
      <div className="csd-tablewrap">
        <table className="csd-table">
          <thead>
            <tr>
              <th scope="col">Metric</th>
              {compare ? <><th scope="col">{d.beforeLabel || 'Before'}</th><th scope="col">{d.afterLabel || 'After'}</th></> : <th scope="col">Where it stands</th>}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((r, i) => (
              <tr key={i}>
                <td>{r.metric}{r.note && <small>{r.note}</small>}</td>
                {compare
                  ? <><td data-label={d.beforeLabel || 'Before'}>{r.before}</td><td data-label={d.afterLabel || 'After'} className={'after ' + d.tone}>{r.after}</td></>
                  : <td data-label="Where it stands" className="after">{r.value}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function Impact({ d }) {
  return (
    <>
      <Lead>{d.lead}</Lead>
      {d.items?.length > 0 && (
        <div className="csd-impact">
          {d.items.map((it, i) => (
            <article key={i}>
              <Tag>{it.tag}</Tag>
              <h3>{it.title}</h3>
              {it.text && <p>{it.text}</p>}
            </article>
          ))}
        </div>
      )}
      {d.quotes?.length > 0 && <div className="csd-quotes">{d.quotes.map((q, i) => <Quote key={i} q={q} />)}</div>}
    </>
  )
}

const VIEWS = { industry: Industry, problem: Problem, solution: Solution, process: Process, results: Results, impact: Impact }

// The parts that have content, numbered in order (all six for the built-in case studies).
export function visibleParts(structure) {
  return SECTIONS.filter(s => structure?.[s.id]).map((s, i) => ({ ...s, n: String(i + 1).padStart(2, '0') }))
}

export function CaseParts({ structure, parts }) {
  return (
    <>
      {parts.map(p => {
        const View = VIEWS[p.id]
        return <Part key={p.id} id={p.id} n={p.n} title={p.title}><View d={structure[p.id]} /></Part>
      })}
    </>
  )
}

// Headline figures straight under the hero, each tagged (result, baseline, design target, outlook, scope...) so a baseline is never read as a result.
export function Scoreboard({ items }) {
  if (!items?.length) return null
  return (
    <div className="csd-score-wrap">
      <div className="cs-wrap">
        <div className="csd-score" style={{ '--n': Math.min(items.length, 4) }}>
          {items.map((k, i) => (
            <div key={k.label || i} className="csd-score-card">
              {k.kind && <div className={'csd-score-kind ' + k.kind}>{KIND_LABEL[k.kind]}</div>}
              <div className="csd-score-val">{k.value}</div>
              <div className="csd-score-label">{k.label}</div>
              {k.description && <p>{k.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Sticky bar that jumps between the parts (plain anchors, no client state).
export function ChapterBar({ parts }) {
  return (
    <nav className="csd-bar" aria-label="In this case study">
      <div className="cs-wrap csd-bar-in">
        <ol>
          {parts.map(p => <li key={p.id}><a href={`#${p.id}`}><i>{p.n}</i>{p.title}</a></li>)}
        </ol>
        <a className="csd-bar-cta" href="#diagnostic">Book a diagnostic</a>
      </div>
    </nav>
  )
}
