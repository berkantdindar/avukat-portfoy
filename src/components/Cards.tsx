import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import type { Category, Post, PracticeArea } from '@/payload-types'
import { POST_TYPES } from '@/collections/Posts'
import { resolveImage } from '@/lib/payload'

import { LadyJustice } from './Ornaments'
import { practiceAreaIcon } from './practiceAreaIcons'

export const postTypeLabel = (type: Post['type']) =>
  POST_TYPES.find((t) => t.value === type)?.label ?? type

const dayMonth = (iso: string) => {
  const d = new Date(iso)
  return {
    day: new Intl.DateTimeFormat('tr-TR', { day: '2-digit' }).format(d),
    month: new Intl.DateTimeFormat('tr-TR', { month: 'short' }).format(d).replace('.', ''),
    year: d.getFullYear(),
  }
}

export function PostCard({ post }: { post: Post }) {
  const image = resolveImage(post.coverImage, 'card')
  const category = typeof post.category === 'object' ? (post.category as Category | null) : null
  const date = post.publishedAt ? dayMonth(post.publishedAt) : null

  return (
    <Link href={`/blog/${post.slug}`} className="post-card">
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
        <span className="post-card__more">Devamını oku →</span>
      </div>
    </Link>
  )
}

/** Practice-area card: icon medallion, gold corner brackets, navy fill on hover. */
export function PracticeAreaCard({ area, index }: { area: PracticeArea; index: number }) {
  const Icon = practiceAreaIcon(area.icon)
  return (
    <article className="area">
      <span className="area__corners" aria-hidden="true" />
      <div className="area__top">
        <span className="area__icon">
          <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="area__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3>
        <Link href={`/calisma-alanlari/${area.slug}`}>{area.title}</Link>
      </h3>
      {area.summary && <p>{area.summary}</p>}
      <div className="area__foot">
        <span className="text-link" aria-hidden="true">
          Detaylı bilgi <ArrowRight size={15} />
        </span>
      </div>
    </article>
  )
}

export function PracticeAreaGrid({ areas }: { areas: PracticeArea[] }) {
  return (
    <div className="areas">
      {areas.map((area, i) => (
        <PracticeAreaCard key={area.id} area={area} index={i} />
      ))}
    </div>
  )
}
