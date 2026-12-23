// One-time helper: turns the code from a Zoho "Self Client" (API console > Self Client > Generate Code) into a refresh token
// and SAVES the four Zoho settings into .env.local for you. Nothing secret is printed or kept anywhere else.
// Your values stay on your computer: this script only talks to accounts.zoho.<dc>.
//
// Run it from the website folder, in PowerShell:      node scripts/zoho-refresh-token.mjs
// It asks for each value one at a time (the secret and the code are hidden while you paste them, then it says how many
// characters it got). Paste only the code; if you paste extra text around it, the script picks the code out of it.
// If Zoho refuses a code (used already, or older than the time you chose, at most 10 minutes) it asks for a new one straight away.
//
// Without prompts (for scripts): set ZOHO_DC, ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET and ZOHO_CODE in the environment first.
// ZOHO_DC is the end of your CRM address: crm.zoho.in -> in, crm.zoho.com -> com.
// Afterwards, copy the same four values from .env.local into the Vercel environment variables when the site goes live.

import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'

const clean = v => String(v ?? '').trim().replace(/^['"]|['"]$/g, '')

// A Zoho code looks like 1000.<32 hex characters>.<32 hex characters>. Take the last one found in whatever was pasted.
const CODE_RE = /1000\.[0-9a-f]{32}\.[0-9a-f]{32}/gi
const pickCode = text => { const m = String(text ?? '').match(CODE_RE); return m ? m[m.length - 1] : '' }

// Reads one value. In a real terminal: typed text is echoed, hidden values are not (only their length is shown afterwards).
let pipedLines = null
function ask(question, { hidden = false, fallback = '' } = {}) {
  const stdin = process.stdin
  if (!stdin.isTTY) { // input piped in (tests): one line per question
    pipedLines ??= readline.createInterface({ input: stdin })[Symbol.asyncIterator]()
    process.stdout.write(question + '\n')
    return pipedLines.next().then(r => (r.done ? '' : clean(r.value)) || fallback)
  }
  return new Promise(resolve => {
    process.stdout.write(question)
    stdin.setRawMode(true); stdin.resume(); stdin.setEncoding('utf8')
    let buf = ''
    const finish = () => {
      stdin.off('data', onData); stdin.setRawMode(false); stdin.pause()
      const v = clean(buf) || fallback
      process.stdout.write(hidden ? `  (hidden, ${v.length} characters)\n` : '\n')
      resolve(v)
    }
    const onData = chunk => {
      for (const ch of chunk) {
        if (ch === '\r' || ch === '\n') return finish()
        if (ch === '\u0003') { process.stdout.write('\n'); process.exit(130) } // Ctrl+C
        if (ch === '\u007f' || ch === '\b') { if (buf) { buf = buf.slice(0, -1); if (!hidden) process.stdout.write('\b \b') } continue }
        if (ch < ' ') continue
        buf += ch
        if (!hidden) process.stdout.write(ch)
      }
    }
    stdin.on('data', onData)
  })
}

// Asks for a code until one that looks like a code is pasted. Empty answer = stop.
async function askCode(question) {
  for (let i = 0; i < 3; i++) {
    const raw = await ask(question, { hidden: true })
    if (!raw) return ''
    const code = pickCode(raw)
    if (code) {
      if (raw.length > code.length) console.log(`  Found the code inside what you pasted (${raw.length - code.length} extra characters were left out).`)
      return code
    }
    console.log('  That does not contain a code like 1000.xxxx.xxxx. Copy only the code shown on the Generate Code tab and paste it again (or press Enter to stop).')
  }
  return ''
}

async function exchange(dc, id, secret, code) {
  const res = await fetch(`https://accounts.zoho.${dc}/oauth/v2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'authorization_code', client_id: id, client_secret: secret, code }),
  })
  const json = await res.json().catch(() => ({}))
  return { status: res.status, json }
}

async function main() {
  if (!fs.existsSync(path.resolve(process.cwd(), 'package.json'))) {
    console.error('Run this from the website folder (the one that has package.json), so .env.local is saved in the right place.')
    return 1
  }
  const e = process.env
  // In PowerShell, `$env:NAME='value'` stays set for the whole window, so values from an older command can still be here.
  const interactive = Boolean(process.stdin.isTTY)
  const left = ['ZOHO_DC', 'ZOHO_CLIENT_ID', 'ZOHO_CLIENT_SECRET'].filter(k => clean(e[k]))
  if (interactive && left.length) {
    console.log(`Using values already set in this PowerShell window: ${left.join(', ')}.`)
    console.log('If they are wrong, clear them first with:  Remove-Item Env:ZOHO_DC, Env:ZOHO_CLIENT_ID, Env:ZOHO_CLIENT_SECRET, Env:ZOHO_CODE -ErrorAction SilentlyContinue\n')
  }
  const dc = clean(e.ZOHO_DC) || await ask('Zoho domain code (in or com) [in]: ', { fallback: 'in' })
  const id = clean(e.ZOHO_CLIENT_ID) || await ask('Client ID (from the Client Secret tab): ')
  const secret = clean(e.ZOHO_CLIENT_SECRET) || await ask('Client Secret (hidden): ', { hidden: true })
  if (!dc || !id || !secret) { console.error('A value is empty. Run it again and fill in all of them.'); return 1 }
  if (/paste|your /i.test(id + secret)) { console.error('One of the values is still the placeholder text. Use the real values from Zoho.'); return 1 }

  // A code from the window is tried first; if it is old or used, the script asks for a new one instead of stopping.
  let code = pickCode(e.ZOHO_CODE)
  if (code && interactive) console.log('Trying the code already set in this PowerShell window (ZOHO_CODE)...')
  let result = null
  for (let attempt = 0; attempt < 4; attempt++) {
    if (!code) {
      code = await askCode(attempt === 0 ? 'NEW code from the Generate Code tab (hidden): ' : 'Paste a NEW code (or press Enter to stop) (hidden): ')
      if (!code) { console.error('\nNo code given, so nothing was saved.'); return 1 }
    }
    const { status, json } = await exchange(dc, id, secret, code)
    if (json.refresh_token) { result = json; break }
    console.error(`\nZoho did not give a refresh token (HTTP ${status}${json.error ? `, ${json.error}` : ''}).`)
    if (json.error === 'invalid_code') {
      console.error('invalid_code: that code was already used or has run out. In Zoho, click Create on the Generate Code tab again (time: 10 minutes) to get a NEW code.')
      code = ''
      if (!interactive && !pipedLines) return 1 // nobody to ask
      continue
    }
    if (json.error === 'invalid_client') console.error('invalid_client: the Client ID or Client Secret is wrong, or it belongs to a different Zoho domain than the one you typed.')
    else console.error('Check: the domain code matches the console you used (api-console.zoho.in -> in), and the client id/secret are from the same Self Client.')
    return 1
  }
  if (!result) { console.error('\nStopped after several tries, nothing was saved.'); return 1 }

  // Save into .env.local: replace any old Zoho lines, keep everything else as it is.
  const file = path.resolve(process.cwd(), '.env.local')
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : ''
  const crlf = old.includes('\r\n')
  const lines = old.replace(/\r\n/g, '\n').split('\n')
    .filter(l => !/^\s*(export\s+)?ZOHO_(CLIENT_ID|CLIENT_SECRET|REFRESH_TOKEN|DC)\s*=/.test(l) && !/^# Zoho CRM \(free AI audit/.test(l))
  while (lines.length && lines[lines.length - 1] === '') lines.pop()
  lines.push('', '# Zoho CRM (free AI audit forms -> /api/audit-lead). Secret: never commit or share.',
    `ZOHO_CLIENT_ID=${id}`, `ZOHO_CLIENT_SECRET=${secret}`, `ZOHO_REFRESH_TOKEN=${result.refresh_token}`, `ZOHO_DC=${dc}`, '')
  fs.writeFileSync(file, lines.join(crlf ? '\r\n' : '\n'))

  console.log('\nSaved ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN and ZOHO_DC in .env.local (values not shown).')
  console.log('Scopes Zoho granted:', result.scope || '(not listed)')
  console.log('Zoho API address for this account:', result.api_domain || '(not returned)')
  console.log('Do not share .env.local or commit it (git already ignores it), and do not paste these values into chats or screenshots.')
  console.log('Tip: clear the leftovers from this window with:  Remove-Item Env:ZOHO_DC, Env:ZOHO_CLIENT_ID, Env:ZOHO_CLIENT_SECRET, Env:ZOHO_CODE -ErrorAction SilentlyContinue')
  return 0
}

// The exit code is set, not forced: calling process.exit() right after a network call makes Node on Windows print an
// "Assertion failed ... async.c" message.
main().then(code => { process.exitCode = code }, err => { console.error('Unexpected error:', err?.message || err); process.exitCode = 1 })
