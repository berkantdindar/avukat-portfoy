/*
 * Share image of a post: its title on the navy card, over the cover photo when there is one.
 */
import { SHARE_SIZE, shareCard, shareContext } from '@/lib/shareCard'
import { absoluteUrl } from '@/lib/seo'
import type { Category, Media } from '@/payload-types'

export const size = SHARE_SIZE
export const contentType = 'image/png'
export const alt = 'Yazı kapağı'
export const revalidate = 3600

const TYPE_LABEL = {
  tr: { article: 'Makale', blog: 'Blog' },
  en: { article: 'Article', blog: 'Blog' },
} as const

export default async function PostImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params
  const { locale, payload, name, host } = await shareContext(raw)
  const { docs } = await payload.find({
    collection: 'posts',
    locale,
    where: { slug: { equals: decodeURIComponent(slug) }, _status: { equals: 'published' } },
    limit: 1,
    depth: 1,
  })
  const post = docs[0]
  const category = post && typeof post.category === 'object' ? (post.category as Category | null) : null
  const cover = post && typeof post.coverImage === 'object' ? (post.coverImage as Media | null) : null
  const coverUrl = cover?.sizes?.wide?.url || cover?.url

  return shareCard({
    overline: [post ? TYPE_LABEL[locale][post.type] : null, category?.name]
      .filter(Boolean)
      .join('  ·  ')
      .toLocaleUpperCase(locale),
    title: post?.title ?? name,
    footer: [name, host].join('  ·  '),
    background: coverUrl ? absoluteUrl(coverUrl) : undefined,
  })
}
