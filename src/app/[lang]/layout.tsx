import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import { getDictionary, locales, type Locale } from '@/i18n'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WAFloat } from '@/components/ui/WAFloat'
import '../globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
})

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale }
}): Promise<Metadata> {
  const dict = getDictionary(params.lang)
  const descriptions: Record<Locale, string> = {
    es: 'Alpha Tours Bogotá — Tours privados de lujo en Colombia. Experiencias editoriales, transporte privado, concierge 24/7. RNT 36691.',
    en: 'Alpha Tours Bogotá — Luxury private tours in Colombia. Editorial experiences, private transport, 24/7 concierge. RNT 36691.',
    pt: 'Alpha Tours Bogotá — Tours privados de luxo na Colômbia. Experiências editoriais, transporte privado, concierge 24/7. RNT 36691.',
  }

  return {
    metadataBase: new URL('https://www.alphatoursbogota.com'),
    title: {
      default: 'Alpha Tours Colombia · Experiencias Privadas de Lujo',
      template: '%s · Alpha Tours Colombia',
    },
    description: descriptions[params.lang],
    keywords: ['tours Colombia', 'tours privados Bogotá', 'luxury tours Colombia', 'Alpha Tours', 'turismo Colombia', 'travel Colombia'],
    openGraph: {
      type: 'website',
      locale: params.lang,
      url: `https://www.alphatoursbogota.com/${params.lang}`,
      siteName: 'Alpha Tours Colombia',
      images: [{ url: '/images/hero/bogota-hero.webp', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
    alternates: {
      canonical: `https://www.alphatoursbogota.com/${params.lang}`,
      languages: {
        es: 'https://www.alphatoursbogota.com/es',
        en: 'https://www.alphatoursbogota.com/en',
        pt: 'https://www.alphatoursbogota.com/pt',
      },
    },
    robots: { index: true, follow: true },
  }
}

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { lang: Locale }
}) {
  const dict = getDictionary(params.lang)

  return (
    <html lang={params.lang} className={`${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <link rel="icon" href="/images/logo/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#06080f" />
      </head>
      <body className="bg-obsidian text-ivory antialiased">
        <Navbar dict={dict} lang={params.lang} />
        <main>{children}</main>
        <Footer dict={dict} lang={params.lang} />
        <WAFloat dict={dict} lang={params.lang} />
      </body>
    </html>
  )
}
