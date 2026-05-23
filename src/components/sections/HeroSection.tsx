'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Dictionary } from '@/i18n/es'
import type { Locale } from '@/i18n'
import { waLink } from '@/lib/utils'

interface HeroSectionProps {
  dict: Dictionary
  lang: Locale
}

export function HeroSection({ dict, lang }: HeroSectionProps) {
  const base = `/${lang}`
  const waMsg = lang === 'es'
    ? 'Hola! Me gustaría diseñar una experiencia privada en Colombia con Alpha Tours.'
    : lang === 'en'
    ? 'Hello! I\'d like to design a private experience in Colombia with Alpha Tours.'
    : 'Olá! Gostaria de criar uma experiência privada na Colômbia com a Alpha Tours.'

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-obsidian">
      {/* Background — cinematic dark gradient */}
      <div className="absolute inset-0">
        {/* Deep atmospheric gradient mimicking night over Bogotá */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#06080f] via-[#0d1520] to-[#08111e]" />

        {/* Radial light — like city glow */}
        <div className="absolute bottom-0 right-0 w-[70vw] h-[70vh] bg-gradient-radial from-[rgba(201,168,76,0.06)] via-[rgba(74,122,155,0.04)] to-transparent" />
        <div className="absolute top-0 left-0 w-[50vw] h-[50vh] bg-gradient-radial from-[rgba(74,122,155,0.05)] to-transparent" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(255,255,255,1) 80px, rgba(255,255,255,1) 81px),
              repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(255,255,255,1) 80px, rgba(255,255,255,1) 81px)
            `,
          }}
        />

        {/* Gold diagonal accent line */}
        <div className="absolute top-[15%] right-[10%] w-px h-[45vh] bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
        <div className="absolute top-[20%] right-[15%] w-px h-[30vh] bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      </div>

      {/* Floating particles */}
      <Particles />

      {/* Main content */}
      <div className="relative z-10 site-container pb-24 pt-40">
        <div className="max-w-5xl">

          {/* Eyebrow */}
          <div
            className="flex items-center gap-4 mb-8 animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="block w-12 h-px bg-gold" />
            <span className="font-sans text-[0.62rem] font-600 tracking-[0.3em] uppercase text-gold">
              {dict.hero.eyebrow}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display font-300 mb-8">
            <span
              className="block text-[clamp(4.5rem,10vw,9rem)] leading-[0.88] tracking-[-0.03em] text-ivory animate-fade-up"
              style={{ animationDelay: '0.2s' }}
            >
              {dict.hero.titleLine1}
            </span>
            <span
              className="block text-[clamp(4.5rem,10vw,9rem)] leading-[0.88] tracking-[-0.03em] text-gold italic animate-fade-up"
              style={{ animationDelay: '0.32s' }}
            >
              {dict.hero.titleLine2}
            </span>
            <span
              className="block text-[clamp(4.5rem,10vw,9rem)] leading-[0.88] tracking-[-0.03em] text-ivory animate-fade-up"
              style={{ animationDelay: '0.44s' }}
            >
              {dict.hero.titleLine3}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="font-sans text-base font-300 text-fog/70 leading-relaxed max-w-[52ch] mb-12 animate-fade-up"
            style={{ animationDelay: '0.56s' }}
          >
            {dict.hero.subtitle}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.68s' }}
          >
            <Link
              href={`${base}/experiencias`}
              className="inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-obsidian font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase px-8 py-4 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-gold/20"
            >
              {dict.hero.cta1}
              <ArrowRight />
            </Link>
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-ivory/25 hover:border-gold text-ivory hover:text-gold font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase px-8 py-4 transition-all duration-300"
            >
              <WhatsAppIcon />
              {dict.hero.cta2}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom info strip */}
      <div
        className="relative z-10 border-t border-white/[0.06] animate-fade-up"
        style={{ animationDelay: '0.8s' }}
      >
        <div className="site-container py-5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-8">
            {[
              { label: 'RNT', value: '36691' },
              { label: 'NIT', value: '900761803-7' },
              { label: 'WhatsApp', value: '24/7' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="font-sans text-[0.55rem] font-700 tracking-[0.2em] uppercase text-gold/60">{item.label}</span>
                <span className="font-sans text-[0.55rem] font-400 text-muted/60">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 font-sans text-[0.55rem] font-600 tracking-widest uppercase text-muted/50">
            <span>ES</span><span className="text-slate/50">·</span>
            <span>EN</span><span className="text-slate/50">·</span>
            <span>PT</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute left-1/2 bottom-36 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1.2s' }}>
        <span className="font-sans text-[0.55rem] font-600 tracking-[0.3em] uppercase text-muted/40 rotate-90 origin-center translate-y-0">
          {dict.hero.scroll}
        </span>
        <div className="w-px h-14 bg-gradient-to-b from-gold/40 to-transparent animate-scroll-hint" />
      </div>
    </section>
  )
}

function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-gold/30"
          style={{
            width: `${Math.random() * 2 + 0.5}px`,
            height: `${Math.random() * 2 + 0.5}px`,
            left: `${Math.random() * 100}%`,
            bottom: '-4px',
            animation: `particle ${Math.random() * 12 + 8}s linear ${Math.random() * 6}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes particle {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 0.2; }
          100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}
