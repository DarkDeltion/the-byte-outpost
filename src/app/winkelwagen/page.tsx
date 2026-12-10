import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../../components/navbar'
import Footer from '../../components/footer'
import { getPageMetadata } from '@/lib/seo'

export const metadata: Metadata = getPageMetadata({
  title: 'Winkelwagen',
  description: 'Bekijk je winkelwagen bij The Byte Outpost.',
  path: '/winkelwagen',
})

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
      </main>
      <Footer />
    </div>
  )
}
