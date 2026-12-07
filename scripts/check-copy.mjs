// Checks the site source against docs/copy-style-sheet.md: one version of each fact, one wording per call to action,
// no emoji icons, and a warning for files that lean on the em dash.
//
//   node scripts/check-copy.mjs
//
// Exit code 0 = no rule broken, 1 = at least one. Em-dash density only warns.

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('../src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
// skipped: hand-built posts (checked by hand), the mock-up dashboards, and two legacy home sections nothing imports any more
const SKIP = /[\\/](blog[\\/]posts|home-old|home-new)[\\/]|[\\/]lib[\\/]textFixes\.js$|sampleStyles|Samples\.jsx$|sections[\\/](HeroSection|EngagementTeaser)\.jsx$/

const RULES = [
  // facts
  [/within 24 hours/i, 'reply time: use "within one working day"'],
  [/\bofficial (Anthropic )?Claude (Implementation )?Partner|\bOfficial member|Official Registered/i, 'partner title: "Anthropic Claude Partner Network member"'],
  [/(?<!one of )India['’]s first|among that first cohort|Neither does Anthropic/i, 'claim without evidence'],
  [/Claude (Sonnet|Opus|Haiku) \d/, 'model version number: name the family only'],
  [/Harish Kumaar A\b(?!nandaraj)|Palaniappan SN, Founder/, 'founder name or title: use full name and Co-Founder'],
  [/months? 4[–-]6\b/i, 'results timing: "first results from month 4, P&L impact within 6 months"'],
  // words
  [/(?<!sample: ')\busecases\b|Shopfloor|\bimplementors?\b/i, 'spelling: use cases, shop floor, implementers'],
  // calls to action (exact button wording)
  [/(['"`>])(Book Free AI Audit|Book Free Half-Day Audit|Book Your Free Half-Day Audit|Book (a|the) (free )?(half-day )?(AI )?audit|Book your (?!free AI audit)(free )?(half-day )?(plant )?(AI )?audit|Get (my|a) free (CRM |AI )?audit|Book my free (half-day )?audit)(?=['"`<])/, 'call to action: "Book your free AI audit" / "Book my free AI audit"'],
  // emoji used as icons or in buttons
  [/[\u{1F300}-\u{1FAFF}⚡]/u, 'emoji: use numerals or plain labels'],
]

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* walk(p)
    else if (/\.(js|jsx)$/.test(name)) yield p
  }
}

let problems = 0
const dashy = []
for (const file of walk(ROOT)) {
  if (SKIP.test(file)) continue
  const rel = relative(ROOT, file)
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  let dashes = 0
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return // comments
    for (const [re, msg] of RULES) {
      if (msg.startsWith('emoji') && /className="mk-b"/.test(line)) continue // a WhatsApp chat bubble in the marketing mock-up
      if (re.test(line)) { console.log(`${rel}:${i + 1}  ${msg}\n    ${line.trim().slice(0, 150)}`); problems++ }
    }
    dashes += (line.match(/—/g) || []).length
  })
  if (dashes > 12) dashy.push([rel, dashes])
}
for (const [f, n] of dashy.sort((a, b) => b[1] - a[1])) console.log(`warning: ${f} has ${n} em dashes (style sheet: at most one per paragraph)`)
console.log(problems ? `\n${problems} problem(s)` : '\nNo rule broken.')
process.exit(problems ? 1 : 0)
