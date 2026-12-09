import Link from 'next/link'
import Navbar from '../../components/navbar'
import Footer from '../../components/footer'
import ContactForm from '../../components/contact/contact-form'
import { getPageMetadata } from '@/lib/seo'

export const metadata = getPageMetadata({
  title: 'Contact',
  description:
    'Neem contact op met The Byte Outpost voor vragen over elektronica, bestellingen, levering en retourneren.',
  path: '/contact',
})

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

const address = 'Revelingseweg 4, 8191 KR Wapenveld'
const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

export default function Contact() {
  return (
    <div id="main" className="min-h-screen bg-[#121218] text-white">
      <Navbar activePage="contact" />

      <main className="w-full">
        <section id="Content-Header" className="mx-auto w-full max-w-360 px-4 pt-6 sm:px-6 sm:pt-8 md:px-8 md:pt-10 lg:px-10">
          <h1 className="text-[28px] font-extrabold sm:text-[30px] md:text-[32px] lg:text-[32px]">Neem Contact Op</h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-6 text-white/75">
            Heb je een vraag over een product, een bestelling of onze service?
            Stuur ons een bericht via het contactformulier of gebruik de
            contactgegevens op deze pagina. Kies het onderwerp dat het beste bij
            je vraag past en beschrijf duidelijk waarmee we je kunnen helpen.
            We streven ernaar om binnen 24 uur te reageren. Ons team helpt je
            graag met informatie, zodat je weet wat de volgende stap is.
          </p>
        </section>

        <section
          id="Content-Contact"
          className="mx-auto grid w-full max-w-360 grid-cols-1 items-start gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10 lg:px-10"
        >
          <div className="bg-[#1e1e28] p-5 sm:p-6">
            <h2 className="mb-5 text-[20px] font-extrabold lg:text-[22px]">Contactformulier</h2>
            <ContactForm />
          </div>

          <div className="bg-[#1e1e28] p-5 sm:p-6">
            <h2 className="mb-5 text-[20px] font-extrabold lg:text-[22px]">Bedrijfsgegevens</h2>

            <dl className="flex flex-col gap-4 text-[14px] leading-5 text-white opacity-80">
              <ContactDetail label="Adres">{address}</ContactDetail>
              <ContactDetail label="E-mail">info@byteoutpost.nl</ContactDetail>
              <ContactDetail label="Telefoon">012-345678</ContactDetail>
              <ContactDetail label="Openingstijden">Ma-Vr 09:00-18:00, Za 10:00-16:00, Zo gesloten</ContactDetail>
            </dl>

            <div className="mt-8 mb-3 flex items-center justify-between gap-4">
              <h3 className="text-[16px] font-bold">Locatie kaart</h3>
              <a
                href={mapsLink}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[#a1a5ff] transition hover:text-white"
              >
                Open in Google Maps
              </a>
            </div>
            <iframe
              title={`Google Maps locatie van ${address}`}
              src={mapUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0"
            />
          </div>
        </section>

        <section className="mx-auto w-full max-w-360 px-4 pb-6 sm:px-6 md:px-8 lg:px-10">
          <div className="max-w-4xl space-y-3 text-[15px] leading-6 text-white/75">
            <h2 className="text-[20px] font-extrabold text-white">
              Zo werkt contact opnemen
            </h2>
            <p>
              Vul je naam en e-mailadres in, kies een onderwerp en schrijf je
              vraag in het berichtveld. Een telefoonnummer is niet verplicht.
              Controleer je e-mailadres voordat je het formulier verstuurt,
              zodat onze reactie je bereikt. Na verzending zie je een melding
              op de pagina en ontvang je een bevestiging per e-mail. Lukt
              versturen niet? Probeer het later nog eens of neem contact op via
              de gegevens hiernaast.
            </p>
          </div>
        </section>

        <section id="Content-FAQ" className="mx-auto flex w-full max-w-360 flex-col gap-4 px-4 pb-6 sm:gap-5 sm:px-6 sm:pb-8 md:px-8 md:pb-10 lg:px-10">
          <h2 className="text-[20px] font-extrabold lg:text-[22px]">Veelgestelde Vragen</h2>

          <div className="grid gap-3">
            {faqs.map((faq) => (
              <article key={faq.question} className="bg-[#1e1e28] p-4">
                <h3 className="text-[16px] font-bold">Q: {faq.question}</h3>
                <p className="mt-1 text-[14px] opacity-70">A: {faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-360 flex-col gap-4 px-4 pb-8 sm:px-6 md:px-8 md:pb-10 lg:px-10">
          <h2 className="text-[20px] font-extrabold lg:text-[22px]">
            Waar kunnen we je mee helpen?
          </h2>
          <p className="max-w-4xl text-[15px] leading-6 text-white/75">
            Voor een vraag over een bestelling kies je in het formulier
            &quot;Vraag over bestelling&quot;. Zet in je bericht je naam en,
            als je die bij de hand hebt, het bestelnummer. Deel geen
            betaalgegevens of wachtwoorden. Heb je advies nodig over een
            apparaat? Kies dan &quot;Vraag over product&quot; en noem de naam
            van het product. Vertel ook waarvoor je het wilt gebruiken. Dan
            kunnen we gerichter reageren. Je kunt ons bijvoorbeeld vragen over
            de kenmerken die op de productpagina staan. Bekijk alvast ons{' '}
            <Link className="text-[#a1a5ff] underline hover:text-white" href="/producten">
              productaanbod
            </Link>
            .
          </p>
          <p className="max-w-4xl text-[15px] leading-6 text-white/75">
            Ook met vragen over levering of retourneren kun je contact opnemen.
            Bekijk eerst de antwoorden hierboven; daar vind je informatie over
            levertijd en de retourtermijn. Is jouw vraag anders, kies dan
            &quot;Overig&quot; en leg kort uit wat er aan de hand is. Je kunt
            het formulier op elk moment versturen. We sturen een bevestiging
            naar het e-mailadres dat je invult. Reageren we niet binnen 24 uur?
            Neem dan tijdens onze openingstijden telefonisch contact met ons
            op. We verkopen alleen online en hebben geen fysieke winkel.
          </p>
        </section>
      </main>

      <Footer email="info@byteoutpost.nl" copyrightName="the byte outpost" />
    </div>
  )
}

function ContactDetail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-bold text-white opacity-100">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
