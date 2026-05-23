import type { Locale } from '@/i18n'
import { getDictionary } from '@/i18n'
import { waLink } from '@/lib/utils'

export default function ExperiencesPage({ params }: { params: { lang: Locale } }) {
  const dict = getDictionary(params.lang)

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <section className="relative pt-[var(--nav-h)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#06080f] via-[#0d1520] to-[#08111e]" />
        <div className="absolute inset-0 bg-gradient-radial from-gold/4 to-transparent" style={{ backgroundPosition: '30% 60%' }} />
        <div className="relative z-10 site-container py-32">
          <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-5 flex items-center gap-3">
            <span className="block w-10 h-px bg-gold/50" />
            {dict.experiences.eyebrow}
          </span>
          <h1 className="font-display font-300 text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] tracking-[-0.02em] text-ivory max-w-[18ch] whitespace-pre-line">
            {dict.experiences.title}
          </h1>
          <p className="font-sans text-sm font-300 text-silver/50 mt-5 max-w-[45ch]">
            {dict.experiences.subtitle}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      {/* Includes strip */}
      <section className="bg-obsidian-2 border-b border-slate/20 py-10">
        <div className="site-container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {dict.about.includes.items.map((item, i) => (
              <div key={i} className="flex items-start gap-2.5 p-3">
                <svg className="flex-shrink-0 text-gold mt-0.5" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span className="font-sans text-[0.68rem] font-300 text-silver/55 leading-tight">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All experiences */}
      <section className="py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dict.experiences.items.map((exp) => {
              const waMsg = params.lang === 'es'
                ? `Hola! Me interesa el tour: ${exp.name}. ¿Podrían darme más información y disponibilidad?`
                : params.lang === 'en'
                ? `Hello! I'm interested in the tour: ${exp.name}. Could you give me more information and availability?`
                : `Olá! Tenho interesse no tour: ${exp.name}. Poderiam me dar mais informações e disponibilidade?`

              return (
                <article
                  key={exp.id}
                  className="group bg-obsidian-2 border border-slate/20 hover:border-gold/25 rounded-sm overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${exp.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-2 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="font-sans text-[0.55rem] font-700 tracking-[0.15em] uppercase bg-gold text-obsidian px-2.5 py-1">
                        {exp.category}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-obsidian/70 backdrop-blur-sm px-2.5 py-1 rounded-sm">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                      <span className="font-sans text-[0.6rem] font-500 text-fog/70">{exp.duration}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="font-sans text-[0.55rem] font-500 tracking-[0.2em] uppercase text-gold/60 mb-2">
                      {exp.tagline}
                    </p>
                    <h2 className="font-display text-xl font-400 text-ivory mb-3">{exp.name}</h2>
                    <p className="font-sans text-[0.78rem] font-300 text-silver/55 leading-relaxed mb-5 line-clamp-3">
                      {exp.description}
                    </p>

                    {/* Itinerary */}
                    <div className="border-t border-slate/20 pt-4 mb-5">
                      <p className="font-sans text-[0.55rem] font-600 tracking-[0.2em] uppercase text-muted/50 mb-2">
                        {params.lang === 'es' ? 'Itinerario' : params.lang === 'en' ? 'Itinerary' : 'Itinerário'}
                      </p>
                      <div className="space-y-1">
                        {exp.itinerary.map((stop, j) => (
                          <div key={j} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-gold/30 flex-shrink-0" />
                            <span className="font-sans text-[0.68rem] font-300 text-muted/60">{stop}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={waLink(waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2.5 bg-[#25d366]/10 hover:bg-[#25d366] border border-[#25d366]/30 hover:border-[#25d366] text-[#25d366] hover:text-white font-sans text-[0.65rem] font-600 tracking-[0.15em] uppercase py-3 transition-all duration-300"
                    >
                      <WAIcon />
                      {params.lang === 'es' ? 'Consultar disponibilidad' : params.lang === 'en' ? 'Check availability' : 'Verificar disponibilidade'}
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

function WAIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}
