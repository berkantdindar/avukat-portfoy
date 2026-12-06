import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import { SITE_CACHE_TAG } from '@/lib/cacheTags'
import { DATE_LOCALE, DEFAULT_LOCALE, LOCALES, type Locale } from '@/i18n/config'
import { getLocale, getT } from '@/i18n/server'
import type { Faq, Media, Post, PracticeArea, Press, SiteSetting } from '@/payload-types'

export const getPayloadClient = () => getPayload({ config })

/*
 * The Local API skips access control by default (overrideAccess: true).
 * Every public query below passes overrideAccess: false so the collection's
 * access rules apply — e.g. visitors never see draft posts.
 *
 * Queries run in the language of the current request (getLocale()). Missing translations of
 * settings, practice areas and FAQs fall back to Turkish; posts and press items are listed in
 * another language only when they have been translated (see `translatedOnly`).
 */

/**
 * Keeps a query's result across requests (Next.js data cache), keyed by its name, the current
 * language and its arguments. Pages that cannot be prerendered (page numbers in the URL, pages
 * rendered on first visit) then do not wake the database on every visit; a save in the panel
 * clears the tag, and anything older than an hour is refreshed anyway.
 */
const cachedQuery = <A extends unknown[], R>(name: string, query: (...args: A) => Promise<R>) => {
  const stored = unstable_cache(
    (_locale: Locale, ...args: A) => query(...args),
    ['payload', name],
    {
      tags: [SITE_CACHE_TAG],
      revalidate: 3600,
    },
  )
  return (...args: A) => stored(getLocale(), ...args)
}

/** In a non-default language, only documents whose title exists in that language. */
const translatedOnly = (): Where[] =>
  getLocale() === DEFAULT_LOCALE ? [] : [{ title: { exists: true } }]

/** Fallback off for lists filtered by translatedOnly, so the filter sees the real values. */
const listLocale = () =>
  getLocale() === DEFAULT_LOCALE
    ? { locale: getLocale() }
    : { locale: getLocale(), fallbackLocale: false as const }

/** Site settings are read by the layout and most pages; cache() dedupes them per request. */
export const getSiteSettings = cache(
  cachedQuery('siteSettings', async (): Promise<SiteSetting> => {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({
      slug: 'site-settings',
      locale: getLocale(),
      depth: 1,
      overrideAccess: false,
    })
    // name fields are required in the panel, but the global is empty until it is saved once
    return {
      ...settings,
      firstName: settings.firstName || 'Ad',
      lastName: settings.lastName || 'Soyad',
    }
  }),
)

export const getPracticeAreas = cache(
  cachedQuery('practiceAreas', async () => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'practice-areas',
      locale: getLocale(),
      sort: 'order',
      limit: 50,
      depth: 1,
      overrideAccess: false,
    })
    return docs as PracticeArea[]
  }),
)

export const getPracticeArea = cache(
  cachedQuery('practiceArea', async (slug: string) => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'practice-areas',
      locale: getLocale(),
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 1,
      overrideAccess: false,
    })
    return (docs[0] as PracticeArea | undefined) ?? null
  }),
)

type PostQuery = { type?: Post['type']; page?: number; limit?: number; excludeId?: number; onHome?: boolean }

export const getPosts = cachedQuery(
  'posts',
  async ({ type, page = 1, limit = 9, excludeId, onHome }: PostQuery = {}) => {
    const payload = await getPayloadClient()
    const and: Where[] = [{ _status: { equals: 'published' } }, ...translatedOnly()]
    if (type) and.push({ type: { equals: type } })
    if (excludeId) and.push({ id: { not_equals: excludeId } })
    if (onHome) and.push({ showOnHome: { equals: true } })

    const result = await payload.find({
      collection: 'posts',
      ...listLocale(),
      where: { and },
      sort: '-publishedAt',
      page,
      limit,
      depth: 1,
      overrideAccess: false,
    })
    return { ...result, docs: result.docs as Post[] }
  },
)

export const getPost = cache(
  cachedQuery('post', async (slug: string) => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'posts',
      ...listLocale(),
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: 'published' } },
          ...translatedOnly(),
        ],
      },
      limit: 1,
      depth: 1,
      overrideAccess: false,
    })
    return (docs[0] as Post | undefined) ?? null
  }),
)

export const getFaqs = cachedQuery(
  'faqs',
  async ({ practiceAreaId, limit = 200 }: { practiceAreaId?: number; limit?: number } = {}) => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'faqs',
      locale: getLocale(),
      where: practiceAreaId ? { practiceArea: { equals: practiceAreaId } } : undefined,
      sort: 'order',
      limit,
      depth: 1,
      overrideAccess: false,
    })
    return docs as Faq[]
  },
)

export const getPress = cachedQuery(
  'press',
  async ({ page = 1, limit = 12, onHome }: { page?: number; limit?: number; onHome?: boolean } = {}) => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'press',
      ...listLocale(),
      where: { and: [...translatedOnly(), ...(onHome ? [{ showOnHome: { equals: true } }] : [])] },
      sort: '-publishedAt',
      page,
      limit,
      depth: 1,
      overrideAccess: false,
    })
    return { ...result, docs: result.docs as Press[] }
  },
)

