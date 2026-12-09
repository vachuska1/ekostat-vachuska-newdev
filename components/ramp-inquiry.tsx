"use client"

import { useState, type FormEvent } from "react"
import { rampInquirySchema } from "@/lib/ramp-inquiry"

const fields = [
  { name: "name", label: "Jméno a příjmení", autoComplete: "name", maxLength: 120, required: true },
  { name: "email", label: "E-mail", autoComplete: "email", type: "email", maxLength: 254, required: true },
  { name: "subject", label: "Předmět", maxLength: 160, required: true },
  { name: "company", label: "Obec nebo společnost", autoComplete: "organization", maxLength: 160 },
  { name: "phone", label: "Telefon", autoComplete: "tel", type: "tel", maxLength: 40 },
  { name: "location", label: "Místo plánované realizace", maxLength: 160 },
  { name: "bays", label: "Předpokládaný počet kontejnerových stání", type: "number", min: 1, max: 9999 },
]
const inputClass = "w-full rounded-lg border border-border bg-white px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-primary"

export default function RampInquiry({ policyUrl, available }: { policyUrl?: string; available: boolean }) {
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!available || pending) return
    const form = event.currentTarget
    const values = rampInquirySchema.safeParse(Object.fromEntries(new FormData(form)))
    if (!values.success) {
      setStatus({ ok: false, message: "Zkontrolujte prosím kontaktní údaje, předmět, zprávu a souhlas." })
      return
    }
    setPending(true)
    setStatus(null)
    try {
      const response = await fetch("/api/poptavka-rampa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values.data),
      })
      const data = await response.json()
      setStatus({ ok: response.ok, message: data.message })
      if (response.ok) form.reset()
    } catch {
      setStatus({ ok: false, message: "Poptávku se nepodařilo odeslat. Zkuste to znovu nebo nám napište e-mailem." })
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} className="max-w-4xl rounded-2xl border border-border bg-accent p-5 sm:p-8">
      {!available && <p className="mb-5 rounded-lg bg-white p-4">Online formulář zatím nepřijímá poptávky. Napište nám na <a href="mailto:vachuska@ekostat.cz?subject=Popt%C3%A1vka%20%E2%80%93%20variabiln%C3%AD%20modul%C3%A1rn%C3%AD%20rampa" className="font-semibold text-primary underline">vachuska@ekostat.cz</a>.</p>}
      <fieldset disabled={!available || pending} className="min-w-0">
        <p className="mb-4 text-sm">Pole označená hvězdičkou jsou povinná.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(({ label, name, ...props }) => (
            <label key={name} className="grid content-start gap-1 font-medium">{label}{props.required && " *"}
              <input name={name} className={inputClass} defaultValue={name === "subject" ? "Poptávka – variabilní modulární rampa" : undefined} {...props} />
            </label>
          ))}
        </div>
        <label className="mt-4 grid gap-1 font-medium">Zpráva *<textarea name="message" rows={5} required minLength={2} maxLength={4000} className={inputClass} /></label>
        <div aria-hidden="true" className="hidden"><label>Web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="mt-4 flex items-start gap-3">
          <input type="checkbox" name="consent" id="rampa-souhlas" className="mt-1 size-4 shrink-0" required />
          <div><label htmlFor="rampa-souhlas">Souhlasím se zpracováním osobních údajů pro vyřízení poptávky. *</label>{" "}
            {policyUrl && <a href={policyUrl} className="font-semibold text-primary underline">Zásady zpracování osobních údajů</a>}
          </div>
        </div>
        <button type="submit" className="action action-green mt-5 disabled:cursor-not-allowed disabled:opacity-60">{pending ? "Odesílám…" : "Odeslat poptávku"}</button>
      </fieldset>
      {status && <p role={status.ok ? "status" : "alert"} className={`mt-4 font-medium ${status.ok ? "text-primary" : "text-red-800"}`}>{status.message}</p>}
    </form>
  )
}
