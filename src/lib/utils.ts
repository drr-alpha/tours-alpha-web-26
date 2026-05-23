export const WA_NUMBER = '573115038476'
export const WA_BASE = `https://wa.me/${WA_NUMBER}`

export function waLink(message: string): string {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .trim()
}
