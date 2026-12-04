import { getLocale } from '@/i18n/server'

import { getSiteSettings, lawyerTitle } from './payload'
import { clipDescription, fillMeta } from './seo'

/**
 * Meta description from a dictionary text: fills {name}, {city}, {inCity} and any extra
 * placeholders (e.g. {areas}), then trims it to the length Google shows.
 */
export async function metaDescription(text: string, extra: Record<string, string> = {}) {
  const settings = await getSiteSettings()
  const filled = Object.entries(extra).reduce((acc, [key, value]) => acc.replaceAll(`{${key}}`, value), text)
  return clipDescription(fillMeta(filled, { name: lawyerTitle(settings), city: settings.city, locale: getLocale() }))
}
