import { ArrowLeft, Calendar, Info } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect, redirect } from 'next/navigation'

import { AppointmentStrip } from '@/components/AppointmentStrip'
import { PostCard, postTypeLabel } from '@/components/Cards'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { ArticleJsonLd } from '@/components/StructuredData'
import { OG_LOCALE } from '@/i18n/config'
import { alternates, getT, href, resolveLocale } from '@/i18n/server'
import type { Category } from '@/payload-types'
import {
  findSlugInCurrentLocale,
  formatDate,
  getPost,
  getPosts,
  getSiteSettings,
  getSlugsByLocale,
  initials,
  lawyerTitle,
  resolveImage,
} from '@/lib/payload'
import { clipDescription } from '@/lib/seo'

export const revalidate = 3600

/** No page is built in advance: each one is rendered on its first visit, then served from cache. */
export const generateStaticParams = () => []

type Props = { params: Promise<{ locale: string; slug: string }> }

const pathFor = (slug: string) => `/blog/${slug}`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const post = await getPost(decodeURIComponent((await params).slug))
  if (!post) return {}
  const [settings, slugs] = await Promise.all([getSiteSettings(), getSlugsByLocale('posts', post.id)])
  const title = post.seo?.title || post.title
  const description = clipDescription(post.seo?.description || post.excerpt)
  const category = typeof post.category === 'object' ? (post.category as Category | null) : null
  return {
    title,
    description,
    alternates: alternates(Object.fromEntries(Object.entries(slugs).map(([l, s]) => [l, pathFor(s)]))),
    // a page-level openGraph replaces the layout's, so the shared fields are repeated here
    openGraph: {
      type: 'article',
      title,
      description,
      url: href(pathFor(post.slug)),
      siteName: lawyerTitle(settings),
      locale: OG_LOCALE[locale],
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt,
      authors: [lawyerTitle(settings)],
      ...(category && { section: category.name }),
      // share image: ./opengraph-image.tsx (title over the cover photo, if any)
    },
  }
}

export default async function PostPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const slug = decodeURIComponent((await params).slug)
  const post = await getPost(slug)
  if (!post) {
    // slug from the other language: go to this language's version if it exists
    const translated = await findSlugInCurrentLocale('posts', slug)
    if (translated) permanentRedirect(href(pathFor(translated)))
    // the post exists but is not translated yet: show this language's publication list
    if (translated === null) redirect(href('/blog'))
    notFound()
  }

  const [settings, related] = await Promise.all([
    getSiteSettings(),
    getPosts({ limit: 3, excludeId: post.id }),
  ])
  const cover = resolveImage(post.coverImage, 'wide')
  const category = typeof post.category === 'object' ? (post.category as Category | null) : null

  return (
    <>
      <ArticleJsonLd
        post={post}
        url={href(pathFor(post.slug))}
        description={clipDescription(post.seo?.description || post.excerpt)}
      />
      <PageHero
        title={post.title}
        crumbs={[{ href: href('/blog'), label: t.publications.label }, { label: post.title }]}
      >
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
              <span>{[t.common.lawyer, settings.bar].filter(Boolean).join(' · ')}</span>
            </div>
          </div>

          <aside className="notice">
            <Info size={18} aria-hidden="true" />
            <p>{t.publications.disclaimer}</p>
          </aside>

          <div style={{ marginTop: 48 }}>
            <AppointmentStrip
              settings={settings}
              title={t.appointmentStrip.postTitle}
              text={t.appointmentStrip.postText}
            />
          </div>

          <div style={{ marginTop: 40 }}>
            <Link href={href('/blog')} className="text-link">
              <ArrowLeft size={15} aria-hidden="true" /> {t.home.allPublications}
            </Link>
          </div>
        </div>
      </article>

      {related.docs.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="overline">{t.publications.relatedOverline}</span>
                <h2 className="section-title">{t.publications.relatedTitle}</h2>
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
