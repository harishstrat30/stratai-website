// Checks the site source against docs/design-tokens.md: four radii, one section-padding scale, one container width,
// no pure-black large surfaces.
//
//   node scripts/check-design.mjs
//
// Exit code 0 = no rule broken, 1 = at least one.

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('../src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
// skipped: the mock-up dashboards, the image route (satori), video frames that must stay pure black, one legacy hero nothing imports
const SKIP = /sampleStyles|Samples\.jsx$|[\\/]og[\\/]route\.js$|YouTubeFacade|sections[\\/]HeroSection\.jsx$/

const PX = /(?<![\w.\-(])(\d+(?:\.\d+)?)px(?![\w%.\-)])/g
const RULES = []

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* walk(p)
    else if (/\.(js|jsx|css)$/.test(name)) yield p
  }
}

let problems = 0
const report = (file, i, msg, line) => { console.log(`${file}:${i + 1}  ${msg}\n    ${line.trim().slice(0, 150)}`); problems++ }

for (const file of walk(ROOT)) {
  if (SKIP.test(file)) continue
  const rel = relative(ROOT, file)
  readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
    // radius: only 0, 2 to 4 (hairline), 50%, var(--r-*) and the four tokens are allowed
    for (const m of line.matchAll(/(?:border-radius|border-[a-z-]+-radius|borderRadius|border[A-Z][A-Za-z]+Radius)\s*:\s*['"]?([^;}'"]+)/g)) {
      for (const n of m[1].matchAll(PX)) {
        const v = parseFloat(n[1])
        if (v > 4) report(rel, i, `radius ${n[0]}: use var(--r-sm), var(--r-btn), var(--r-card) or var(--r-pill)`, line)
      }
    }
    // section padding written as a number
    if (/padding(?:-top|-bottom|Top|Bottom)?\s*:\s*['"]?(72|76|84|88)(px)?\b/.test(line)) report(rel, i, 'section padding: use var(--sec-y) (80px), --sec-y-sm or --sec-y-lg', line)
    // wide containers other than 1280
    if (/max-?[wW]idth\s*:\s*['"]?(1100|1180|1200|1240)px/.test(line) && /margin\s*:\s*['"]?0 auto/.test(line)) report(rel, i, 'page container: use max-width 1280px', line)
    // pure black as a surface
    if (/background(?:-color)?\s*:\s*['"]?(#000000|#000)\b['";, }]/.test(line) && !/56\.25%/.test(line)) report(rel, i, 'pure black surface: use var(--bg-dark) (near-black #0D0D0D)', line)
  })
}
console.log(problems ? `\n${problems} problem(s)` : '\nNo rule broken.')
process.exit(problems ? 1 : 0)
