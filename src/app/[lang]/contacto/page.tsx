import type { Locale } from '@/i18n'
import { getDictionary } from '@/i18n'
import { ContactClient } from './ContactClient'

export default function ContactPage({ params }: { params: { lang: Locale } }) {
  const dict = getDictionary(params.lang)
  return <ContactClient dict={dict} lang={params.lang} />
}
