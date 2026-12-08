import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../../components/navbar'
import Footer from '../../components/footer'
import ProductCatalog from '../../components/producten/product-catalog'
import products from '../../data/products.json'
import { getPageMetadata } from '@/lib/seo'

export const metadata: Metadata = getPageMetadata({
  title: 'Elektronica kopen | Producten voor je winkelwagen',
  description:
    'Bekijk telefoons, tablets, laptops en computers. Vergelijk prijs en eigenschappen en kies elektronica voor je winkelwagen.',
  path: '/producten',
})

export default function Producten() {
  return (
    <div
      id="main"
      className="
      min-h-screen bg-[#121218] text-white
      "
    >
      <Navbar activePage="producten" />

      <main className="w-full">
        <section
          id="Content-Header"
          className="
          mx-auto w-full max-w-360 px-4 pt-6
          sm:px-6 sm:pt-8
          md:px-8 md:pt-10
          lg:px-10
          "
        >
          <h1
            className="
            text-[28px] font-extrabold
            sm:text-[30px]
            md:text-[32px]
            lg:text-[32px]
            "
          >
            Producten voor je winkelwagen
          </h1>
        </section>

        <section
          id="Content-Products"
          className="
          mx-auto grid w-full max-w-360 grid-cols-1 items-start gap-6 px-4 py-6
          sm:gap-8 sm:px-6 sm:py-8
          md:grid-cols-[220px_minmax(0,1fr)] md:gap-8 md:px-8 md:py-10
          lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 lg:px-10
          "
        >
          <ProductCatalog products={products} />
        </section>

        <section className="mx-auto flex w-full max-w-360 flex-col gap-4 px-4 pb-8 sm:px-6 md:px-8 lg:px-10">
          <div className="max-w-240 space-y-3 text-[15px] leading-6 text-white/70">
            <h2 className="text-[20px] font-bold text-white">
              Elektronica voor jouw situatie
            </h2>
            <p>
              Zoek je een apparaat voor thuis, studie, werk of gaming? In onze
              catalogus vind je telefoons, tablets, laptops en computers van
              verschillende merken en in uiteenlopende prijsklassen. Bekijk per
              product de prijs en de beschikbare specificaties om te bepalen
              welk model past bij wat je nodig hebt.
            </p>
            <h2 className="text-[20px] font-bold text-white">
              Kies elektronica die bij je gebruik past
            </h2>
            <p>
              Bepaal eerst waarvoor je het apparaat het vaakst gebruikt. Een
              telefoon neem je overal mee naartoe; bij een tablet spelen
              schermformaat en opslagruimte vaak een rol. Voor studie of werk is
              het handig om te letten op werkgeheugen, processor en de
              hoeveelheid opslag. Zoek je een computer voor gaming of zwaardere
              programma&apos;s, vergelijk dan de vermelde specificaties en kijk
              of die aansluiten op de software die je gebruikt. De productkaarten
              tonen per model de beschikbare productinformatie, zodat je
              verschillende opties kunt afwegen voordat je een keuze maakt.
            </p>
            <h2 className="text-[20px] font-bold text-white">
              Producten zoeken en vergelijken
            </h2>
            <p>
              Verfijn het aanbod op categorie, merk en prijs, of sorteer de
              producten op naam en prijs. Let bij het vergelijken op eigenschappen
              zoals opslagruimte, werkgeheugen, processor en schermformaat wanneer
              deze bij een product vermeld staan. Bedenk waarvoor je het apparaat
              vooral gebruikt en controleer de productgegevens voordat je kiest.
              Heb je een vraag? Bekijk dan onze{' '}
              <Link className="text-[#a1a5ff] underline hover:text-white" href="/contact">
                contactpagina
              </Link>
              .
            </p>
            <h2 className="text-[20px] font-bold text-white">
              Filter op categorie, merk en prijs
            </h2>
            <p>
              Gebruik de filters om het aanbod overzichtelijker te maken. Kies
              een categorie wanneer je al weet welk type apparaat je zoekt,
              selecteer een merk om modellen van dat merk te bekijken, of stel
              een prijsbereik in dat bij je budget past. Je kunt meerdere
              categorieën of merken combineren en de filters op ieder moment
              wissen om weer het volledige assortiment te zien. Op kleinere
              schermen open je de filters via de filterknop; het aantal
              geselecteerde filters wordt daar weergegeven.
            </p>
            <h2 className="text-[20px] font-bold text-white">
              Vergelijk rustig voordat je kiest
            </h2>
            <p>
              Sorteer de producten op naam of prijs om modellen makkelijker
              naast elkaar te bekijken. De getoonde bedragen en kenmerken zijn
              bedoeld om je te helpen een eerste selectie te maken. Controleer
              daarom altijd de informatie op de productkaart en bedenk welke
              eigenschappen voor jouw situatie belangrijk zijn. Let bijvoorbeeld
              op opslag bij het bewaren van foto&apos;s en bestanden, op
              werkgeheugen bij het gebruik van meerdere programma&apos;s en op
              schermformaat wanneer je veel leest of onderweg werkt. Zo vind je
              gerichter elektronica die je aan je winkelwagen wilt toevoegen.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
