'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

type NavbarProps = {
  activePage?: 'home' | 'producten' | 'over-ons' | 'contact'
  brandName?: string
  logoSrc?: string | null
  cartIcon?: string
  compact?: boolean
}

export default function Navbar({
  activePage = 'home',
  brandName = 'The Byte Outpost',
  logoSrc = '/images/brand/byte-outpost.webp',
  cartIcon = '/images/icons/shopping-cart.webp',
  compact = false,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const desktopVisibility = compact ? 'hidden sm:flex' : 'hidden lg:flex'
  const mobileVisibility = compact ? 'flex sm:hidden' : 'flex lg:hidden'

  return (
    <nav id="navbar" className="w-full border-b border-[#171717] bg-[#121218]">
      <div
        className={`flex w-full items-center justify-between ${
          compact ? 'h-[42px] px-5' : 'h-16 px-4 sm:h-16 sm:px-6 md:h-18 md:px-8 lg:h-18 lg:px-10'
        }`}
      >
        <Link href="/" id="navbar-logo" className="flex items-center">
          {logoSrc ? (
            <Image
              src={logoSrc}
              alt="The Byte Outpost logo"
              width={24}
              height={24}
              className={compact ? 'mr-[5px] h-3 w-3 shrink-0 object-contain' : 'mr-2 h-5 w-5 shrink-0 object-contain sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-6 lg:w-6'}
            />
          ) : (
            <span
              aria-hidden="true"
              className={compact ? 'mr-[5px] h-3 w-3 shrink-0 bg-[#5e6ad2]' : 'mr-2 h-6 w-6 shrink-0 bg-[#5e6ad2]'}
            />
          )}

          <h2 className={compact ? 'whitespace-nowrap text-[11px] font-extrabold text-white' : 'whitespace-nowrap text-[18px] font-extrabold text-white sm:text-[18px] md:text-[20px] lg:text-[20px]'}>
            {brandName}
          </h2>
        </Link>

        <div id="navbar-links" className={`${desktopVisibility} items-center ${compact ? 'gap-5' : 'gap-8'}`}>
          <NavLink href="/" label="Home" active={activePage === 'home'} compact={compact} />
          <NavLink href="/producten" label="Producten" active={activePage === 'producten'} compact={compact} />
          <NavLink href="/over-ons" label="Over Ons" active={activePage === 'over-ons'} compact={compact} />
          <NavLink href="/contact" label="Contact" active={activePage === 'contact'} compact={compact} />
        </div>

        <Link
          href="/winkelwagen"
          id="navbar-cart"
          className={`${desktopVisibility} items-center ${compact ? 'gap-1' : 'gap-2'}`}
        >
          <Image
            src={cartIcon}
            alt="Winkelwagen"
            width={18}
            height={18}
            className={compact ? 'h-[10px] w-[10px]' : undefined}
          />
          <span className={compact ? 'whitespace-nowrap text-[8px] font-medium text-white' : 'whitespace-nowrap text-[15px] font-medium text-white sm:text-[15px] md:text-[15px] lg:text-[15px]'}>
            Winkelwagen (0)
          </span>
        </Link>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className={`${mobileVisibility} items-center justify-center bg-[#1e1e28] ${compact ? 'h-5 w-5' : 'h-10 w-10 rounded-xl'}`}
        >
          {menuOpen ? <CloseIcon compact={compact} /> : <MenuIcon compact={compact} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className={`${compact ? 'px-5 pb-2' : 'px-4 pb-4 sm:px-6 md:px-8'} border-t border-[#171717] bg-[#121218]`}
        >
          <div className={compact ? 'flex flex-col pt-1' : 'flex flex-col pt-2 sm:pt-2 md:pt-3'}>
            <MobileNavLink href="/" label="Home" active={activePage === 'home'} compact={compact} onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/producten" label="Producten" active={activePage === 'producten'} compact={compact} onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/over-ons" label="Over Ons" active={activePage === 'over-ons'} compact={compact} onClick={() => setMenuOpen(false)} />
            <MobileNavLink href="/contact" label="Contact" active={activePage === 'contact'} compact={compact} onClick={() => setMenuOpen(false)} />

            <Link
              href="/winkelwagen"
              onClick={() => setMenuOpen(false)}
              className={compact ? 'flex items-center gap-1 py-2 text-[10px] font-medium text-white' : 'flex items-center gap-2 py-3 text-[15px] font-medium text-white sm:py-3 md:py-4'}
            >
              <Image src={cartIcon} alt="Winkelwagen" width={18} height={18} className={compact ? 'h-3 w-3' : undefined} />
              <span>Winkelwagen (0)</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

function NavLink({ href, label, active, compact }: { href: string; label: string; active: boolean; compact: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={compact ? `text-[8px] ${active ? 'font-bold text-[#5e6ad2] underline' : 'text-white'}` : `text-[15px] ${active ? 'font-bold text-[#5e6ad2] underline' : 'text-white'} sm:text-[15px] md:text-[15px] lg:text-[15px]`}
    >
      {label}
    </Link>
  )
}

function MobileNavLink({ href, label, active, compact, onClick }: { href: string; label: string; active: boolean; compact: boolean; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={compact ? `border-b border-[#1e1e28] py-2 text-[10px] ${active ? 'font-bold text-[#5e6ad2]' : 'text-white'}` : `border-b border-[#1e1e28] py-3 text-[15px] ${active ? 'font-bold text-[#5e6ad2]' : 'text-white'} sm:py-3 md:py-4`}
    >
      {label}
    </Link>
  )
}

function MenuIcon({ compact = false }: { compact?: boolean }) {
  return (
    <svg width={compact ? '12' : '20'} height={compact ? '12' : '20'} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  )
}

function CloseIcon({ compact = false }: { compact?: boolean }) {
  return (
    <svg width={compact ? '12' : '20'} height={compact ? '12' : '20'} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}
