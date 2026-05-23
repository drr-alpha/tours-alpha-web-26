import Image from 'next/image'
import Link from 'next/link'
import type { Dictionary } from '@/i18n/es'
import type { Locale } from '@/i18n'
import { waLink } from '@/lib/utils'

/* ============================================
   MARQUEE SECTION
   ============================================ */
export function MarqueeSection({ dict }: { dict: Dictionary }) {
  const items = [...dict.marquee, ...dict.marquee]
  return (
    <div className="bg-obsidian-2 border-y border-gold/10 py-4 overflow-hidden">
      <div className="flex gap-16 marquee-track whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-16 flex-shrink-0">
            <span className="font-sans text-[0.62rem] font-500 tracking-[0.25em] uppercase text-muted/60">
              {item}
            </span>
            <span className="text-gold/30 text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ============================================
   ABOUT SECTION
   ============================================ */
export function AboutSection({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const base = `/${lang}`
  return (
    <section className="bg-obsidian py-32" id="nosotros">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Visual */}
          <div className="relative">
            <div className="relative h-[560px]">
              {/* Main image */}
              <div className="absolute top-0 left-0 w-[75%] h-[82%] rounded-sm overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: "url('/images/experiences/monserrate.webp')" }}
                />
              </div>
              {/* Secondary image */}
              <div className="absolute bottom-0 right-0 w-[55%] h-[52%] rounded-sm overflow-hidden border-4 border-obsidian shadow-2xl">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: "url('/images/experiences/salt-cathedral.webp')" }}
                />
              </div>
              {/* Gold accent badge */}
              <div className="absolute bottom-[44%] left-[55%] -translate-x-1/2 translate-y-1/2 z-10">
                <div className="w-24 h-24 rounded-full bg-gold flex flex-col items-center justify-center shadow-2xl shadow-gold/30">
                  <span className="font-display text-3xl font-600 text-obsidian leading-none">14</span>
                  <span className="font-sans text-[0.5rem] font-700 tracking-[0.15em] uppercase text-obsidian/70">
                    {lang === 'es' ? 'años' : lang === 'en' ? 'years' : 'anos'}
                  </span>
                </div>
              </div>
              {/* Decorative line */}
              <div className="absolute top-[10%] right-[8%] w-px h-[40%] bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-4">
              {dict.about.eyebrow}
            </span>
            <h2 className="font-display font-300 text-[clamp(1.75rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.01em] text-ivory mb-8">
              {dict.about.title}
            </h2>
            <p className="font-sans text-[0.9rem] font-300 text-silver/70 leading-[1.85] mb-5">
              {dict.about.p1}
            </p>
            <p className="font-sans text-[0.9rem] font-300 text-silver/70 leading-[1.85] mb-10">
              {dict.about.p2}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-5 mb-10">
              {dict.about.stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-gold/30 pl-4">
                  <div className="font-display text-[2.2rem] font-300 text-gold leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="font-sans text-[0.68rem] font-500 tracking-wider uppercase text-muted/70">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href={`${base}/nosotros`}
              className="inline-flex items-center gap-3 font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase text-gold hover:text-gold-light transition-colors duration-300 group"
            >
              {lang === 'es' ? 'Conocer más' : lang === 'en' ? 'Learn more' : 'Saiba mais'}
              <span className="block w-8 h-px bg-gold group-hover:w-12 transition-all duration-300" />
            </Link>
          </div>
        </div>

        {/* Includes strip */}
        <div className="mt-24 pt-16 border-t border-slate/20">
          <p className="font-display text-center text-[clamp(1.25rem,2vw,1.75rem)] font-300 italic text-silver/50 mb-10">
            {dict.about.includes.title}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {dict.about.includes.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-5 py-4 border border-slate/20 rounded-sm hover:border-gold/20 transition-colors duration-300"
              >
                <svg className="flex-shrink-0 text-gold" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span className="font-sans text-[0.78rem] font-300 text-silver/60">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   DESTINATIONS SECTION
   ============================================ */
export function DestinationsSection({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const base = `/${lang}`
  return (
    <section className="bg-obsidian-2 py-32" id="destinos">
      <div className="site-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-4">
              {dict.destinations.eyebrow}
            </span>
            <h2 className="font-display font-300 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1] tracking-[-0.02em] text-ivory whitespace-pre-line">
              {dict.destinations.title}
            </h2>
          </div>
          <p className="font-sans text-sm font-300 text-silver/50 max-w-[40ch] lg:text-right">
            {dict.destinations.subtitle}
          </p>
        </div>

        {/* Grid — editorial layout */}
        <div className="grid grid-cols-12 gap-4 h-[640px] max-sm:h-auto max-sm:grid-cols-1 max-sm:gap-3">
          {dict.destinations.items.map((dest, i) => {
            const isLarge = i === 0
            const cols = isLarge ? 'col-span-6' : 'col-span-2'
            const rows = 'row-span-1'

            return (
              <Link
                key={dest.id}
                href={`${base}/destinos#${dest.id}`}
                className={`
                  relative overflow-hidden rounded-sm group cursor-pointer
                  ${isLarge ? 'col-span-6' : 'col-span-3'}
                  max-sm:col-span-1 max-sm:h-64
                `}
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${dest.image}')` }}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-obsidian/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="font-sans text-[0.55rem] font-600 tracking-[0.25em] uppercase text-gold/80 mb-2 block">
                    {dest.tagline}
                  </span>
                  <h3 className={`font-display font-300 text-ivory leading-tight mb-2 ${isLarge ? 'text-4xl' : 'text-2xl'}`}>
                    {dest.name}
                  </h3>
                  {isLarge && (
                    <p className="font-sans text-[0.78rem] font-300 text-fog/60 line-clamp-2 max-w-[40ch] mb-4">
                      {dest.description}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {dest.highlights.slice(0, isLarge ? 4 : 2).map((h) => (
                      <span key={h} className="font-sans text-[0.55rem] tracking-wider px-2 py-0.5 border border-gold/20 text-gold/60 rounded-sm">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover arrow */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-ivory/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-gold/40">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-8">
          <Link
            href={`${base}/destinos`}
            className="inline-flex items-center gap-3 font-sans text-[0.7rem] font-600 tracking-[0.2em] uppercase text-gold/70 hover:text-gold border-b border-gold/20 hover:border-gold pb-1 transition-all duration-300"
          >
            {lang === 'es' ? 'Ver todos los destinos' : lang === 'en' ? 'See all destinations' : 'Ver todos os destinos'}
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   EXPERIENCES SECTION
   ============================================ */
export function ExperiencesSection({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const base = `/${lang}`
  const featured = dict.experiences.items.slice(0, 6)

  return (
    <section className="bg-obsidian py-32" id="experiencias">
      <div className="site-container">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-4">
            {dict.experiences.eyebrow}
          </span>
          <h2 className="font-display font-300 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1] tracking-[-0.02em] text-ivory whitespace-pre-line mb-4">
            {dict.experiences.title}
          </h2>
          <p className="font-sans text-sm font-300 text-silver/50 max-w-[45ch] mx-auto">
            {dict.experiences.subtitle}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} lang={lang} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href={`${base}/experiencias`}
            className="inline-flex items-center gap-4 bg-transparent border border-gold/30 hover:border-gold text-gold hover:bg-gold/5 font-sans text-[0.72rem] font-600 tracking-[0.2em] uppercase px-10 py-4 transition-all duration-300"
          >
            {lang === 'es' ? 'Ver todas las experiencias' : lang === 'en' ? 'View all experiences' : 'Ver todas as experiências'}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({
  exp,
  lang,
  index,
}: {
  exp: Dictionary['experiences']['items'][0]
  lang: Locale
  index: number
}) {
  const waMsg = lang === 'es'
    ? `Hola! Me interesa el tour: ${exp.name}. ¿Podrían darme más información?`
    : lang === 'en'
    ? `Hello! I'm interested in the tour: ${exp.name}. Could you give me more information?`
    : `Olá! Tenho interesse no tour: ${exp.name}. Poderiam me dar mais informações?`

  return (
    <article className="group relative bg-obsidian-2 border border-slate/20 hover:border-gold/25 rounded-sm overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${exp.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-2 via-transparent to-transparent" />
        {/* Category tag */}
        <div className="absolute top-3 left-3">
          <span className="font-sans text-[0.55rem] font-700 tracking-[0.15em] uppercase bg-gold text-obsidian px-2.5 py-1">
            {exp.category}
          </span>
        </div>
        {/* Duration */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-obsidian/70 backdrop-blur-sm px-2.5 py-1 rounded-sm">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          <span className="font-sans text-[0.6rem] font-500 text-fog/70">{exp.duration}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="font-sans text-[0.58rem] font-500 tracking-[0.2em] uppercase text-gold/60 mb-2">
          {exp.tagline}
        </p>
        <h3 className="font-display text-xl font-400 text-ivory mb-3 leading-tight">
          {exp.name}
        </h3>
        <p className="font-sans text-[0.78rem] font-300 text-silver/55 leading-relaxed mb-4 line-clamp-3">
          {exp.description}
        </p>

        {/* Itinerary preview */}
        <div className="border-t border-slate/20 pt-4 mb-5">
          <div className="flex flex-wrap gap-1.5">
            {exp.itinerary.slice(0, 4).map((stop, i) => (
              <span key={i} className="font-sans text-[0.55rem] text-muted/60 bg-slate/20 px-2 py-0.5 rounded-sm">
                {stop}
              </span>
            ))}
            {exp.itinerary.length > 4 && (
              <span className="font-sans text-[0.55rem] text-gold/40 px-2 py-0.5">
                +{exp.itinerary.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* CTA */}
        <a
          href={waLink(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2.5 bg-[#25d366]/10 hover:bg-[#25d366] border border-[#25d366]/30 hover:border-[#25d366] text-[#25d366] hover:text-white font-sans text-[0.65rem] font-600 tracking-[0.15em] uppercase py-2.5 transition-all duration-300"
        >
          <WAIcon size={12} />
          {lang === 'es' ? 'Consultar' : lang === 'en' ? 'Inquire' : 'Consultar'}
        </a>
      </div>
    </article>
  )
}

/* ============================================
   TESTIMONIALS SECTION
   ============================================ */
export function TestimonialsSection({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-obsidian-2 py-32 overflow-hidden" id="testimonios">
      <div className="site-container">
        <div className="text-center mb-16">
          <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-4">
            {dict.testimonials.eyebrow}
          </span>
          <h2 className="font-display font-300 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1] tracking-[-0.02em] text-ivory whitespace-pre-line mb-4">
            {dict.testimonials.title}
          </h2>
          <p className="font-sans text-sm font-300 text-silver/50">
            {dict.testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {dict.testimonials.items.map((review, i) => (
            <article
              key={i}
              className="bg-obsidian border border-slate/20 hover:border-gold/20 p-7 rounded-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="#c9a84c">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-display text-[1rem] font-300 italic text-fog/75 leading-[1.75] mb-6">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              {/* Tour tag */}
              <div className="mb-4">
                <span className="font-sans text-[0.55rem] tracking-[0.15em] uppercase text-gold/50 bg-gold/5 border border-gold/10 px-2 py-0.5">
                  {review.tour}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-slate/20 pt-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center font-display text-lg text-gold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-sans text-[0.8rem] font-600 text-ivory/80">{review.name}</p>
                  <p className="font-sans text-[0.65rem] text-muted/60">{review.origin}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================
   CTA SECTION
   ============================================ */
export function CTASection({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const waMsg = lang === 'es'
    ? 'Hola! Me gustaría diseñar una experiencia privada en Colombia con Alpha Tours.'
    : lang === 'en'
    ? 'Hello! I\'d like to design a private experience in Colombia with Alpha Tours.'
    : 'Olá! Gostaria de criar uma experiência privada na Colômbia com a Alpha Tours.'

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1520] via-[#141e30] to-[#0d1520]" />
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" style={{ backgroundSize: '80% 80%', backgroundPosition: '60% 50%' }} />
      {/* Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `repeating-linear-gradient(45deg, rgba(201,168,76,1) 0, rgba(201,168,76,1) 1px, transparent 0, transparent 50%)`,
        backgroundSize: '24px 24px',
      }} />

      <div className="relative z-10 site-container text-center">
        <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold/60 mb-6">
          {dict.contact.eyebrow}
        </span>
        <h2 className="font-display font-300 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ivory mb-6 max-w-[16ch] mx-auto whitespace-pre-line">
          {dict.contact.title}
        </h2>
        <p className="font-sans text-sm font-300 text-silver/60 max-w-[50ch] mx-auto mb-12">
          {dict.contact.subtitle}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25d366] hover:bg-[#20c45a] text-white font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase px-10 py-4 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#25d366]/25"
          >
            <WAIcon size={16} />
            WhatsApp
          </a>
          <a
            href="mailto:info@alphatoursbogota.com"
            className="inline-flex items-center gap-3 border border-ivory/20 hover:border-gold text-ivory/70 hover:text-gold font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase px-10 py-4 transition-all duration-300"
          >
            info@alphatoursbogota.com
          </a>
        </div>
        <p className="mt-8 font-sans text-[0.62rem] tracking-wider text-muted/40">
          {dict.contact.hours} · {dict.contact.legal}
        </p>
      </div>
    </section>
  )
}

function WAIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}
