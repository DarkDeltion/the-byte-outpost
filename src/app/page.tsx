import Image from 'next/image'
import Link from 'next/link'
import { getPageMetadata } from '@/lib/seo'

import Navbar from '../components/navbar'
import Footer from '../components/footer'
import CategoryItem from '../components/homepage/catergorie-item'
import UitgelichtItem from '../components/homepage/Uitgelicht-item'

export const metadata = getPageMetadata({
  title: 'Bekijk elektronica',
  description:
    'Ontdek telefoons, tablets, laptops en computers bij The Byte Outpost. Betrouwbare elektronica voor thuis, werk en gaming.',
  path: '/',
})

export default function Home() {
  return (
    <div
      id="main"
      className="
      min-h-screen bg-[#121218] text-white
      "
    >
      <Navbar />

      <main className="w-full">
        {/* Header */}
        <section
          id="Header"
          className="
          mx-auto flex w-full max-w-360 flex-col gap-5 px-4 py-6
          sm:gap-6 sm:px-6 sm:py-8
          md:grid md:grid-cols-2 md:items-center md:gap-8 md:px-8 md:py-10
          lg:grid-cols-[720px_1fr] lg:gap-10 lg:px-10
          "
        >
          <div
            id="Header-text"
            className="
            flex w-full flex-col gap-4
            sm:gap-5
            md:gap-5
            lg:gap-6
            "
          >
            <h1
              className="
              text-[36px] leading-10 font-extrabold
              sm:text-[40px] sm:leading-11
              md:text-[44px] md:leading-13
              lg:text-[48px] lg:leading-14.5
              "
            >
              Bekijk onze elektronica
            </h1>

            <p
              className="
              w-full text-[16px] leading-6 text-white opacity-70
              sm:max-w-xl
              md:max-w-full
              lg:max-w-180
              "
            >
              De beste elektronica voor de beste prijs. Plain, basic en
              functioneel, zonder onnodige opsmuk. Direct geleverd uit eigen
              voorraad.
            </p>

            <Link
              href="/producten"
              className="
              flex w-full items-center justify-center bg-[#5e6ad2] px-6 py-4 text-[16px] font-bold text-white transition hover:bg-[#707dea]
              sm:w-fit
              md:w-fit
              lg:w-fit
              "
            >
              Bekijk Producten
            </Link>
          </div>

          <div
            className="
            relative h-55 w-full overflow-hidden bg-[#1e1e28]
            sm:h-65
            md:h-72
            lg:h-85
            "
          >
            <Image
              src="/images/home/electronics.webp"
              alt="Laptop op een bureau"
              title="Laptop op een bureau voor thuis, studie of werk"
              width={1200}
              height={680}
              priority
              sizes="(max-width: 767px) 100vw, 600px"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Categories */}
        <section
          id="Content-Categories"
          className="
          mx-auto flex w-full max-w-360 flex-col gap-4 px-4 py-6
          sm:gap-5 sm:px-6 sm:py-8
          md:gap-5 md:px-8 md:py-10
          lg:gap-6 lg:px-10
          "
        >
          <h2
            className="
            text-[24px] font-extrabold
            sm:text-[24px]
            md:text-[24px]
            lg:text-[24px]
            "
          >
            Categorieën
          </h2>

          <div
            id="Categories"
            className="
            grid grid-cols-2 gap-3
            sm:grid-cols-2 sm:gap-4
            md:grid-cols-2 md:gap-5
            lg:grid-cols-4 lg:gap-5
            "
          >
            <CategoryItem
              products_aantal={120}
              products_name="Telefoons"
              products_image="/images/products/samsung-galaxy-s24.webp"
            />

            <CategoryItem
              products_aantal={85}
              products_name="Tablets"
              products_image="/images/products/galaxy-tab-s9.webp"
            />

            <CategoryItem
              products_aantal={150}
              products_name="Laptops"
              products_image="/images/products/macbook-air-m3.webp"
            />

            <CategoryItem
              products_aantal={95}
              products_name="Computers"
              products_image="/images/products/hp-omen-25l.webp"
            />
          </div>
        </section>

        {/* Featured */}
        <section
          id="Content-Uitgelicht"
          className="
          mx-auto flex w-full max-w-360 flex-col gap-4 px-4 py-6
          sm:gap-5 sm:px-6 sm:py-8
          md:gap-5 md:px-8 md:py-10
          lg:gap-6 lg:px-10
          "
        >
          <h2
            className="
            text-[24px] font-extrabold
            sm:text-[24px]
            md:text-[24px]
            lg:text-[24px]
            "
          >
            Uitgelichte producten
          </h2>

          <div
            id="Uitgelicht"
            className="
            grid grid-cols-1 gap-3
            sm:grid-cols-2 sm:gap-4
            md:grid-cols-2 md:gap-5
            lg:grid-cols-4 lg:gap-5
            "
          >
            <UitgelichtItem
              products_name="MacBook Air M3"
              product_details="13.6 inch Retina · 8GB · 256GB SSD"
              product_price="€1.299"
              product_image="/images/products/macbook-air-m3.webp"
            />

            <UitgelichtItem
              products_name="Samsung Galaxy S24"
              product_details="6.2 inch AMOLED · 128GB"
              product_price="€899"
              product_image="/images/products/samsung-galaxy-s24.webp"
            />

            <UitgelichtItem
              products_name='iPad Pro 13"'
              product_details="Apple M4 chip · Ultra Retina XDR"
              product_price="€1.199"
              product_image="/images/products/ipad-pro-m4-white.webp"
            />

            <UitgelichtItem
              products_name="Gaming PC Elite"
              product_details="RTX 4080 · Intel i9 · 32GB RAM"
              product_price="€2.499"
              product_image="/images/products/gaming-pc-elite.webp"
            />
          </div>
        </section>

        <section
          id="Content-Intro"
          className="
          mx-auto flex w-full max-w-360 flex-col gap-4 px-4 py-6
          sm:gap-5 sm:px-6 sm:py-8
          md:px-8 md:py-10
          lg:px-10
          "
        >
          <h2 className="text-[24px] font-extrabold">Elektronica voor elke dag</h2>
          <div className="flex max-w-240 flex-col gap-4 text-[16px] leading-6 text-white opacity-70">
            <p>
              Bij The Byte Outpost vind je betrouwbare elektronica voor thuis,
              studie, werk en gaming. We selecteren telefoons, tablets, laptops
              en computers op gebruiksgemak, prestaties en een eerlijke prijs.
              Zo kies je snel een product dat past bij jouw dagelijkse behoeften.
            </p>
            <p>
              Zoek je een snelle laptop voor je werk, een tablet voor onderweg
              of een krachtige computer voor gaming? Bekijk onze categorieën en
              uitgelichte producten en ontdek wat bij jou past. We leveren
              rechtstreeks uit eigen voorraad en helpen je graag verder bij
              vragen.
            </p>
          </div>
        </section>

        <section
          id="Content-Service"
          className="
          mx-auto flex w-full max-w-360 flex-col gap-4 px-4 py-6
          sm:gap-5 sm:px-6 sm:py-8
          md:px-8 md:py-10
          lg:px-10
          "
        >
          <h2 className="text-[24px] font-extrabold">Een betrouwbare keuze</h2>
          <div className="flex max-w-240 flex-col gap-4 text-[16px] leading-6 text-white opacity-70">
            <p>
              Een goed elektronisch apparaat moet betrouwbaar werken en lang
              meegaan. Daarom letten we op duidelijke productspecificaties,
              praktische functies en een goede balans tussen prijs en kwaliteit.
              Onze productinformatie helpt je om verschillende modellen snel met
              elkaar te vergelijken voordat je een keuze maakt.
            </p>
            <p>
              Van een smartphone voor communicatie en entertainment tot een
              laptop voor studie of werk: je vindt de belangrijkste informatie
              overzichtelijk bij elkaar. Heb je hulp nodig bij het kiezen van
              een product? Neem dan contact met ons op. Ons team denkt graag mee
              over een oplossing die past bij jouw gebruik en budget.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
