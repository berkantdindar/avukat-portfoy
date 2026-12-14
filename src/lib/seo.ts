/*
 * Shared search-engine helpers: the site's public address, description length, the city
 * in page titles and descriptions, and schema.org structured data.
 */
import type { Locale } from '@/i18n/config'
import type { SiteSetting } from '@/payload-types'

/**
 * Public address of the site, used for absolute links (sitemap, structured data, share
 * previews). Must be set in production: NEXT_PUBLIC_SITE_URL=https://www.alanadi.com
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/**
 * Search engines may index the site only when ALLOW_INDEXING=true: set it at launch, on the real
 * domain. Until then (test address, local) robots.txt closes everything and pages say "noindex".
 */
export const INDEXING_ALLOWED = process.env.ALLOW_INDEXING === 'true'

export const absoluteUrl =(path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`)

/** Google shows about 155 characters: cut at a sentence, or failing that a word, end. */
export function clipDescription(text: string | null | undefined, max = 155): string | undefined {
  const clean = (text ?? '').replace(/\s+/g, ' ').trim()
  if (!clean) return undefined
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const sentence = cut.lastIndexOf('. ')
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–-]$/, '')}…`
}

const BACK_VOWELS = 'aıou'
const VOWELS = 'aeıioöuü'
const HARD_CONSONANTS = 'fstkçşhp'

/** Turkish locative with apostrophe, following vowel harmony: Bursa’da, İzmir’de, Muş’ta. */
export function locativeTR(word: string): string {
  const lower = word.toLocaleLowerCase('tr-TR')
  const lastVowel = [...lower].reverse().find((c) => VOWELS.includes(c)) ?? 'a'
  const hard = HARD_CONSONANTS.includes(lower.at(-1) ?? '')
  return `${word}’${hard ? 't' : 'd'}${BACK_VOWELS.includes(lastVowel) ? 'a' : 'e'}`
}

/** "in Bursa" / "Bursa’da", for descriptions; empty when no city is set. */
export const inCity = (city: string | null | undefined, locale: Locale) =>
  city ? (locale === 'tr' ? locativeTR(city) : `in ${city}`) : ''

/** Fills {name}, {city} and {inCity} placeholders of a dictionary text. */
export const fillMeta = (text: string, values: { name: string; city?: string | null; locale: Locale }) =>
  text
    .replace(/\{name\}/g, values.name)
    .replace(/\{inCity\}/g, inCity(values.city, values.locale))
    .replace(/\{city\}/g, values.city ?? '')
    .replace(/\s+([,.;:])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .replace(/^\p{Ll}/u, (c) => c.toLocaleUpperCase(values.locale))

/* ------------------------------------------------------------------ structured data */

/** Address textarea → schema.org PostalAddress. Last line: "16080 Osmangazi / Bursa". */
export function postalAddress(address: string | null | undefined, city: string | null | undefined) {
  const text = (address ?? '').trim()
  // one part per line; an address written on a single line is split at its commas
  const lines = (text.includes('\n') ? text.split('\n') : text.split(','))
    .map((l) => l.trim())
    .filter(Boolean)
  if (!lines.length) return undefined
  const tail = lines.at(-1)!
  const last = lines.length > 1 && /\b\d{5}\b|\//.test(tail) ? tail : ''
  const postalCode = last.match(/\b\d{5}\b/)?.[0]
  const [district, region] = last
    .replace(/\b\d{5}\b/, '')
    .split('/')
    .map((s) => s.trim())
  return {
    '@type': 'PostalAddress',
    streetAddress: (last ? lines.slice(0, -1) : lines).join(', '),
    ...(postalCode && { postalCode }),
    ...(district && { addressLocality: district }),
    addressRegion: region || city || undefined,
    addressCountry: 'TR',
  }
}

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
/** Day names as written in the panel (Turkish and English, full or short), in week order. */
const DAY_NAMES = [
  /pazartesi|\bpzt\b|monday|\bmon\b/i,
  /\bsal[ıi]\b|tuesday|\btue\b/i,
  /çarşamba|carsamba|\bçar\b|wednesday|\bwed\b/i,
  /perşembe|persembe|\bper\b|thursday|\bthu\b/i,
  /\bcuma\b|friday|\bfri\b/i,
  /cumartesi|\bcmt\b|saturday|\bsat\b/i,
  /pazar\b(?!tesi)|\bpaz\b|sunday|\bsun\b/i,
]

/**
 * Working hours text → opening hours for search engines. Understands "Hafta içi 09:00 – 18:00",
 * "Weekdays 9:00–18:00" and day ranges such as "Pazartesi – Cumartesi 09.00 – 19.00".
 */
export function openingHours(text: string | null | undefined) {
  const value = text ?? ''
  const times = value.match(/\b(\d{1,2})[:.](\d{2})\b/g)
  if (!times || times.length < 2) return undefined
  const named = DAY_NAMES.flatMap((pattern, day) => {
    const at = value.search(pattern)
    return at < 0 ? [] : [{ day, at }]
  }).sort((a, b) => a.at - b.at)
  let days: string[]
  if (named.length >= 2) {
    // "Pazartesi – Cumartesi": every day from the first named to the second
    const [from, to] = [named[0].day, named[1].day]
    days = from <= to ? WEEK.slice(from, to + 1) : []
  } else if (/hafta ?i[çc]i|weekday/i.test(value)) {
    days = WEEK.slice(0, 5)
  } else {
    days = []
  }
  if (!days.length) return undefined
  const pad = (t: string) => t.replace('.', ':').padStart(5, '0')
  return [{ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: pad(times[0]), closes: pad(times[1]) }]
}

/** True for a link to an actual profile, not just the network's home page (e.g. https://x.com/). */
export const isProfileUrl = (url: string | null | undefined): url is string => {
  if (!url) return false
  try {
    return new URL(url).pathname.replace(/\/+$/, '') !== ''
  } catch {
    return false
  }
}

/** Social profile links that point to an actual profile, not just the network's home page. */
export const profileLinks = (s: Pick<SiteSetting, 'linkedin' | 'instagram' | 'x'>) =>
  [s.linkedin, s.instagram, s.x].filter(isProfileUrl)

export const OFFICE_ID = `${SITE_URL}/#office`
export const PERSON_ID = `${SITE_URL}/#lawyer`
export const WEBSITE_ID = `${SITE_URL}/#website`

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
