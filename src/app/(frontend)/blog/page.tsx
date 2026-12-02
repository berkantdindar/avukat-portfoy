import type { Metadata } from 'next'
import Link from 'next/link'

import { PostCard } from '@/components/Cards'
import { PageHero } from '@/components/PageHero'
import { POST_TYPES, type PostType } from '@/collections/Posts'
import { getPosts } from '@/lib/payload'

export const metadata: Metadata = {
  title: 'Yayınlar',
  description: 'Hukuki gelişmeler ve mevzuat üzerine makale ve blog yazıları.',
}

type Props = { searchParams: Promise<{ tur?: string; sayfa?: string }> }

/** Turkish query values in the URL (?tur=makale) map to the English values stored in the DB. */
const TYPE_PARAM: Record<string, PostType> = { blog: 'blog', makale: 'article' }
const PARAM_FOR_TYPE: Record<PostType, string> = { blog: 'blog', article: 'makale' }

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams
  // unknown values (e.g. old ?tur=haber links) fall back to showing everything
  const type = params.tur && Object.hasOwn(TYPE_PARAM, params.tur) ? TYPE_PARAM[params.tur] : undefined
  const page = Math.max(1, Number(params.sayfa) || 1)

  const result = await getPosts({ type, page, limit: 9 })

  const href = (t?: PostType, p?: number) => {
    const qs = new URLSearchParams()
    if (t) qs.set('tur', PARAM_FOR_TYPE[t])
    if (p && p > 1) qs.set('sayfa', String(p))
    const s = qs.toString()
    return s ? `/blog?${s}` : '/blog'
  }

  return (
    <>
      <PageHero
        label="Yayınlar"
        title="Makale ve yazılar"
        description="Hukuki gelişmeler, mevzuat değişiklikleri ve bilgilendirici yazılar."
        crumbs={[{ label: 'Yayınlar' }]}
      />

      <section className="section">
        <div className="container">
          <nav className="tabs" aria-label="Yayın türü">
            <Link href={href()} className="tab" aria-current={!type ? 'page' : undefined}>
              Tümü
            </Link>
            {POST_TYPES.map((t) => (
              <Link
                key={t.value}
                href={href(t.value)}
                className="tab"
                aria-current={type === t.value ? 'page' : undefined}
              >
                {t.label}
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
            <p className="empty">Bu bölümde henüz yayın bulunmuyor.</p>
          )}

          {result.totalPages > 1 && (
            <nav className="pagination" aria-label="Sayfalar">
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) =>
                p === result.page ? (
                  <span key={p} aria-current="page">
                    {p}
                  </span>
                ) : (
                  <Link key={p} href={href(type, p)}>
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
