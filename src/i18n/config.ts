/**
 * Languages and URL scheme.
 *
 * Turkish is the default and has no prefix (/hakkimda); other languages live under their
 * code with translated paths (/en/about). Internally every page sits under app/[locale]/
 * with the Turkish folder names, and the proxy rewrites public URLs onto them.
 */

export const LOCALES = ['tr', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'tr'

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value)

/** Turkish folder name → public path segment, per language. Turkish uses the folder names. */
const SEGMENTS: Partial<Record<Locale, Record<string, string>>> = {
  en: {
    hakkimda: 'about',
    'calisma-alanlari': 'practice-areas',
    blog: 'publications',
    basinda: 'press',
    sss: 'faq',
    iletisim: 'contact',
    kvkk: 'privacy-notice',
    'cerez-politikasi': 'cookie-policy',
  },
}

const prefix = (locale: Locale) => (locale === DEFAULT_LOCALE ? '' : `/${locale}`)

/** "/calisma-alanlari/is-hukuku" in "en" → "/en/practice-areas/is-hukuku" (query/hash kept). */
export function localizePath(internalPath: string, locale: Locale): string {
  const match = internalPath.match(/^([^?#]*)(.*)$/)!
  const [, path, rest] = match
  const parts = path.split('/').filter(Boolean)
  if (locale !== DEFAULT_LOCALE && parts[0]) {
    parts[0] = SEGMENTS[locale]?.[parts[0]] ?? parts[0]
  }
  const joined = parts.length ? `/${parts.join('/')}` : ''
  return `${prefix(locale)}${joined}${rest}` || '/'
}

/**
 * Public path → language and internal (Turkish-folder) path.
 * `canonical` is false when the URL uses a segment that belongs to another spelling,
 * e.g. /en/hakkimda (should be /en/about); the proxy redirects those.
 */
export function parsePublicPath(publicPath: string): {
  locale: Locale
  internal: string
  canonical: boolean
} {
  const parts = publicPath.split('/').filter(Boolean)
  let locale: Locale = DEFAULT_LOCALE
  let canonical = true

  if (isLocale(parts[0])) {
    locale = parts.shift() as Locale
    // the default language has no prefix: /tr/... is not canonical
    if (locale === DEFAULT_LOCALE) canonical = false
  }

  if (locale !== DEFAULT_LOCALE && parts[0]) {
    const map = SEGMENTS[locale] ?? {}
    const internal = Object.keys(map).find((tr) => map[tr] === parts[0])
    if (internal) parts[0] = internal
    else if (parts[0] in map) canonical = false // Turkish segment under /en
  }

  return { locale, internal: parts.length ? `/${parts.join('/')}` : '/', canonical }
}

/** The same page in another language (used by the language switcher). */
export const switchLocalePath = (publicPath: string, target: Locale) =>
  localizePath(parsePublicPath(publicPath).internal, target)

export const LOCALE_NAMES: Record<Locale, string> = { tr: 'Türkçe', en: 'English' }
export const HTML_LANG: Record<Locale, string> = { tr: 'tr', en: 'en' }
export const DATE_LOCALE: Record<Locale, string> = { tr: 'tr-TR', en: 'en-GB' }
export const OG_LOCALE: Record<Locale, string> = { tr: 'tr_TR', en: 'en_GB' }
