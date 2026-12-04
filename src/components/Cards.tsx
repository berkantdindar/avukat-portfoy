import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { DATE_LOCALE } from '@/i18n/config'
import { getLocale, getT, href } from '@/i18n/server'
import type { Category, Post, PracticeArea } from '@/payload-types'
import { resolveImage } from '@/lib/payload'

import { LadyJustice } from './Ornaments'
import { practiceAreaIcon } from './practiceAreaIcons'

export const postTypeLabel = (type: Post['type']) => getT().publications.types[type] ?? type

const dayMonth = (iso: string) => {
  const d = new Date(iso)
  const locale = DATE_LOCALE[getLocale()]
  return {
    day: new Intl.DateTimeFormat(locale, { day: '2-digit' }).format(d),
    month: new Intl.DateTimeFormat(locale, { month: 'short' }).format(d).replace('.', ''),
    year: d.getFullYear(),
  }
}

export function PostCard({ post }: { post: Post }) {
  const image = resolveImage(post.coverImage, 'card')
  const category = typeof post.category === 'object' ? (post.category as Category | null) : null
  const date = post.publishedAt ? dayMonth(post.publishedAt) : null

  return (
    <Link href={href(`/blog/${post.slug}`)} className="post-card">
      <div className={`post-card__media${date ? ' post-card__media--badge' : ''}`}>
        <div className="post-card__clip">
          {image ? (
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 380px"
            />
          ) : (
            <div className="post-card__placeholder" aria-hidden="true">
              <LadyJustice />
            </div>
          )}
        </div>
        {date && (
          <time className="date-badge" dateTime={post.publishedAt!}>
            <span>
              <strong>{date.day}</strong>
              <span>{date.month}</span>
            </span>
          </time>
        )}
      </div>
      <div className="post-card__body">
        <div className="meta">
          <span className="meta__type">{postTypeLabel(post.type)}</span>
          {category && <span>{category.name}</span>}
          {date && <span>{date.year}</span>}
        </div>
        <h3>{post.title}</h3>
        {post.excerpt && <p>{post.excerpt}</p>}
        <span className="post-card__more">{getT().common.readMore}</span>
      </div>
    </Link>
  )
}

/**
 * Practice-area card: icon medallion with a turning dashed ring, gold corner brackets that
 * close into a full frame on hover, and a navy fill on hover.
 */
export function PracticeAreaCard({ area }: { area: PracticeArea }) {
  const Icon = practiceAreaIcon(area.icon)
  return (
    <article className="area">
      {/* large faint copy of the icon in the corner */}
      <Icon className="area__bg-icon" size={190} strokeWidth={0.8} aria-hidden="true" />
      <span className="area__icon" aria-hidden="true">
        <Icon size={28} strokeWidth={1.4} />
      </span>
      <h3>
        <Link href={href(`/calisma-alanlari/${area.slug}`)}>{area.title}</Link>
      </h3>
      <span className="area__rule" aria-hidden="true">
        <i />
      </span>
      {area.summary && <p>{area.summary}</p>}
      <span className="area__more" aria-hidden="true">
        {getT().common.learnMore}
        <span className="area__arrow">
          <ArrowRight size={13} />
        </span>
      </span>
    </article>
  )
}

/**
 * Card grid; `children` (e.g. a call-to-action tile) is placed after the cards.
 * `full` shows each summary whole; otherwise it is cut to two lines (home page, which fits one screen).
 */
export function PracticeAreaGrid({
  areas,
  full = false,
  children,
}: {
  areas: PracticeArea[]
  full?: boolean
  children?: ReactNode
}) {
  return (
    <div className={full ? 'areas areas--full' : 'areas'}>
      {areas.map((area) => (
        <PracticeAreaCard key={area.id} area={area} />
      ))}
      {children}
    </div>
  )
}
