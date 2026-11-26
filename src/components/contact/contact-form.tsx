export default function ContactForm() {
  return (
    <form action="/api/contact" method="post" className="flex flex-col gap-5">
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

      <button type="submit" className="min-h-11 bg-[#5e6ad2] px-4 py-3 text-[14px] font-bold text-white transition hover:bg-[#707dea]">
        Verstuur Bericht
      </button>
    </form>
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
