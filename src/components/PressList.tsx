import { ArrowUpRight, Newspaper } from 'lucide-react'
import Image from 'next/image'

import { getT } from '@/i18n/server'
import type { Press } from '@/payload-types'
import { formatDate, resolveImage } from '@/lib/payload'

/** Press mentions as editorial rows; each row links out to the original article. */
export function PressList({ items }: { items: Press[] }) {
  return (
    <ul className="press-list">
      {items.map((item) => {
        const image = resolveImage(item.image, 'thumbnail')
        return (
          <li key={item.id} className="press-item">
            <div className="press-item__media" aria-hidden="true">
              {image ? (
                <Image src={image.url} alt="" fill sizes="120px" />
              ) : (
                <Newspaper size={30} strokeWidth={1.3} />
              )}
            </div>
            <div className="press-item__body">
              <div className="press-item__meta">
                <span className="press-item__outlet">{item.outlet}</span>
                <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
              </div>
              <h3>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.title}
                  <span className="sr-only"> {getT().common.opensInNewTab}</span>
                </a>
              </h3>
              {item.excerpt && <p>{item.excerpt}</p>}
            </div>
            <span className="press-item__arrow" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </li>
        )
      })}
    </ul>
  )
}

/** Compact headline list for the home page: outlet, date and title, linking out. */
export function PressHeadlines({ items }: { items: Press[] }) {
  const t = getT()
  return (
    <ul className="press-headlines">
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="press-headline">
            <span className="press-headline__meta">
              <span className="press-headline__outlet">{item.outlet}</span>
              <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
            </span>
            <span className="press-headline__title">
              {item.title}
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </span>
            <ArrowUpRight size={18} className="press-headline__arrow" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
