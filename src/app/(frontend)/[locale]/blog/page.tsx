import type { Metadata } from 'next'
import Link from 'next/link'

import { PostCard } from '@/components/Cards'
import { PageHero } from '@/components/PageHero'
import { POST_TYPES, type PostType } from '@/collections/Posts'
import { alternates, getT, href, resolveLocale } from '@/i18n/server'
import { getPosts } from '@/lib/payload'
import { metaDescription } from '@/lib/meta'

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<Record<string, string | undefined>>
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT()
  return {
    title: t.publications.metaTitle,
    description: await metaDescription(t.publications.metaDescription),
    alternates: alternates('/blog'),
  }
}

export default async function BlogPage({ params, searchParams }: Props) {
  await resolveLocale(params)
  const t = getT()
  // query names and values are in the page's language: ?tur=makale / ?type=article
  const names = t.publications.params
  const valueToType: Record<string, PostType> = { [names.article]: 'article', [names.blog]: 'blog' }
  const query = await searchParams
  const typeValue = query[names.type]
  // unknown values (e.g. old ?tur=haber links) fall back to showing everything
  const type = typeValue && Object.hasOwn(valueToType, typeValue) ? valueToType[typeValue] : undefined
  const page = Math.max(1, Number(query[names.page]) || 1)

  const result = await getPosts({ type, page, limit: 9 })

  const listHref = (ty?: PostType, p?: number) => {
    const qs = new URLSearchParams()
    if (ty) qs.set(names.type, names[ty])
    if (p && p > 1) qs.set(names.page, String(p))
    const s = qs.toString()
    return href(s ? `/blog?${s}` : '/blog')
  }

  return (
    <>
      <PageHero
        label={t.publications.label}
        title={t.publications.title}
        description={t.publications.description}
        crumbs={[{ label: t.publications.label }]}
      />

      <section className="section">
        <div className="container">
          <nav className="tabs" aria-label={t.publications.typeNav}>
            <Link href={listHref()} className="tab" aria-current={!type ? 'page' : undefined}>
              {t.publications.all}
            </Link>
            {POST_TYPES.map(({ value }) => (
              <Link
                key={value}
                href={listHref(value)}
                className="tab"
                aria-current={type === value ? 'page' : undefined}
              >
                {t.publications.types[value]}
              </Link>
            ))}
          </nav>

          {result.docs.length > 0 ? (
            <div className="grid grid--3">
              {result.docs.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="empty">{t.publications.empty}</p>
          )}

          {result.totalPages > 1 && (
            <nav className="pagination" aria-label={t.common.pagination}>
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) =>
                p === result.page ? (
                  <span key={p} aria-current="page">
                    {p}
                  </span>
                ) : (
                  <Link key={p} href={listHref(type, p)}>
                    {p}
                  </Link>
                ),
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  )
}
