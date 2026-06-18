import type { Config, Context } from '@netlify/functions'
import { db } from '../../db/index.js'
import { auditLogs, leads } from '../../db/schema.js'
import { clean, isEmail, isPhone, json } from '../../src/lib/security.js'

const recent = new Map<string, number>()

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  const ip = context.ip || 'unknown'
  const now = Date.now()
  const last = recent.get(ip) || 0
  if (now - last < 30_000) return json({ error: 'Please wait before submitting again.' }, 429)
  recent.set(ip, now)

  try {
    const body = await req.json()
    const payload = {
      name: clean(body.name, 120),
      email: clean(body.email, 180).toLowerCase(),
      phone: clean(body.phone, 40),
      platform: clean(body.platform, 80),
      issueType: clean(body.issueType, 120),
      country: clean(body.country, 120),
      accountType: clean(body.accountType, 80),
      followers: clean(body.followers, 80),
      urgency: clean(body.urgency, 40),
    }
    if (!payload.name || !isEmail(payload.email) || !isPhone(payload.phone) || !payload.platform || !payload.issueType || !payload.country || !payload.followers || !payload.urgency) {
      return json({ error: 'Invalid assessment details.' }, 400)
    }
    const [lead] = await db.insert(leads).values(payload).returning()
    await db.insert(auditLogs).values({ action: 'lead_created', targetId: lead.id, ip })
    context.waitUntil(sendNotifications(payload))
    return json({ ok: true, id: lead.id }, 201)
  } catch {
    return json({ error: 'Unable to submit assessment.' }, 500)
  }
}

async function sendNotifications(lead: { name: string; email: string; platform: string; issueType: string; urgency: string }) {
  const webhook = process.env.LEAD_ALERT_WEBHOOK_URL
  if (webhook) {
    await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ type: 'lead.created', lead }),
    }).catch(() => undefined)
  }
  const resendKey = process.env.RESEND_API_KEY
  const from = process.env.FROM_EMAIL
  const adminTo = process.env.ADMIN_NOTIFICATION_EMAIL
  if (resendKey && from && adminTo) {
    const headers = { authorization: `Bearer ${resendKey}`, 'content-type': 'application/json' }
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        from,
        to: adminTo,
        subject: `New ${lead.urgency} Recoveries.io lead`,
        text: `New lead: ${lead.name}\nEmail: ${lead.email}\nPlatform: ${lead.platform}\nIssue: ${lead.issueType}\nUrgency: ${lead.urgency}`,
      }),
    }).catch(() => undefined)
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        from,
        to: lead.email,
        subject: 'Recoveries.io received your assessment',
        text: `Hi ${lead.name},\n\nWe received your ${lead.platform} recovery assessment. A specialist will review the case details and follow up with next steps.\n\nRecoveries.io`,
      }),
    }).catch(() => undefined)
  }
}

export const config: Config = { path: '/api/leads' }
