import type { Config, Context } from '@netlify/functions'
import { clean, json } from '../../src/lib/security.js'

type ChatMessage = {
  role: 'user' | 'assistant'
  text: string
}

const fallbackReply = 'I can help qualify the account issue, identify immediate risks, and prepare the case for secure specialist review. Start with the platform, issue type, account value, and urgency.'

export default async (req: Request, _context: Context) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  try {
    const body = await req.json()
    const messages = Array.isArray(body.messages) ? body.messages.slice(-8) : []
    const safeMessages: ChatMessage[] = messages
      .map((message) => ({
        role: message?.role === 'assistant' ? 'assistant' : 'user',
        text: clean(message?.text, 700),
      }))
      .filter((message) => message.text)

    if (!safeMessages.length) return json({ error: 'Message is required.' }, 400)

    const gatewayUrl = process.env.NETLIFY_AI_GATEWAY_BASE_URL
    const gatewayKey = process.env.NETLIFY_AI_GATEWAY_KEY
    if (!gatewayUrl || !gatewayKey) return json({ reply: fallbackReply })

    const response = await fetch(`${gatewayUrl}/openai/v1/chat/completions`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${gatewayKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-5.4-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are Glocky, the Recoveries.io recovery assistant. Give concise, practical account recovery triage. Never ask for passwords, backup codes, seed phrases, or secrets. Direct urgent users to complete the secure Recoveries.io assessment. Do not promise guaranteed recovery.',
          },
          ...safeMessages.map((message) => ({
            role: message.role,
            content: message.text,
          })),
        ],
        max_tokens: 220,
      }),
    })

    if (!response.ok) return json({ reply: fallbackReply })
    const data = await response.json()
    const reply = clean(data?.choices?.[0]?.message?.content || fallbackReply, 900)
    return json({ reply })
  } catch {
    return json({ reply: fallbackReply })
  }
}

export const config: Config = { path: '/api/glocky' }
