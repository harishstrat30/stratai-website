// Checks that every hex colour typed in the site source belongs to the palette in src/app/globals.css (the :root tokens).
// A colour that is not in the palette is reported with the closest palette colour, so the fix is one line.
//
//   node scripts/check-colours.mjs
//
// Exit code 0 = no stray colour, 1 = at least one. Palette: docs/design-tokens.md.

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('../src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
// skipped: the file that defines the palette, the CMS colour-rewrite rules (they match colours stored in old posts),
// and the two folders of the earlier home page that are kept only as a rollback
const SKIP = /app[\\/]globals\.css$|blog[\\/]prepareHtml\.js$|components[\\/]home[\\/]|components[\\/]sections[\\/]/
// allowed besides the tokens: pure white (text on dark), WhatsApp and LinkedIn brand colours
const EXTRA = ['#FFFFFF', '#25D366', '#0A66C2']

const norm = h => {
  h = h.toUpperCase()
  return h.length === 4 ? '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h
}
const HEX = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g

// palette = every hex inside the :root block of globals.css (comments removed)
const css = readFileSync(join(ROOT, 'app/globals.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const rootBlock = css.slice(css.indexOf(':root'), css.indexOf('}', css.indexOf(':root')))
const PALETTE = new Set([...(rootBlock.match(HEX) || []), ...EXTRA].map(norm))

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const nearest = h => {
  const a = rgb(h)
  let best = null, bd = Infinity
  for (const p of PALETTE) { const b = rgb(p); const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2; if (d < bd) { bd = d; best = p } }
  return best
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* walk(p)
    else if (/\.(js|jsx|css)$/.test(name)) yield p
  }
}

let problems = 0
for (const file of walk(ROOT)) {
  if (SKIP.test(file)) continue
  const rel = relative(ROOT, file)
  readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
    for (const m of line.matchAll(HEX)) {
      const h = norm(m[0])
      if (PALETTE.has(h)) continue
      console.log(`${rel}:${i + 1}  ${m[0]} is not in the palette (closest: ${nearest(h)})\n    ${line.trim().slice(0, 150)}`)
      problems++
    }
  })
}
console.log(problems ? `\n${problems} stray colour(s). Use a token from globals.css :root, or add a new token there first.` : `\nNo stray colour (${PALETTE.size} palette colours).`)
process.exit(problems ? 1 : 0)
