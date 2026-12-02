import { ArrowLeft, Calendar, Info } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PostCard, postTypeLabel } from '@/components/Cards'
import { AppointmentStrip } from '@/components/AppointmentStrip'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import type { Category } from '@/payload-types'
import { formatDate, getPost, getPosts, getSiteSettings, initials, lawyerTitle, resolveImage } from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  const image = resolveImage(post.coverImage, 'wide')
  const title = post.seo?.title || post.title
  const description = post.seo?.description || post.excerpt || undefined
  return {
    title,
    description,
    openGraph: {
      type: 'article',
      title,
      description,
      publishedTime: post.publishedAt || undefined,
      images: image ? [{ url: image.url, width: image.width, height: image.height }] : undefined,
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const [settings, related] = await Promise.all([
    getSiteSettings(),
    getPosts({ limit: 3, excludeId: post.id }),
  ])
  const cover = resolveImage(post.coverImage, 'wide')
  const category = typeof post.category === 'object' ? (post.category as Category | null) : null

  return (
    <>
      <PageHero title={post.title} crumbs={[{ href: '/blog', label: 'Yayınlar' }, { label: post.title }]}>
        <div className="article-meta">
          <span className="article-meta__type">{postTypeLabel(post.type)}</span>
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              <Calendar size={15} aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </time>
          )}
          {category && <span>{category.name}</span>}
        </div>
      </PageHero>

      <article className="section">
        <div className="container container--narrow">
          {cover && (
            <div className="article-cover">
              <Image
                src={cover.url}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes="(max-width: 840px) 100vw, 840px"
                priority
              />
            </div>
          )}

          <RichText data={post.content} />

          <div className="author-box">
            <span className="emblem" aria-hidden="true">
              {initials(settings)}
            </span>
            <div>
              <strong>{lawyerTitle(settings)}</strong>
              <span>{['Avukat', settings.bar].filter(Boolean).join(' · ')}</span>
            </div>
          </div>

          <aside className="notice">
            <Info size={18} aria-hidden="true" />
            <p>
              Bu yazı genel bilgilendirme amacıyla hazırlanmıştır ve hukuki danışmanlık niteliği
              taşımaz. Somut durumunuz için bir avukata danışmanız önerilir.
            </p>
          </aside>

          <div style={{ marginTop: 48 }}>
            <AppointmentStrip
              settings={settings}
              title="Benzer bir durumla mı karşılaştınız?"
              text="Somut durumunuzu değerlendirmek için ön görüşme planlayabilirsiniz."
            />
          </div>

          <div style={{ marginTop: 40 }}>
            <Link href="/blog" className="text-link">
              <ArrowLeft size={15} aria-hidden="true" /> Tüm yayınlar
            </Link>
          </div>
        </div>
      </article>

      {related.docs.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="overline">Diğer yayınlar</span>
                <h2 className="section-title">İlgili yazılar</h2>
              </div>
            </div>
            <div className="grid grid--3">
              {related.docs.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