type SluggedCollection = 'practice-areas' | 'posts'

/**
 * A slug may come from another language (language switcher, old link). Finds the document by
 * its slug in any language and returns its slug in the current one: null if the document exists
 * but has no version in the current language, undefined if no document has that slug.
 */
// not cached: only reached when a slug is not found, and "undefined" would not survive the cache
export const findSlugInCurrentLocale = async (collection: SluggedCollection, slug: string) => {
  const payload = await getPayloadClient()
  for (const locale of LOCALES) {
    if (locale === getLocale()) continue
    const { docs } = await payload.find({
      collection,
      locale,
      fallbackLocale: false,
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      overrideAccess: false,
    })
    if (!docs[0]) continue
    const doc = await payload.findByID({
      collection,
      id: docs[0].id,
      locale: getLocale(),
      fallbackLocale: false,
      depth: 0,
      overrideAccess: false,
    })
    return (doc?.slug as string | null | undefined) ?? null
  }
  return undefined
}

/** The document's slug in every language that has one (for hreflang links). */
export const getSlugsByLocale = cachedQuery(
  'slugsByLocale',
  async (collection: SluggedCollection, id: number) => {
    const payload = await getPayloadClient()
    const entries = await Promise.all(
      LOCALES.map(async (locale) => {
        const doc = await payload
          .findByID({
            collection,
            id,
            locale,
            fallbackLocale: false,
            depth: 0,
            overrideAccess: false,
          })
          .catch(() => null)
        return [locale, doc?.slug ?? null] as const
      }),
    )
    return Object.fromEntries(entries.filter(([, slug]) => slug)) as Partial<
      Record<(typeof LOCALES)[number], string>
    >
  },
)

type ImageSize = 'thumbnail' | 'card' | 'wide'

/** Returns a usable image (url, size, alt) from an upload field, or null if empty. */
export const resolveImage = (media: number | Media | null | undefined, size?: ImageSize) => {
  if (!media || typeof media === 'number') return null
  const variant = size ? media.sizes?.[size] : undefined
  const url = variant?.url || media.url
  if (!url) return null
  return {
    url,
    width: variant?.width || media.width || 1200,
    height: variant?.height || media.height || 800,
    alt: media.alt || '',
  }
}

/** Turkish convention: surname in capitals → "Berkay Dinçer ŞENYOL" */
export const upperTR = (value: string) => value.toLocaleUpperCase('tr-TR')

export const fullName = (s: Pick<SiteSetting, 'firstName' | 'lastName'>) =>
  `${s.firstName} ${upperTR(s.lastName)}`

/** "Av. Berkay Dinçer ŞENYOL" (honorific in the current language) */
export const lawyerTitle = (s: Pick<SiteSetting, 'firstName' | 'lastName'>) =>
  `${getT().common.honorific} ${fullName(s)}`

/** "Berkay Dinçer Şenyol" → "BDŞ" */
export const initials = (s: Pick<SiteSetting, 'firstName' | 'lastName'>) =>
  upperTR(
    `${s.firstName} ${s.lastName}`
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join(''),
  )

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
export const roman = (n: number) => ROMAN[n - 1] ?? String(n)

export const formatDate = (iso?: string | null) =>
  iso
    ? new Intl.DateTimeFormat(DATE_LOCALE[getLocale()], {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(iso))
    : ''

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

/* ---------- address & Google Maps ---------- */

type AddressFields = Pick<SiteSetting, 'address' | 'mapQuery' | 'mapUrl'>

/**
 * District / city from the address: the last line, then its last comma-separated part,
 * without the postal code. "…, 16080 Osmangazi/Bursa" → "Osmangazi/Bursa"
 */
export const officeArea = (address?: string | null) =>
  address
    ?.trim()
    .split('\n')
    .pop()
    ?.split(',')
    .pop()
    ?.replace(/^\s*\d{5}\s*/, '')
    .trim() || null

/** Text Google Maps searches for: the explicit map query, otherwise the address on one line. */
const mapSearchText = (s: AddressFields) =>
  s.mapQuery?.trim() || s.address?.trim().split('\n').join(', ') || null

/** Link that opens the office on Google Maps (panel override wins). */
export const mapsPlaceUrl = (s: AddressFields) => {
  if (s.mapUrl?.trim()) return s.mapUrl.trim()
  const q = mapSearchText(s)
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : null
}

/** Link that opens turn-by-turn directions to the office from the visitor's location. */
export const mapsDirectionsUrl = (s: AddressFields) => {
  const q = mapSearchText(s)
  return q ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}` : null
}

/** Keyless Google Maps embed URL for an iframe. */
export const mapsEmbedUrl = (s: AddressFields) => {
  const q = mapSearchText(s)
  return q
    ? `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=${getLocale()}&z=17&output=embed`
    : null
}

/** "90 532 000 00 00" + message → https://wa.me/905320000000?text=... (null if no usable number) */
export const whatsappHref = (number?: string | null, message?: string | null) => {
  const digits = (number ?? '').replace(/\D/g, '')
  if (digits.length < 10) return null
  const text = message?.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''
  return `https://wa.me/${digits}${text}`
}
