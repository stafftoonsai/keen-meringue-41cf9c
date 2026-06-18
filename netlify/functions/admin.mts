import type { Config, Context } from '@netlify/functions'
import bcrypt from 'bcryptjs'
import { SignJWT, jwtVerify } from 'jose'
import { desc, eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { auditLogs, leads } from '../../db/schema.js'
import { clean, json } from '../../src/lib/security.js'

const encoder = new TextEncoder()
const cookieName = 'recoveries_admin_session'
const statuses = new Set(['new', 'hot', 'warm', 'cold', 'recovered'])

export default async (req: Request, context: Context) => {
  const url = new URL(req.url)
  const path = url.pathname
  if (path === '/api/admin/login' && req.method === 'POST') return login(req, context)
  if (path === '/api/admin/logout' && req.method === 'POST') {
    context.cookies.delete(cookieName)
    return json({ ok: true })
  }
  const admin = await requireAdmin(context)
  if (!admin) return json({ error: 'Unauthorized' }, 401)
  if (path === '/api/admin/leads' && req.method === 'GET') {
    const rows = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(250)
    return json(rows)
  }
  const match = path.match(/^\/api\/admin\/leads\/(\d+)$/)
  if (match && req.method === 'PATCH') {
    const id = Number(match[1])
    const body = await req.json()
    const patch: { status?: string; notes?: string } = {}
    if (typeof body.status === 'string' && statuses.has(body.status)) patch.status = body.status
    if (typeof body.notes === 'string') patch.notes = clean(body.notes, 2000)
    if (!Object.keys(patch).length) return json({ error: 'No valid updates.' }, 400)
    await db.update(leads).set(patch).where(eq(leads.id, id))
    await db.insert(auditLogs).values({ action: 'lead_updated', actor: admin.email, targetId: id, ip: context.ip || '' })
    return json({ ok: true })
  }
  if (match && req.method === 'DELETE') {
    const id = Number(match[1])
    await db.delete(leads).where(eq(leads.id, id))
    await db.insert(auditLogs).values({ action: 'lead_deleted', actor: admin.email, targetId: id, ip: context.ip || '' })
    return json({ ok: true })
  }
  return json({ error: 'Not found' }, 404)
}

async function login(req: Request, context: Context) {
  const { email, password } = await req.json().catch(() => ({ email: '', password: '' }))
  const adminEmail = process.env.ADMIN_EMAIL
  const passwordHash = process.env.ADMIN_PASSWORD_HASH
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!adminEmail || !passwordHash || !secret) return json({ error: 'Admin auth is not configured.' }, 503)
  const ok = clean(email, 180).toLowerCase() === adminEmail.toLowerCase() && await bcrypt.compare(String(password || ''), passwordHash)
  await db.insert(auditLogs).values({ action: ok ? 'login_success' : 'login_failed', actor: clean(email, 180), ip: context.ip || '' }).catch(() => undefined)
  if (!ok) return json({ error: 'Invalid credentials.' }, 401)
  const token = await new SignJWT({ email: adminEmail, role: 'admin' }).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('30m').sign(encoder.encode(secret))
  context.cookies.set({ name: cookieName, value: token, httpOnly: true, secure: true, sameSite: 'Strict', path: '/', maxAge: 60 * 30 })
  return json({ ok: true })
}

async function requireAdmin(context: Context) {
  const secret = process.env.ADMIN_SESSION_SECRET
  const token = context.cookies.get(cookieName)
  if (!secret || !token) return null
  try {
    const { payload } = await jwtVerify(token, encoder.encode(secret))
    return payload.role === 'admin' && typeof payload.email === 'string' ? { email: payload.email } : null
  } catch {
    return null
  }
}

export const config: Config = {
  path: ['/api/admin/login', '/api/admin/logout', '/api/admin/leads', '/api/admin/leads/:id'],
}
