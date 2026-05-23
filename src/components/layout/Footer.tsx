import Link from 'next/link'
import Image from 'next/image'
import type { Dictionary } from '@/i18n/es'
import type { Locale } from '@/i18n'
import { waLink } from '@/lib/utils'

interface FooterProps {
  dict: Dictionary
  lang: Locale
}

export function Footer({ dict, lang }: FooterProps) {
  const base = `/${lang}`
  const waMsg = lang === 'es'
    ? 'Hola! Me gustaría información sobre Alpha Tours.'
    : lang === 'en'
    ? 'Hello! I\'d like information about Alpha Tours.'
    : 'Olá! Gostaria de informações sobre a Alpha Tours.'

  return (
    <footer className="bg-obsidian-2 border-t border-gold/10">
      {/* Top band */}
      <div className="border-b border-slate/20">
        <div className="site-container py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={base}>
              <Image
                src="/images/logo/alpha-tours-white.svg"
                alt="Alpha Tours Colombia"
                width={140}
                height={70}
                className="h-10 w-auto mb-6 opacity-90"
              />
            </Link>
            <p className="font-display text-lg font-300 italic text-silver/70 leading-relaxed mb-6 whitespace-pre-line">
              {dict.footer.tagline}
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-slate/40 flex items-center justify-center text-muted hover:border-[#25d366] hover:text-[#25d366] transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={15} />
              </a>
              <a
                href="mailto:info@alphatoursbogota.com"
                className="w-9 h-9 rounded-full border border-slate/40 flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-colors duration-300"
                aria-label="Email"
              >
                <EmailIcon size={15} />
              </a>
              <a
                href="https://www.alphatoursbogota.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-slate/40 flex items-center justify-center text-muted hover:border-silver hover:text-silver transition-colors duration-300"
                aria-label="Website"
              >
                <WebIcon size={15} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-sans text-[0.6rem] font-700 tracking-[0.25em] uppercase text-gold mb-5">
              {dict.footer.nav.title}
            </h4>
            <ul className="space-y-2.5">
              {dict.footer.nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`${base}${link.href}`}
                    className="font-sans text-sm text-silver/60 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-sans text-[0.6rem] font-700 tracking-[0.25em] uppercase text-gold mb-5">
              {dict.footer.destinations.title}
            </h4>
            <ul className="space-y-2.5">
              {dict.footer.destinations.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`${base}${link.href}`}
                    className="font-sans text-sm text-silver/60 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-[0.6rem] font-700 tracking-[0.25em] uppercase text-gold mb-5">
              {dict.footer.contact.title}
            </h4>
            <div className="space-y-3">
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-sans text-sm text-silver/60 hover:text-[#25d366] transition-colors duration-300 group"
              >
                <WhatsAppIcon size={14} />
                +57 311 503 8476
              </a>
              <a
                href="mailto:info@alphatoursbogota.com"
                className="flex items-center gap-2.5 font-sans text-sm text-silver/60 hover:text-gold transition-colors duration-300"
              >
                <EmailIcon size={14} />
                info@alphatoursbogota.com
              </a>
              <a
                href="https://www.alphatoursbogota.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-sans text-sm text-silver/60 hover:text-silver transition-colors duration-300"
              >
                <WebIcon size={14} />
                alphatoursbogota.com
              </a>
              <p className="font-sans text-xs text-muted/60 pt-1">
                {dict.contact.hours}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="site-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-sans text-[0.65rem] text-muted/50 text-center sm:text-left">
          {dict.footer.legal}
        </p>
        <p className="font-sans text-[0.65rem] text-muted/50 text-center sm:text-right">
          {dict.footer.rights}
        </p>
      </div>
    </footer>
  )
}

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )
}

function EmailIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}

function WebIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  )
}
