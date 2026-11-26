'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'

type FormStatus = {
  type: 'success' | 'error'
  title: string
  message: string
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<FormStatus | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setIsSubmitting(true)
    setStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: new FormData(form),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(result?.error ?? 'Uw bericht kon niet worden verzonden.')
      }

      form.reset()
      setStatus({
        type: 'success',
        title: 'Bericht verzonden',
        message: 'Bedankt voor uw bericht. Een van onze medewerkers neemt zo snel mogelijk contact met u op.',
      })
    } catch (error) {
      setStatus({
        type: 'error',
        title: 'Verzenden mislukt',
        message: error instanceof Error ? error.message : 'Uw bericht kon niet worden verzonden. Probeer het later opnieuw.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field label="Naam" htmlFor="name">
          <input id="name" name="name" type="text" placeholder="Uw volledige naam" required className="contact-input" />
        </Field>

        <Field label="E-mailadres" htmlFor="email">
          <input id="email" name="email" type="email" placeholder="naam@domein.nl" required className="contact-input" />
        </Field>

        <Field label="Telefoonnummer" htmlFor="phone">
          <input id="phone" name="phone" type="tel" placeholder="06-12345678" className="contact-input" />
        </Field>

        <Field label="Onderwerp" htmlFor="subject">
          <select id="subject" name="subject" defaultValue="" required className="contact-input">
            <option value="" disabled>Kies een onderwerp...</option>
            <option value="order">Vraag over bestelling</option>
            <option value="product">Vraag over product</option>
            <option value="other">Overig</option>
          </select>
        </Field>

        <Field label="Bericht" htmlFor="message">
          <textarea id="message" name="message" placeholder="Typ hier uw bericht..." required className="contact-input min-h-36 resize-none" />
        </Field>

        <button type="submit" disabled={isSubmitting} className="min-h-11 bg-[#5e6ad2] px-4 py-3 text-[14px] font-bold text-white transition hover:bg-[#707dea] disabled:cursor-wait disabled:opacity-70">
          {isSubmitting ? 'Verzenden...' : 'Verstuur Bericht'}
        </button>
      </form>

      {status && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-status-title"
            className="w-full max-w-md bg-[#1e1e28] p-6 text-white shadow-2xl"
          >
            <div className={`mb-4 flex h-10 w-10 items-center justify-center text-xl font-bold ${status.type === 'success' ? 'bg-[#5e6ad2]' : 'bg-red-700'}`} aria-hidden="true">
              {status.type === 'success' ? '✓' : '!'}
            </div>
            <h2 id="contact-status-title" className="text-[20px] font-extrabold">{status.title}</h2>
            <p className="mt-2 text-[14px] leading-6 text-white opacity-80">{status.message}</p>
            <button type="button" onClick={() => setStatus(null)} className="mt-6 min-h-11 bg-[#5e6ad2] px-5 py-3 text-[14px] font-bold transition hover:bg-[#707dea]">
              Sluiten
            </button>
          </div>
        </div>
      )}
    </>
  )
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-2 text-[14px] font-bold text-white">
      {label}
      {children}
    </label>
  )
}
