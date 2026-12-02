import { ArrowUpRight, Newspaper } from 'lucide-react'
import Image from 'next/image'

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
                  <span className="sr-only"> (yeni sekmede açılır)</span>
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
