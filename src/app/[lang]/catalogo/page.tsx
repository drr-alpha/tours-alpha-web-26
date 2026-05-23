import type { Locale } from '@/i18n'
import { getDictionary } from '@/i18n'
import { waLink } from '@/lib/utils'

export default function CatalogPage({ params }: { params: { lang: Locale } }) {
  const dict = getDictionary(params.lang)

  const waMsg = params.lang === 'es'
    ? 'Hola! Me gustaría recibir el catálogo 2026 de Alpha Tours y más información sobre los tours disponibles.'
    : params.lang === 'en'
    ? 'Hello! I\'d like to receive the 2026 Alpha Tours catalog and more information about available tours.'
    : 'Olá! Gostaria de receber o catálogo 2026 da Alpha Tours e mais informações sobre os tours disponíveis.'

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <section className="relative pt-[var(--nav-h)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#06080f] via-[#0d1520] to-[#08111e]" />
        {/* Gold diagonal lines */}
        <div className="absolute top-[15%] right-[12%] w-px h-[45vh] bg-gradient-to-b from-transparent via-gold/15 to-transparent" />
        <div className="absolute top-[25%] right-[18%] w-px h-[25vh] bg-gradient-to-b from-transparent via-gold/08 to-transparent" />
        <div className="relative z-10 site-container py-32">
          <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-5 flex items-center gap-3">
            <span className="block w-10 h-px bg-gold/50" />
            {dict.catalog.eyebrow}
          </span>
          <h1 className="font-display font-300 text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] tracking-[-0.02em] text-ivory max-w-[18ch] whitespace-pre-line">
            {dict.catalog.title}
          </h1>
          <p className="font-sans text-sm font-300 text-silver/50 mt-5 max-w-[50ch]">
            {dict.catalog.subtitle}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      {/* Download CTA */}
      <section className="bg-obsidian-2 border-b border-slate/20 py-10">
        <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-300 italic text-silver/60">
              {params.lang === 'es' ? 'Catálogo Operacional 2026 · PDF' :
               params.lang === 'en' ? '2026 Operational Catalog · PDF' :
               'Catálogo Operacional 2026 · PDF'}
            </p>
            <p className="font-sans text-[0.7rem] text-muted/50 mt-1">
              {params.lang === 'es' ? '50+ páginas · Itinerarios completos · Tarifas · Condiciones' :
               params.lang === 'en' ? '50+ pages · Complete itineraries · Rates · Conditions' :
               '50+ páginas · Itinerários completos · Tarifas · Condições'}
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#25d366] hover:bg-[#20c45a] text-white font-sans text-[0.65rem] font-600 tracking-[0.15em] uppercase px-7 py-3.5 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#25d366]/20"
            >
              <WAIcon size={14} />
              {params.lang === 'es' ? 'Solicitar por WhatsApp' :
               params.lang === 'en' ? 'Request via WhatsApp' :
               'Solicitar pelo WhatsApp'}
            </a>
            <a
              href="mailto:info@alphatoursbogota.com?subject=Catálogo 2026 Alpha Tours"
              className="inline-flex items-center gap-2.5 border border-gold/25 hover:border-gold text-gold/70 hover:text-gold font-sans text-[0.65rem] font-600 tracking-[0.15em] uppercase px-7 py-3.5 transition-all duration-300"
            >
              {dict.catalog.download}
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="site-container">
          <p className="font-display text-center text-[clamp(1.2rem,2vw,1.6rem)] font-300 italic text-silver/40 mb-12">
            {params.lang === 'es' ? '8 categorías · 40+ experiencias únicas en Colombia' :
             params.lang === 'en' ? '8 categories · 40+ unique experiences in Colombia' :
             '8 categorias · 40+ experiências únicas na Colômbia'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dict.catalog.categories.map((cat, i) => (
              <div
                key={cat.name}
                className="group relative border border-slate/20 hover:border-gold/25 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 cursor-default"
              >
                {/* Index number */}
                <span className="absolute top-4 right-5 font-display text-4xl font-300 text-gold/08 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <h3 className="font-display text-2xl font-300 text-ivory mb-1 group-hover:text-gold transition-colors duration-300">
                  {cat.name}
                </h3>
                <p className="font-sans text-[0.65rem] text-muted/50 mb-4">{cat.desc}</p>

                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-300 text-gold/80">{cat.count}</span>
                  <span className="font-sans text-[0.58rem] font-500 tracking-[0.15em] uppercase text-muted/50">
                    {params.lang === 'es' ? 'tours' : 'tours'}
                  </span>
                </div>

                {/* Bottom gold line on hover */}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gold group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-city highlight */}
      <section className="py-16 border-t border-slate/20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Colombia Esencial */}
            <div className="relative bg-gradient-to-br from-obsidian-2 to-obsidian border border-gold/15 p-10 overflow-hidden group hover:border-gold/30 transition-all duration-500">
              <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-gold/20 via-gold/5 to-transparent" />
              <span className="block font-sans text-[0.55rem] font-700 tracking-[0.25em] uppercase text-gold/60 mb-4">
                {params.lang === 'es' ? 'Multi-destino' : 'Multi-destination'}
              </span>
              <h3 className="font-display text-3xl font-300 text-ivory mb-3">
                {params.lang === 'es' ? 'Colombia Esencial' :
                 params.lang === 'en' ? 'Essential Colombia' :
                 'Colômbia Essencial'}
              </h3>
              <p className="font-sans text-[0.78rem] font-300 text-silver/55 leading-relaxed mb-6">
                {params.lang === 'es'
                  ? 'Bogotá · Medellín · Cartagena · Eje Cafetero. El recorrido que captura la esencia de Colombia en 7 días con transporte privado, guianza y concierge integral.'
                  : params.lang === 'en'
                  ? 'Bogotá · Medellín · Cartagena · Coffee Region. The journey that captures the essence of Colombia in 7 days with private transport, guiding and full concierge.'
                  : 'Bogotá · Medellín · Cartagena · Eixo Cafeteiro. O roteiro que captura a essência da Colômbia em 7 dias com transporte privado, guia e concierge completo.'}
              </p>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-300 text-gold">7</span>
                <span className="font-sans text-[0.6rem] font-600 tracking-[0.15em] uppercase text-muted/60">
                  {params.lang === 'es' ? 'días' : params.lang === 'en' ? 'days' : 'dias'}
                </span>
                <span className="mx-3 text-slate/40">·</span>
                <span className="font-sans text-[0.6rem] font-600 tracking-[0.15em] uppercase text-muted/60">4 destinos</span>
              </div>
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-6 right-6 w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center text-gold/50 hover:border-gold hover:text-gold transition-all duration-300"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>

            {/* Los Colores */}
            <div className="relative bg-gradient-to-br from-obsidian-2 to-obsidian border border-gold/15 p-10 overflow-hidden group hover:border-gold/30 transition-all duration-500">
              <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-gold/20 via-gold/5 to-transparent" />
              <span className="block font-sans text-[0.55rem] font-700 tracking-[0.25em] uppercase text-gold/60 mb-4">
                {params.lang === 'es' ? 'Multi-destino · Premium' : 'Multi-destination · Premium'}
              </span>
              <h3 className="font-display text-3xl font-300 text-ivory mb-3">
                {params.lang === 'es' ? 'Los Colores de Colombia' :
                 params.lang === 'en' ? 'The Colors of Colombia' :
                 'As Cores da Colômbia'}
              </h3>
              <p className="font-sans text-[0.78rem] font-300 text-silver/55 leading-relaxed mb-6">
                {params.lang === 'es'
                  ? 'La experiencia completa. 10 días recorriendo Bogotá, la Sabana, Medellín, Cartagena y el Eje Cafetero con itinerarios editoriales y hospitalidad premium a cada paso.'
                  : params.lang === 'en'
                  ? 'The complete experience. 10 days touring Bogotá, the Savannah, Medellín, Cartagena and the Coffee Region with editorial itineraries and premium hospitality at every step.'
                  : 'A experiência completa. 10 dias percorrendo Bogotá, a Savana, Medellín, Cartagena e o Eixo Cafeteiro com itinerários editoriais e hospitalidade premium a cada passo.'}
              </p>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-300 text-gold">10</span>
                <span className="font-sans text-[0.6rem] font-600 tracking-[0.15em] uppercase text-muted/60">
                  {params.lang === 'es' ? 'días' : params.lang === 'en' ? 'days' : 'dias'}
                </span>
                <span className="mx-3 text-slate/40">·</span>
                <span className="font-sans text-[0.6rem] font-600 tracking-[0.15em] uppercase text-muted/60">5 destinos</span>
              </div>
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-6 right-6 w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center text-gold/50 hover:border-gold hover:text-gold transition-all duration-300"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 border-t border-slate/20">
        <div className="site-container text-center">
          <h2 className="font-display font-300 text-[clamp(1.75rem,3.5vw,3rem)] text-ivory mb-4">
            {params.lang === 'es' ? '¿Listo para diseñar tu experiencia?' :
             params.lang === 'en' ? 'Ready to design your experience?' :
             'Pronto para criar sua experiência?'}
          </h2>
          <p className="font-sans text-sm text-silver/50 mb-8 max-w-[42ch] mx-auto">
            {dict.contact.subtitle}
          </p>
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25d366] hover:bg-[#20c45a] text-white font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase px-10 py-4 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#25d366]/25"
          >
            <WAIcon size={16} />
            WhatsApp 24/7
          </a>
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
