import { notFound } from 'next/navigation'
import { cache } from 'react'

import { DEFAULT_LOCALE, isLocale, localizePath, type Locale } from './config'
import { DICTIONARIES } from './dictionaries'

/*
 * The language of the current request, shared by every server component of the render.
 * Each layout/page calls resolveLocale(params) first; components then read it with
 * getLocale() / getT() instead of receiving it as a prop everywhere.
 */
const requestStore = cache(() => ({ locale: DEFAULT_LOCALE as Locale }))

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  requestStore().locale = locale
  return locale
}

export const getLocale = (): Locale => requestStore().locale

export const getT = () => DICTIONARIES[getLocale()]

/** Internal (Turkish-folder) path → public URL in the current language. */
export const href = (internalPath: string) => localizePath(internalPath, getLocale())

/** canonical + hreflang links for a page, from its internal path in each language. */
export function alternates(paths: Partial<Record<Locale, string>> | string) {
  const byLocale: Partial<Record<Locale, string>> =
    typeof paths === 'string' ? { tr: paths, en: paths } : paths
  const languages: Record<string, string> = {}
  for (const [locale, path] of Object.entries(byLocale) as [Locale, string][]) {
    languages[locale] = localizePath(path, locale)
  }
  const current = byLocale[getLocale()]
  return {
    canonical: current ? localizePath(current, getLocale()) : undefined,
    languages: { ...languages, 'x-default': languages[DEFAULT_LOCALE] ?? '/' },
  }
}
