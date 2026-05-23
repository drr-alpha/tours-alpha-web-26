import type { Locale } from '@/i18n'
import { getDictionary } from '@/i18n'
import Link from 'next/link'
import { waLink } from '@/lib/utils'

export default function AboutPage({ params }: { params: { lang: Locale } }) {
  const dict = getDictionary(params.lang)
  const base = `/${params.lang}`

  const waMsg = params.lang === 'es'
    ? 'Hola! Me gustaría información sobre Alpha Tours y sus experiencias en Colombia.'
    : params.lang === 'en'
    ? 'Hello! I\'d like information about Alpha Tours experiences in Colombia.'
    : 'Olá! Gostaria de informações sobre a Alpha Tours e suas experiências na Colômbia.'

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Page Hero */}
      <section className="relative pt-[var(--nav-h)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#06080f] via-[#0d1520] to-[#08111e]" />
        <div className="absolute inset-0 bg-gradient-radial from-gold/5 to-transparent" style={{ backgroundPosition: '70% 50%' }} />
        <div className="relative z-10 site-container py-32">
          <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-5 flex items-center gap-3">
            <span className="block w-10 h-px bg-gold/50" />
            {dict.about.eyebrow}
          </span>
          <h1 className="font-display font-300 text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] tracking-[-0.02em] text-ivory max-w-[22ch]">
            {dict.about.title}
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      {/* Main content */}
      <section className="py-24">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
            <div>
              <p className="font-display text-xl font-300 italic text-silver/70 leading-[1.8] mb-6">
                {dict.about.p1}
              </p>
              <p className="font-sans text-[0.9rem] font-300 text-silver/60 leading-[1.85] mb-10">
                {dict.about.p2}
              </p>
              <div className="grid grid-cols-2 gap-5">
                {dict.about.stats.map((stat) => (
                  <div key={stat.label} className="border border-slate/20 p-5 hover:border-gold/20 transition-colors duration-300">
                    <div className="font-display text-[2.5rem] font-300 text-gold leading-none mb-2">{stat.value}</div>
                    <div className="font-sans text-[0.65rem] font-500 tracking-[0.15em] uppercase text-muted/70">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {dict.about.values.map((value) => (
                <div key={value.title} className="flex gap-5 p-6 border border-slate/20 hover:border-gold/20 transition-colors duration-300 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-sm bg-gold/10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors duration-300">
                    <ValueIcon type={value.icon} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-400 text-ivory mb-2">{value.title}</h3>
                    <p className="font-sans text-[0.8rem] font-300 text-silver/55 leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Includes */}
          <div className="border-t border-slate/20 pt-16">
            <h2 className="font-display text-center text-[clamp(1.5rem,3vw,2.5rem)] font-300 italic text-silver/60 mb-10">
              {dict.about.includes.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {dict.about.includes.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-4 border border-slate/20 hover:border-gold/20 transition-colors duration-300">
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

      {/* CTA */}
      <section className="py-20 border-t border-slate/20">
        <div className="site-container text-center">
          <h2 className="font-display font-300 text-[clamp(1.75rem,3.5vw,3rem)] text-ivory mb-4">
            {dict.contact.title.replace('\n', ' ')}
          </h2>
          <p className="font-sans text-sm text-silver/50 mb-8 max-w-[45ch] mx-auto">
            {dict.contact.subtitle}
          </p>
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25d366] hover:bg-[#20c45a] text-white font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase px-10 py-4 transition-all duration-300 hover:scale-105"
          >
            <WAIcon />
            WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}

function ValueIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    shield: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    clock: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    car: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
    star: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  }
  return <>{icons[type] || icons.star}</>
}

function WAIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}
