import type { Locale } from '@/i18n'
import { getDictionary } from '@/i18n'
import Link from 'next/link'
import { waLink } from '@/lib/utils'

export default function DestinationsPage({ params }: { params: { lang: Locale } }) {
  const dict = getDictionary(params.lang)
  const base = `/${params.lang}`

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <section className="relative pt-[var(--nav-h)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#06080f] via-[#0d1520] to-[#08111e]" />
        <div className="absolute top-[20%] right-[15%] w-px h-[50vh] bg-gradient-to-b from-transparent via-gold/15 to-transparent" />
        <div className="relative z-10 site-container py-32">
          <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-5 flex items-center gap-3">
            <span className="block w-10 h-px bg-gold/50" />
            {dict.destinations.eyebrow}
          </span>
          <h1 className="font-display font-300 text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] tracking-[-0.02em] text-ivory max-w-[18ch] whitespace-pre-line">
            {dict.destinations.title}
          </h1>
          <p className="font-sans text-sm font-300 text-silver/50 mt-5 max-w-[45ch]">
            {dict.destinations.subtitle}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      {/* Destinations */}
      <section className="py-16">
        <div className="site-container space-y-0">
          {dict.destinations.items.map((dest, i) => {
            const waMsg = params.lang === 'es'
              ? `Hola! Me interesa explorar ${dest.name} con Alpha Tours.`
              : params.lang === 'en'
              ? `Hello! I'm interested in exploring ${dest.name} with Alpha Tours.`
              : `Olá! Tenho interesse em conhecer ${dest.name} com a Alpha Tours.`

            return (
              <article
                key={dest.id}
                id={dest.id}
                className={`grid grid-cols-1 lg:grid-cols-2 min-h-[520px] border-b border-slate/10 ${
                  i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden h-64 lg:h-auto ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div
                    className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url('${dest.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-obsidian/40 to-transparent" />
                  {/* Number */}
                  <div className="absolute top-6 left-6 font-display text-[5rem] font-300 text-gold/10 leading-none select-none">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Content */}
                <div className={`flex flex-col justify-center p-10 lg:p-16 bg-obsidian-2 ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <span className="block font-sans text-[0.58rem] font-700 tracking-[0.25em] uppercase text-gold/70 mb-4">
                    {dest.tagline}
                  </span>
                  <h2 className="font-display font-300 text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-[-0.02em] text-ivory mb-6">
                    {dest.name}
                  </h2>
                  <p className="font-sans text-[0.85rem] font-300 text-silver/60 leading-[1.85] mb-8 max-w-[50ch]">
                    {dest.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {dest.highlights.map((h) => (
                      <span key={h} className="font-sans text-[0.6rem] tracking-wider px-3 py-1.5 border border-gold/15 text-gold/60 hover:border-gold/30 transition-colors duration-300">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={waLink(waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 bg-[#25d366] hover:bg-[#20c45a] text-white font-sans text-[0.65rem] font-600 tracking-[0.15em] uppercase px-6 py-3 transition-all duration-300 hover:scale-105"
                    >
                      <WAIcon size={13} />
                      WhatsApp
                    </a>
                    <Link
                      href={`${base}/experiencias`}
                      className="inline-flex items-center gap-2.5 border border-gold/25 hover:border-gold text-gold/70 hover:text-gold font-sans text-[0.65rem] font-600 tracking-[0.15em] uppercase px-6 py-3 transition-all duration-300"
                    >
                      {params.lang === 'es' ? 'Ver tours' : params.lang === 'en' ? 'See tours' : 'Ver tours'}
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function WAIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}
