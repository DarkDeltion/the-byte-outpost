'use client'

import Link from 'next/link'
import { useState } from 'react'

type NavbarProps = {
  activePage?: 'home' | 'producten' | 'over-ons' | 'contact'
  brandName?: string
  logoSrc?: string | null
  cartIcon?: string
}

export default function Navbar({
  activePage = 'home',
  brandName = 'The Byte Outpost',
  logoSrc = '/images/brand/byte-outpost.webp',
  cartIcon = '/images/icons/shopping-cart.webp',
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav id="navbar" aria-label="Hoofdnavigatie" className="w-full border-b border-[#171717] bg-[#121218]">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:h-16 sm:px-6 md:h-18 md:px-8 lg:h-18 lg:px-10">
        <Link href="/" id="navbar-logo" className="flex items-center">
          {logoSrc ? (
            <span
              aria-hidden="true"
              style={{ backgroundImage: `url("${logoSrc}")` }}
              className="mr-2 h-5 w-5 shrink-0 bg-contain bg-center bg-no-repeat sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-6 lg:w-6"
            />
          ) : (
            <span aria-hidden="true" className="mr-2 h-6 w-6 shrink-0 bg-[#5e6ad2]" />
          )}

          <span className="whitespace-nowrap text-[18px] font-extrabold text-white sm:text-[18px] md:text-[20px] lg:text-[20px]">
            {brandName}
          </span>
        </Link>

        <div id="navbar-links" className="hidden items-center gap-8 sm:hidden md:hidden lg:flex">
          <NavLink href="/" label="Home" active={activePage === 'home'} />
          <NavLink href="/producten" label="Producten" active={activePage === 'producten'} />
          <NavLink href="/over-ons" label="Over Ons" active={activePage === 'over-ons'} />
          <NavLink href="/contact" label="Contact" active={activePage === 'contact'} />
        </div>

        <Link href="/winkelwagen" id="navbar-cart" className="hidden items-center gap-2 sm:hidden md:hidden lg:flex">
          <span
            aria-hidden="true"
            style={{ backgroundImage: `url("${cartIcon}")` }}
            className="h-[18px] w-[18px] shrink-0 bg-contain bg-center bg-no-repeat"
          />
          <span className="whitespace-nowrap text-[15px] font-medium text-white sm:text-[15px] md:text-[15px] lg:text-[15px]">
            Winkelwagen (0)
          </span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e1e28] sm:flex md:flex lg:hidden"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div id="mobile-menu" hidden={!menuOpen} className="border-t border-[#171717] bg-[#121218] px-4 pb-4 sm:px-6 md:px-8 lg:hidden">
          <div className="flex flex-col pt-2 sm:pt-2 md:pt-3">
            <MobileNavLink href="/" label="Home" active={activePage === 'home'} onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/producten" label="Producten" active={activePage === 'producten'} onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/over-ons" label="Over Ons" active={activePage === 'over-ons'} onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/contact" label="Contact" active={activePage === 'contact'} onClick={() => setMenuOpen(false)} />

            <Link href="/winkelwagen" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-3 text-[15px] font-medium text-white sm:py-3 md:py-4">
              <span
                aria-hidden="true"
                style={{ backgroundImage: `url("${cartIcon}")` }}
                className="h-[18px] w-[18px] shrink-0 bg-contain bg-center bg-no-repeat"
              />
              <span>Winkelwagen (0)</span>
            </Link>
          </div>
      </div>
    </nav>
  )
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`text-[15px] ${active ? 'font-bold text-[#a1a5ff] underline' : 'text-white'} sm:text-[15px] md:text-[15px] lg:text-[15px]`}
    >
      {label}
    </Link>
  )
}

function MobileNavLink({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`border-b border-[#1e1e28] py-3 text-[15px] ${active ? 'font-bold text-[#a1a5ff]' : 'text-white'} sm:py-3 md:py-4`}
    >
      {label}
    </Link>
  )
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}
