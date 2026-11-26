import Navbar from '../../components/navbar'
import ContactFooter from '../../components/contact/contact-footer'
import ContactForm from '../../components/contact/contact-form'

const faqs = [
  {
    question: 'Hoe lang duurt de levering?',
    answer: 'Bestellingen die voor 22:00 geplaatst zijn, worden de volgende werkdag geleverd.',
  },
  {
    question: 'Kan ik mijn bestelling retourneren?',
    answer: 'Ja, u kunt elk product binnen 14 dagen na ontvangst kosteloos retourneren.',
  },
  {
    question: 'Welke betaalmethoden accepteren jullie?',
    answer: 'Wij accepteren iDEAL, Creditcard (Visa/Mastercard) en Bancontact.',
  },
  {
    question: 'Hebben jullie een fysieke winkel?',
    answer: 'Nee, wij verkopen uitsluitend online om de prijzen zo laag mogelijk te houden.',
  },
]

export default function Contact() {
  return (
    <div id="main" className="min-h-screen bg-[#1c1c1c] text-white">
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] overflow-hidden bg-[#111116]">
        <Navbar activePage="contact" brandName="TechWinkel" logoSrc={null} compact />

        <main>
          <section className="px-2 pb-3 pt-3 sm:px-5 sm:pb-4 sm:pt-4">
            <h1 className="text-[14px] font-extrabold sm:text-[16px]">Neem Contact Op</h1>
          </section>

          <section className="border-2 border-[#009dff] p-[8px] sm:p-[18px]">
            <div className="grid gap-2 sm:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] sm:gap-[18px]">
              <div className="border border-dotted border-[#008bd9] p-2 sm:p-[15px]">
                <h2 className="mb-2 text-[10px] font-extrabold">Contactformulier</h2>
                <ContactForm />
              </div>

              <div className="border border-dotted border-[#008bd9] bg-[#1e1e28] p-2 sm:min-h-[291px] sm:p-[15px]">
                <h2 className="mb-2 text-[10px] font-extrabold">Bedrijfsgegevens</h2>

                <div className="space-y-2 text-[7px] leading-[1.25]">
                  <ContactDetail label="Adres">Revelingseweg 4, 8191 KR Wapenveld</ContactDetail>
                  <ContactDetail label="E-mail">info@byteoutpost.nl</ContactDetail>
                  <ContactDetail label="Telefoon">012-345678</ContactDetail>
                  <ContactDetail label="Openingstijden">Ma-Vr 09:00-18:00, Za 10:00-16:00, Zo gesloten</ContactDetail>
                </div>

                <h3 className="mt-4 text-[7px] font-bold">Locatie kaart</h3>
                <div aria-label="Kaartlocatie" className="mt-1 h-[66px] bg-[#121218] sm:h-[115px]" />
              </div>
            </div>
          </section>

          <section className="px-2 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-4">
            <h2 className="mb-2 text-[12px] font-extrabold sm:text-[12px]">Veelgestelde Vragen</h2>
            <div className="grid gap-1.5">
              {faqs.map((faq) => (
                <article key={faq.question} className="bg-[#1e1e28] px-2 py-2 text-[7px] leading-[1.35]">
                  <h3 className="font-bold">Q: {faq.question}</h3>
                  <p className="opacity-70">A: {faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        </main>

        <ContactFooter />
      </div>
    </div>
  )
}

function ContactDetail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
