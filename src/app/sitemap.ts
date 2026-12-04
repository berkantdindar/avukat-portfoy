/*
 * /sitemap.xml: every public page in every language, with links between the language
 * versions, so search engines find new posts and practice areas quickly.
 */
import config from '@payload-config'
import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'

import { LOCALES, localizePath, type Locale } from '@/i18n/config'
import { absoluteUrl } from '@/lib/seo'

export const revalidate = 3600

type Entry = MetadataRoute.Sitemap[number]

/** Pages without a database record (internal Turkish-folder paths) and their priority. */
const STATIC_PAGES: [string, number, Entry['changeFrequency']][] = [
  ['/', 1, 'weekly'],
  ['/hakkimda', 0.8, 'monthly'],
  ['/calisma-alanlari', 0.9, 'monthly'],
  ['/blog', 0.8, 'weekly'],
  ['/basinda', 0.5, 'monthly'],
  ['/sss', 0.7, 'monthly'],
  ['/iletisim', 0.8, 'yearly'],
  ['/kvkk', 0.2, 'yearly'],
  ['/cerez-politikasi', 0.2, 'yearly'],
]

/** One entry per language, each listing all language versions as alternates. */
function entries(
  paths: Partial<Record<Locale, string>>,
  rest: Omit<Entry, 'url' | 'alternates'>,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    (Object.entries(paths) as [Locale, string][]).map(([locale, path]) => [locale, absoluteUrl(localizePath(path, locale))]),
  )
  return Object.values(languages).map((url) => ({ url, alternates: { languages }, ...rest }))
}

type Localized = string | Partial<Record<Locale, string | null>> | null | undefined

/** Localized slug (queried with locale "all") → internal path per language that has one. */
const pathsFor = (slug: Localized, folder: string) =>
  Object.fromEntries(
    LOCALES.flatMap((locale) => {
      const value = typeof slug === 'object' && slug ? slug[locale] : locale === 'tr' ? slug : null
      return value ? [[locale, `${folder}/${value}`]] : []
    }),
  ) as Partial<Record<Locale, string>>

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })
  const query = { locale: 'all' as const, depth: 0, limit: 1000, pagination: false, overrideAccess: false }
  const [posts, areas] = await Promise.all([
    payload.find({ collection: 'posts', ...query, where: { _status: { equals: 'published' } } }),
    payload.find({ collection: 'practice-areas', ...query }),
  ])

  const allLocales = (path: string) => Object.fromEntries(LOCALES.map((l) => [l, path]))

  return [
    ...STATIC_PAGES.flatMap(([path, priority, changeFrequency]) =>
      entries(allLocales(path), { priority, changeFrequency }),
    ),
    ...areas.docs.flatMap((area) =>
      entries(pathsFor(area.slug as Localized, '/calisma-alanlari'), {
        lastModified: area.updatedAt,
        priority: 0.8,
        changeFrequency: 'monthly',
      }),
    ),
    ...posts.docs.flatMap((post) =>
      entries(pathsFor(post.slug as Localized, '/blog'), {
        lastModified: post.updatedAt,
        priority: 0.6,
        changeFrequency: 'yearly',
      }),
    ),
  ]
}
