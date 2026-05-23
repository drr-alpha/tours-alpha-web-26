import type { Metadata } from 'next'
import type { Locale } from '@/i18n'
import { getDictionary } from '@/i18n'
import { HeroSection } from '@/components/sections/HeroSection'
import { MarqueeSection } from '@/components/sections/MarqueeSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { DestinationsSection } from '@/components/sections/DestinationsSection'
import { ExperiencesSection } from '@/components/sections/ExperiencesSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CTASection } from '@/components/sections/CTASection'

export async function generateMetadata({
  params,
}: {
  params: { lang: Locale }
}): Promise<Metadata> {
  const dict = getDictionary(params.lang)
  return {
    title: 'Alpha Tours Colombia · Experiencias Privadas de Lujo',
    description: dict.hero.subtitle,
  }
}

export default function HomePage({ params }: { params: { lang: Locale } }) {
  const dict = getDictionary(params.lang)

  return (
    <>
      <HeroSection dict={dict} lang={params.lang} />
      <MarqueeSection dict={dict} />
      <AboutSection dict={dict} lang={params.lang} />
      <DestinationsSection dict={dict} lang={params.lang} />
      <ExperiencesSection dict={dict} lang={params.lang} />
      <TestimonialsSection dict={dict} />
      <CTASection dict={dict} lang={params.lang} />
    </>
  )
}
