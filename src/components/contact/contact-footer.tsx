import Link from 'next/link'

export default function ContactFooter() {
  return (
    <footer className="grid gap-3 bg-[#121218] px-5 py-4 text-[7px] text-white sm:grid-cols-[1.5fr_1fr_1.2fr] sm:gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-[10px] font-extrabold">the byte outpost</h2>
        <p className="max-w-[220px] text-[7px] leading-[1.35] opacity-70">
          Uw no-nonsense winkel voor betrouwbare en betaalbare elektronica.
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="font-bold">Links</h2>
        <Link href="#" className="text-[#a1a5ff]">Privacybeleid</Link>
        <Link href="#" className="text-[#a1a5ff]">Voorwaarden</Link>
        <Link href="/contact" className="text-[#a1a5ff]">Contact</Link>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="font-bold">Contactgegevens</h2>
        <p>Adres: Revelingseweg 4 8191 KR Wapenveld</p>
        <p>E-mail: info@byteoutpost.nl</p>
        <p>Tel: 012-345678</p>
      </div>

      <p className="border-t border-[#1e1e28] pt-2 text-center text-[6px] opacity-50 sm:col-span-3 sm:text-left">
        © 2024 the byte outpost | Alle rechten voorbehouden.
      </p>
    </footer>
  )
}
