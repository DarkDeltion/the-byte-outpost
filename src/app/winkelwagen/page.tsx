import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../../components/navbar'
import Footer from '../../components/footer'
import { getPageMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  ...getPageMetadata({
    title: 'Winkelwagen',
    description:
      'Je winkelwagen is leeg. Bekijk telefoons, tablets, laptops en computers, vergelijk prijzen en productkenmerken en vind elektronica voor thuis, studie of werk.',
    path: '/winkelwagen',
  }),
  robots: { index: false, follow: true },
}

export default function Winkelwagen() {
  return (
    <div className="flex min-h-screen flex-col bg-[#121218] text-white">
      <Navbar />
      <main className="mx-auto flex w-full max-w-360 flex-1 flex-col px-4 py-10 sm:px-6 md:px-8 lg:px-10">
        <h1 className="text-[28px] font-extrabold sm:text-[30px] md:text-[32px]">
          Je winkelwagen
        </h1>
        <section
          aria-labelledby="empty-cart-heading"
          className="mt-6 max-w-2xl bg-[#1e1e28] p-6 sm:p-8"
        >
          <h2 id="empty-cart-heading" className="text-[20px] font-bold">
            Je winkelwagen is leeg
          </h2>
          <p className="mt-3 text-[15px] leading-6 text-white/80">
            Bekijk ons assortiment om telefoons, tablets, laptops en computers
            te ontdekken.
          </p>
          <Link
            href="/producten"
            className="mt-5 inline-flex min-h-11 items-center justify-center bg-[#5e6ad2] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-[#707dea]"
          >
            Bekijk producten
          </Link>
        </section>
        <section className="mt-8 max-w-2xl space-y-3 text-[15px] leading-6 text-white/80">
          <h2 className="text-[20px] font-bold text-white">
            Bekijk ons aanbod
          </h2>
          <p>
            Je vindt er telefoons, tablets, laptops en computers. Bij elk
            product staan de prijs en de kenmerken. Gebruik de filters om te
            zoeken op soort, merk of prijs. Zo vind je sneller wat je zoekt.
          </p>
          <p>
            Heb je hulp nodig? Stuur ons een vraag via de{' '}
            <Link
              href="/contact"
              className="text-[#a1a5ff] underline underline-offset-4 hover:text-white"
            >
              contactpagina
            </Link>
            . Bestel je voor meer dan 50 euro? Dan is de bezorging gratis. Op
            elk product krijg je twee jaar garantie.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
