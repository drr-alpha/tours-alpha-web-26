'use client'

import { useState } from 'react'
import type { Dictionary } from '@/i18n/es'
import type { Locale } from '@/i18n'
import { waLink } from '@/lib/utils'

interface Props {
  dict: Dictionary
  lang: Locale
}

export function ContactClient({ dict, lang }: Props) {
  const [form, setForm] = useState({
    name: '', origin: '', travelers: '2', destination: '', dates: '', message: ''
  })

  const waMsg = lang === 'es'
    ? 'Hola! Me gustaría diseñar una experiencia privada en Colombia con Alpha Tours.'
    : lang === 'en'
    ? "Hello! I'd like to design a private experience in Colombia with Alpha Tours."
    : 'Olá! Gostaria de criar uma experiência privada na Colômbia com a Alpha Tours.'

  const handleSend = () => {
    const lines = [
      lang === 'es' ? '¡Hola Alpha Tours! Quisiera diseñar una experiencia privada en Colombia.' :
      lang === 'en' ? "Hello Alpha Tours! I'd like to design a private experience in Colombia." :
      'Olá Alpha Tours! Gostaria de criar uma experiência privada na Colômbia.',
      '',
      `*Nombre / Name:* ${form.name}`,
      form.origin && `*Origen / Origin:* ${form.origin}`,
      `*Viajeros / Travelers:* ${form.travelers}`,
      form.destination && `*Destino / Destination:* ${form.destination}`,
      form.dates && `*Fechas / Dates:* ${form.dates}`,
      form.message && `\n*Mensaje / Message:* ${form.message}`,
    ].filter(Boolean).join('\n')

    window.open(waLink(lines), '_blank', 'noopener,noreferrer')
  }

  const input = "w-full bg-obsidian border border-slate/30 focus:border-gold/50 text-ivory font-sans text-sm font-300 px-4 py-3 outline-none transition-colors duration-300 placeholder:text-muted/30 rounded-sm"
  const label = "block font-sans text-[0.58rem] font-600 tracking-[0.15em] uppercase text-muted/60 mb-2"

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <section className="relative pt-[var(--nav-h)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#06080f] via-[#0d1520] to-[#08111e]" />
        <div className="absolute top-[20%] right-[10%] w-px h-[50vh] bg-gradient-to-b from-transparent via-gold/15 to-transparent" />
        <div className="relative z-10 site-container py-28">
          <span className="block font-sans text-[0.6rem] font-700 tracking-[0.3em] uppercase text-gold mb-5 flex items-center gap-3">
            <span className="block w-10 h-px bg-gold/50" />
            {dict.contact.eyebrow}
          </span>
          <h1 className="font-display font-300 text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] tracking-[-0.02em] text-ivory whitespace-pre-line">
            {dict.contact.title}
          </h1>
          <p className="font-sans text-sm font-300 text-silver/50 mt-5 max-w-[48ch]">
            {dict.contact.subtitle}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      {/* Main */}
      <section className="py-20">
        <div className="site-container grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Form */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-2xl font-300 italic text-silver/70 mb-8">
              {dict.contact.form.title}
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={label}>{dict.contact.form.name} *</label>
                  <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder={dict.contact.form.name} className={input} />
                </div>
                <div>
                  <label className={label}>{dict.contact.form.origin}</label>
                  <input type="text" value={form.origin} onChange={e => setForm(p => ({ ...p, origin: e.target.value }))}
                    placeholder={dict.contact.form.origin} className={input} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={label}>{dict.contact.form.destination}</label>
                  <select value={form.destination} onChange={e => setForm(p => ({ ...p, destination: e.target.value }))}
                    className={input}>
                    <option value="">{lang === 'es' ? 'Seleccionar...' : lang === 'en' ? 'Select...' : 'Selecionar...'}</option>
                    <option>Bogotá</option>
                    <option>Medellín</option>
                    <option>Cartagena</option>
                    <option>{lang === 'es' ? 'Eje Cafetero' : lang === 'en' ? 'Coffee Region' : 'Eixo Cafeteiro'}</option>
                    <option>{lang === 'es' ? 'Colombia Esencial (7d)' : lang === 'en' ? 'Essential Colombia (7d)' : 'Colômbia Essencial (7d)'}</option>
                    <option>{lang === 'es' ? 'Sin definir' : lang === 'en' ? 'Undecided' : 'A definir'}</option>
                  </select>
                </div>
                <div>
                  <label className={label}>{dict.contact.form.travelers}</label>
                  <select value={form.travelers} onChange={e => setForm(p => ({ ...p, travelers: e.target.value }))}
                    className={input}>
                    {['1','2','3','4','5','6','7','8','10+'].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className={label}>{dict.contact.form.dates}</label>
                <input type="text" value={form.dates} onChange={e => setForm(p => ({ ...p, dates: e.target.value }))}
                  placeholder={lang === 'es' ? 'Ej: Julio 2025, 5 noches' : lang === 'en' ? 'e.g. July 2025, 5 nights' : 'Ex: Julho 2025, 5 noites'}
                  className={input} />
              </div>

              <div>
                <label className={label}>{dict.contact.form.message}</label>
                <textarea rows={4} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder={dict.contact.form.message}
                  className={`${input} resize-none`} />
              </div>

              <button onClick={handleSend} disabled={!form.name}
                className="w-full flex items-center justify-center gap-3 bg-[#25d366] hover:bg-[#20c45a] disabled:opacity-40 disabled:cursor-not-allowed text-white font-sans text-[0.72rem] font-600 tracking-[0.15em] uppercase py-4 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-[#25d366]/25 rounded-sm">
                <WAIcon />
                {dict.contact.form.send}
              </button>

              <p className="text-center font-sans text-[0.62rem] text-muted/40">
                {lang === 'es' ? 'Se abrirá WhatsApp con tu mensaje pre-redactado' :
                 lang === 'en' ? 'WhatsApp will open with your pre-drafted message' :
                 'O WhatsApp será aberto com sua mensagem pré-redigida'}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-2 space-y-5">
            <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 border border-[#25d366]/20 hover:border-[#25d366]/50 bg-[#25d366]/5 hover:bg-[#25d366]/10 rounded-sm transition-all duration-300 group">
              <div className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <WAIcon size={20} />
              </div>
              <div>
                <p className="font-sans text-[0.62rem] font-700 tracking-[0.15em] uppercase text-[#25d366]/70 mb-0.5">WhatsApp</p>
                <p className="font-display text-lg font-300 text-ivory">{dict.contact.phone}</p>
                <p className="font-sans text-[0.65rem] text-muted/50">{dict.contact.hours}</p>
              </div>
            </a>

            <a href={`mailto:${dict.contact.emailAddr}`}
              className="flex items-center gap-4 p-6 border border-slate/20 hover:border-gold/25 rounded-sm transition-all duration-300 group">
              <div className="w-12 h-12 rounded-sm border border-gold/20 flex items-center justify-center flex-shrink-0 text-gold/60 group-hover:border-gold/40 group-hover:text-gold transition-all duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <p className="font-sans text-[0.62rem] font-700 tracking-[0.15em] uppercase text-gold/60 mb-0.5">Email</p>
                <p className="font-sans text-sm font-300 text-ivory/80">{dict.contact.emailAddr}</p>
              </div>
            </a>

            <div className="p-6 border border-slate/10 rounded-sm">
              <p className="font-sans text-[0.7rem] font-600 tracking-[0.15em] uppercase text-muted/50 mb-3">
                {lang === 'es' ? 'Idiomas de atención' : lang === 'en' ? 'Service languages' : 'Idiomas de atendimento'}
              </p>
              <div className="flex gap-2">
                {[['ES', 'Español'], ['EN', 'English'], ['PT', 'Português']].map(([code, name]) => (
                  <div key={code} className="flex-1 border border-gold/15 rounded-sm p-2 text-center">
                    <div className="font-sans text-[0.65rem] font-700 tracking-wider text-gold/70">{code}</div>
                    <div className="font-sans text-[0.6rem] text-muted/50">{name}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 border border-slate/10 rounded-sm">
              <p className="font-sans text-[0.62rem] font-300 text-muted/40 leading-relaxed">
                {dict.contact.legal}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

function WAIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}
