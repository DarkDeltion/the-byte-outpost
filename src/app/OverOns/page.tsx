import type { Metadata } from 'next'
import Link from 'next/link'
import { Inter } from 'next/font/google'

import Navbar from '../../components/navbar'
import Footer from '../../components/footer'
import ValueItem from '../../components/over-ons/value-item'
import TeamItem from '../../components/over-ons/team-item'
import { getPageMetadata } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = getPageMetadata({
  title: 'Over ons en onze service',
  description:
    'Maak kennis met The Byte Outpost. Wij maken betrouwbare en functionele elektronica toegankelijk voor een eerlijke prijs.',
  path: '/over-ons',
})

export default function OverOns() {
  return (
    <div
      id="main"
      className={`
      ${inter.className} min-h-screen bg-[#121218] leading-[normal] text-white
      `}
    >
      <Navbar
        activePage="over-ons"
        brandName="the byte outpost"
      />

      <main id="Content" className="w-full">
        {/* Header */}
        <section className="w-full border-b border-[#171717]">
          <div
            className="
            mx-auto w-full max-w-360 p-5
            sm:px-6
            md:px-8
            lg:px-10 lg:py-6
            "
          >
            <h1
              className="
              text-[28px] font-extrabold
              lg:text-[32px]
              "
            >
              <span className="lg:hidden">Over The Byte Outpost</span>
              <span className="hidden lg:inline">Over the byte outpost</span>
            </h1>
          </div>
        </section>

        {/* History */}
        <section
          id="Content-History"
          className="
          mx-auto flex w-full max-w-360 flex-col gap-4 p-5
          sm:px-6
          md:px-8
          lg:p-10
          "
        >
          <h2
            className="
            text-[20px] font-extrabold
            lg:text-[22px]
            "
          >
            Onze Historie &amp; Missie
          </h2>

          <p className="text-[16px] opacity-80">
            The Byte Outpost is gestart in 2018. Ons doel is simpel. We willen
            goede elektronica bieden voor een eerlijke prijs. We leggen uit wat
            een apparaat kan en wat het kost. Zo kun je rustig kijken en kiezen.
            Je hoeft geen expert te zijn.
          </p>

          <p className="text-[16px] opacity-80">
            The Byte Outpost richt zich op apparaten voor thuis, school en werk.
            In ons aanbod staan telefoons, tablets, laptops en computers. We
            willen dat je snel een model vindt dat past bij jouw dag. Daarom
            staan de prijs en de bekende punten bij elk product.
          </p>

          <h2 className="text-[20px] font-extrabold lg:text-[22px]">
            Een keuze die bij je past
          </h2>
          <p className="text-[16px] opacity-80">
            Iedereen gebruikt elektronica op een andere manier. Misschien zoek
            je een telefoon voor foto&apos;s en contact met familie. Of een
            laptop voor lessen, werk of vrije tijd. Een tablet kan handig zijn
            om te lezen en video&apos;s te kijken. Bedenk eerst wat je met een
            apparaat wilt doen. Kijk daarna naar de kenmerken die daarbij
            passen, zoals opslag, werkgeheugen en schermformaat.
          </p>

          <h2 className="text-[20px] font-extrabold lg:text-[22px]">
            Duidelijke informatie en hulp
          </h2>
          <p className="text-[16px] opacity-80">
            Op de productpagina kun je modellen en prijzen bekijken. Gebruik de
            filters om te zoeken op merk, soort apparaat of prijs. Lees de
            productkenmerken goed door. Zo weet je beter welke punten je met
            elkaar wilt vergelijken. Kom je er niet uit? Onze klantenservice
            helpt je graag. Stuur je vraag via de{' '}
            <Link className="text-[#a1a5ff] underline hover:text-white" href="/contact">
              contactpagina
            </Link>
            .
          </p>

          <h2 className="text-[20px] font-extrabold lg:text-[22px]">
            Service na je keuze
          </h2>
          <p className="text-[16px] opacity-80">
            Ook na het kiezen van een product kun je op ons rekenen. Bestellingen
            boven €50 worden gratis verzonden. Op het assortiment geldt twee
            jaar garantie. Heb je een vraag? Onze klantenservice streeft ernaar
            om binnen 24 uur te antwoorden. De voorwaarden en productgegevens
            helpen je om vooraf te weten wat je kunt verwachten.
          </p>
        </section>

        {/* Values */}
        <section
          id="Content-Values"
          aria-label="Onze voordelen"
          className="
          mx-auto w-full max-w-360 p-5
          sm:px-6
          md:px-8
          lg:p-10
          "
        >
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-5">
            <ValueItem
              title="Gratis Verzending"
              description="Voor alle bestellingen boven de €50."
              image="/images/icons/truck.webp"
            />

            <ValueItem
              title="2 Jaar Garantie"
              description="Standaard garantie op het gehele assortiment."
              image="/images/icons/shield-check.webp"
            />

            <ValueItem
              title="Klantenservice"
              description="Antwoord binnen 24 uur op al uw vragen."
              image="/images/icons/headset.webp"
            />
          </div>
        </section>

        {/* Team */}
        <section
          id="Content-Team"
          className="
          mx-auto flex w-full max-w-360 flex-col gap-4 p-5
          sm:px-6
          md:px-8
          lg:gap-6 lg:p-10
          "
        >
          <h2
            className="
            text-[20px] font-extrabold
            lg:text-[22px]
            "
          >
            Ons Team
          </h2>
          <p className="text-[16px] opacity-80">
            Ons team bestaat uit mensen met verschillende taken. Johan Bakker
            is de oprichter. Lieke de Jong werkt bij de klantenservice. Mark van
            Dijk is technisch adviseur. Samen bieden zij duidelijke informatie
            en hulp bij vragen.
          </p>

          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-5">
            <TeamItem
              name="Johan Bakker"
              role="Oprichter"
              image="/images/team/johan-bakker.webp"
            />
            <TeamItem
              name="Lieke de Jong"
              role="Klantenservice"
              image="/images/team/lieke-de-jong.webp"
            />
            <TeamItem
              name="Mark van Dijk"
              role="Technisch Adviseur"
              image="/images/team/mark-van-dijk.webp"
            />
          </div>
        </section>
      </main>

      <Footer email="info@byteoutpost.nl" copyrightName="the byte outpost" />
    </div>
  )
}
