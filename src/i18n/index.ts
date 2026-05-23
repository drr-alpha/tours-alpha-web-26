import { es } from './es'
import { en } from './en'
import { pt } from './pt'

export type Locale = 'es' | 'en' | 'pt'
export type Dictionary = typeof es

export const locales: Locale[] = ['es', 'en', 'pt']
export const defaultLocale: Locale = 'es'

const dictionaries = { es, en, pt }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale]
}

export function getLocalizedPath(locale: Locale, path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `/${locale}${cleanPath}`
}
