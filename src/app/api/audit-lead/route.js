import { NextResponse } from 'next/server'
import { createLead, zohoConfigured } from '@/lib/zoho.mjs'

// POST /api/audit-lead  — the "Book your free AI audit" forms call this right after they save the lead in Supabase.
// It creates the lead in Zoho CRM. The visitor never waits for it (the form calls it without waiting), and a Zoho outage
// never loses a lead, because the row is already in the `leads` table. Without the ZOHO_* settings it does nothing.
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_BODY = 12_000
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 6          // requests per visitor address per 10 minutes (per server instance: a speed bump, not a wall)
const hits = new Map()            // address -> request times
const recent = new Map()          // email -> time, so a double click makes one lead
let warned = false

const reply = (body, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

function tooMany(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some(t => now - t < WINDOW_MS)) hits.delete(k)
  return list.length > MAX_PER_WINDOW
}

// Only our own pages may call this: the browser sends Origin on every POST, and its host must be the host asked.
function sameSite(req) {
  const origin = req.headers.get('origin'), host = req.headers.get('host')
  if (!origin || !host) return false
  try { return new URL(origin).host === host } catch { return false }
}

const text = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '')

// Where the visitor came from (sent by src/lib/attribution.js): first page of the visit, outside referrer, previous page, UTM tags.
function attribution(a) {
  if (!a || typeof a !== 'object') return {}
  const utm = {}
  for (const k of ['source', 'medium', 'campaign', 'term', 'content']) { const v = text(a.utm?.[k], 100); if (v) utm[k] = v }
  return { landing: text(a.landing, 450), referrer: text(a.referrer, 450), prev: text(a.prev, 120), utm }
}

export async function POST(req) {
  if (!sameSite(req)) return reply({ ok: false }, 403)
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  if (tooMany(ip)) return reply({ ok: false }, 429)

  const raw = await req.text()
  if (raw.length > MAX_BODY) return reply({ ok: false }, 413)
  let b
  try { b = JSON.parse(raw) } catch { return reply({ ok: false }, 400) }
  if (!b || typeof b !== 'object') return reply({ ok: false }, 400)

  const lead = {
    name: text(b.name, 120), email: text(b.email, 200).toLowerCase(), phone: text(b.phone, 30), company: text(b.company, 160),
    message: text(b.message, 4000), source: text(b.source, 60), url: text(b.url, 450), attr: attribution(b.attr),
  }
  if (!lead.name || !lead.email || !EMAIL_OK.test(lead.email)) return reply({ ok: false }, 400)

  if (!zohoConfigured()) {
    if (!warned) { warned = true; console.warn('[audit-lead] Zoho settings are missing, so audit requests are not sent to the CRM.') }
    return reply({ ok: true, crm: 'not-configured' })
  }

  const now = Date.now()
  if (now - (recent.get(lead.email) || 0) < 60_000) return reply({ ok: true, crm: 'duplicate-click' })
  recent.set(lead.email, now)
  if (recent.size > 500) for (const [k, t] of recent) if (now - t > 60_000) recent.delete(k)

  try {
    const out = await createLead(lead)
    return reply({ ok: true, crm: out.result })
  } catch (err) {
    recent.delete(lead.email) // let a retry through
    console.error('[audit-lead]', err?.message || err) // the reason only: no name, email or phone in the log
    return reply({ ok: false }, 502)
  }
}
