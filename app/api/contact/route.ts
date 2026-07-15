import { z } from 'zod'

export const runtime = 'nodejs'

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(5000),
  company: z.string().optional(), // honeypot — humans never see this field
})

// Per-instance rate limit: enough to stop naive scripted abuse; a serverless
// deployment spreads this across instances, so it is a soft cap, not a hard one.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    }
  }
  return false
}

export async function POST(request: Request) {
  const serviceId = process.env.EMAILJS_SERVICE_ID
  const templateId = process.env.EMAILJS_TEMPLATE_ID
  const publicKey = process.env.EMAILJS_PUBLIC_KEY
  const privateKey = process.env.EMAILJS_PRIVATE_KEY

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    return Response.json({ error: 'Contact form is not configured.' }, { status: 503 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (isRateLimited(ip)) {
    return Response.json({ error: 'Too many messages. Please try again later.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: 'Please fill in all fields correctly.' }, { status: 400 })
  }

  // Bots that fill the honeypot get a fake success and no email is sent
  if (parsed.data.company) {
    return Response.json({ ok: true })
  }

  const emailjsResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: {
        from_name: parsed.data.name,
        from_email: parsed.data.email,
        message: parsed.data.message,
        to_email: 'masangcaykyle11@gmail.com',
      },
    }),
  })

  if (!emailjsResponse.ok) {
    // eslint-disable-next-line no-console -- surfaced in Vercel function logs
    console.error('EmailJS error:', emailjsResponse.status, await emailjsResponse.text())
    return Response.json({ error: 'Failed to send message. Please email me directly.' }, { status: 502 })
  }

  return Response.json({ ok: true })
}
