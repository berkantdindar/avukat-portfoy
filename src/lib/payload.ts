import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Faq, Media, Post, PracticeArea, Press, SiteSetting } from '@/payload-types'

export const getPayloadClient = () => getPayload({ config })

/*
 * The Local API skips access control by default (overrideAccess: true).
 * Every public query below passes overrideAccess: false so the collection's
 * access rules apply — e.g. visitors never see draft posts.
 */

/** Site settings are read by the layout and most pages; cache() dedupes them per request. */
export const getSiteSettings = cache(async (): Promise<SiteSetting> => {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({
    slug: 'site-settings',
    depth: 1,
    overrideAccess: false,
  })
  // name fields are required in the panel, but the global is empty until it is saved once
  return {
    ...settings,
    firstName: settings.firstName || 'Ad',
    lastName: settings.lastName || 'Soyad',
  }
})

export const getPracticeAreas = cache(async () => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'practice-areas',
    sort: 'order',
    limit: 50,
    depth: 1,
    overrideAccess: false,
  })
  return docs as PracticeArea[]
})

export const getPracticeArea = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'practice-areas',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    overrideAccess: false,
  })
  return (docs[0] as PracticeArea | undefined) ?? null
})

type PostQuery = { type?: Post['type']; page?: number; limit?: number; excludeId?: number }

export const getPosts = async ({ type, page = 1, limit = 9, excludeId }: PostQuery = {}) => {
  const payload = await getPayloadClient()
  const and: Where[] = [{ _status: { equals: 'published' } }]
  if (type) and.push({ type: { equals: type } })
  if (excludeId) and.push({ id: { not_equals: excludeId } })

  const result = await payload.find({
    collection: 'posts',
    where: { and },
    sort: '-publishedAt',
    page,
    limit,
    depth: 1,
    overrideAccess: false,
  })
  return { ...result, docs: result.docs as Post[] }
}

export const getPost = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    limit: 1,
    depth: 1,
    overrideAccess: false,
  })
  return (docs[0] as Post | undefined) ?? null
})

export const getFaqs = async ({ practiceAreaId, limit = 200 }: { practiceAreaId?: number; limit?: number } = {}) => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'faqs',
    where: practiceAreaId ? { practiceArea: { equals: practiceAreaId } } : undefined,
    sort: 'order',
    limit,
    depth: 1,
    overrideAccess: false,
  })
  return docs as Faq[]
}

export const getPress = async ({ page = 1, limit = 12 }: { page?: number; limit?: number } = {}) => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'press',
    sort: '-publishedAt',
    page,
    limit,
    depth: 1,
    overrideAccess: false,
  })
  return { ...result, docs: result.docs as Press[] }
}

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

/** "Av. Berkay Dinçer ŞENYOL" */
export const lawyerTitle = (s: Pick<SiteSetting, 'firstName' | 'lastName'>) => `Av. ${fullName(s)}`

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
    ? new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(iso),
      )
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
  return q ? `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=tr&z=17&output=embed` : null
}

/** "90 532 000 00 00" + message → https://wa.me/905320000000?text=... (null if no usable number) */
export const whatsappHref = (number?: string | null, message?: string | null) => {
  const digits = (number ?? '').replace(/\D/g, '')
  if (digits.length < 10) return null
  const text = message?.trim() ? `?text=${encodeURIComponent(message.trim())}` : ''
  return `https://wa.me/${digits}${text}`
}
