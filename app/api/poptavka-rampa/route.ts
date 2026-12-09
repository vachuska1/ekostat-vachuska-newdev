import { createHash } from "node:crypto"
import { isIP } from "node:net"
import { NextResponse } from "next/server"
import { rampInquirySchema } from "@/lib/ramp-inquiry"

const fixedSubject = "Poptávka – variabilní modulární rampa"
const unavailable = "Online formulář je dočasně nedostupný. Napište nám prosím na vachuska@ekostat.cz."

function reply(status: number, message: string, headers?: HeadersInit) {
  return NextResponse.json({ message }, { status, headers })
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  const host = request.headers.get("host")
  const fetchSite = request.headers.get("sec-fetch-site")
  if (fetchSite === "cross-site" || (origin && origin !== `https://${host}` && origin !== `http://${host}`)) {
    return reply(403, "Požadavek přišel z nepovoleného zdroje.")
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json" || !request.body) {
    return reply(400, "Formulář má neplatný formát.")
  }

  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let input: unknown
  try {
    let size = 0
    let body = ""
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 24_000) {
        await reader.cancel()
        return reply(413, "Zpráva je příliš dlouhá.")
      }
      body += decoder.decode(value, { stream: true })
    }
    input = JSON.parse(body + decoder.decode())
  } catch {
    return reply(400, "Formulář má neplatný formát.")
  }

  const parsed = rampInquirySchema.safeParse(input)
  if (!parsed.success) return reply(400, "Zkontrolujte prosím vyplněné údaje a souhlas.")

  const { RESEND_API_KEY, RAMP_MAIL_FROM, RAMP_MAIL_TO, RAMP_PRIVACY_POLICY_URL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, VERCEL } = process.env
  if (!RESEND_API_KEY || !RAMP_MAIL_FROM || !RAMP_MAIL_TO || !RAMP_PRIVACY_POLICY_URL || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) return reply(503, unavailable)
  const ip = VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for")?.trim() : "127.0.0.1"
  if (!ip || !isIP(ip)) return reply(503, unavailable)
  const bucket = createHash("sha256").update(UPSTASH_REDIS_REST_TOKEN).update(ip).digest("hex")

  try {
    const rate = await fetch(UPSTASH_REDIS_REST_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${UPSTASH_REDIS_REST_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],900) end; return n", 1, `ekostat:rampa:${bucket}`]),
      signal: AbortSignal.timeout(6000),
    })
    if (!rate.ok) return reply(503, unavailable)
    const { result } = await rate.json()
    if (typeof result !== "number") return reply(503, unavailable)
    if (result > 5) return reply(429, "Příliš mnoho pokusů. Zkuste to prosím za 15 minut.", { "Retry-After": "900" })

    const { name, email, subject, message, company, phone, location, bays } = parsed.data
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: RAMP_MAIL_FROM,
        to: [RAMP_MAIL_TO],
        reply_to: email,
        subject: fixedSubject,
        text: [
          `Jméno: ${name}`, `E-mail: ${email}`, `Předmět: ${subject}`,
          company && `Obec nebo společnost: ${company}`, phone && `Telefon: ${phone}`,
          location && `Místo realizace: ${location}`, bays && `Počet stání: ${bays}`,
          "Souhlas se zpracováním osobních údajů: ano", "", message,
        ].filter((line) => line !== undefined).join("\n"),
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!sent.ok) return reply(502, "Poptávku se nepodařilo odeslat. Zkuste to později nebo nám napište e-mailem.")
    const receipt = await sent.json()
    if (typeof receipt.id !== "string") return reply(502, unavailable)
    return reply(200, "Děkujeme. Vaše poptávka byla odeslána.")
  } catch {
    return reply(503, unavailable)
  }
}
