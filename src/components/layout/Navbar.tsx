'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Dictionary } from '@/i18n/es'
import type { Locale } from '@/i18n'
import { waLink } from '@/lib/utils'

interface NavbarProps {
  dict: Dictionary
  lang: Locale
}

export function Navbar({ dict, lang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const base = `/${lang}`
  const waMsg = lang === 'es'
    ? 'Hola! Me gustaría información sobre los tours privados de Alpha Tours en Colombia.'
    : lang === 'en'
    ? 'Hello! I\'d like information about Alpha Tours private experiences in Colombia.'
    : 'Olá! Gostaria de informações sobre os tours privados da Alpha Tours na Colômbia.'

  const links = [
    { href: `${base}`, label: dict.nav.home },
    { href: `${base}/nosotros`, label: dict.nav.about },
    { href: `${base}/destinos`, label: dict.nav.destinations },
    { href: `${base}/experiencias`, label: dict.nav.experiences },
    { href: `${base}/catalogo`, label: dict.nav.catalog },
    { href: `${base}/contacto`, label: dict.nav.contact },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-gold/10 shadow-2xl'
          : 'bg-transparent'
      }`}
      style={{ height: 'var(--nav-h)' }}
    >
      <div className="site-container h-full flex items-center justify-between gap-8">

        {/* Logo */}
        <Link href={base} className="flex items-center gap-3 flex-shrink-0 group">
          <div className="relative">
            <Image
              src="/images/logo/alpha-tours-white.svg"
              alt="Alpha Tours Colombia"
              width={140}
              height={70}
              priority
              className="h-10 w-auto transition-opacity duration-300 group-hover:opacity-80"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-3 py-2 font-sans text-[0.68rem] font-500 tracking-widest uppercase text-silver hover:text-ivory transition-colors duration-300 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-3 right-3 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Language switcher */}
          <div className="flex items-center gap-1 text-[0.62rem] font-600 tracking-widest">
            {(['es', 'en', 'pt'] as Locale[]).map((l, i) => (
              <span key={l} className="flex items-center gap-1">
                {i > 0 && <span className="text-slate/50">·</span>}
                <Link
                  href={`/${l}${lang !== l ? '' : ''}`}
                  className={`transition-colors duration-300 ${
                    l === lang ? 'text-gold' : 'text-muted hover:text-silver'
                  }`}
                >
                  {l.toUpperCase()}
                </Link>
              </span>
            ))}
          </div>

          {/* CTA */}
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25d366] hover:bg-[#20c45a] text-white px-4 py-2 rounded-sm font-sans text-[0.65rem] font-600 tracking-widest uppercase transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#25d366]/25"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-[5px]"
          aria-label="Menu"
        >
          <span className={`block w-6 h-px bg-ivory transition-all duration-300 ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-6 h-px bg-ivory transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-ivory transition-all duration-300 ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-obsidian/98 backdrop-blur-xl z-40 transition-all duration-500 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`} style={{ top: 'var(--nav-h)' }}>
        <div className="site-container pt-12 pb-8 flex flex-col gap-2">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-3xl font-300 italic text-ivory/80 hover:text-gold py-2 border-b border-slate/20 transition-colors duration-300"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex items-center gap-3 mt-6">
            {(['es', 'en', 'pt'] as Locale[]).map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                onClick={() => setOpen(false)}
                className={`font-sans text-sm font-600 tracking-widest uppercase px-3 py-1.5 rounded-sm border transition-colors duration-300 ${
                  l === lang
                    ? 'border-gold text-gold bg-gold/10'
                    : 'border-slate/40 text-muted hover:border-silver hover:text-silver'
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>

          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-3 bg-[#25d366] text-white px-6 py-3.5 rounded-sm font-sans text-sm font-600 tracking-widest uppercase"
          >
            <WhatsAppIcon size={20} />
            WhatsApp 24/7
          </a>
        </div>
      </div>
    </header>
  )
}

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}
