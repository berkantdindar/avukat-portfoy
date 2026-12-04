import type { Faq } from '@/payload-types'
import { toSearchText } from '@/utilities/searchText'

import { RichText } from './RichText'

/** Plain text of a rich-text answer (for structured data and search). */
export const faqAnswerText = (faq: Faq): string => {
  const toText = (node: unknown): string => {
    if (!node || typeof node !== 'object') return ''
    const n = node as { text?: string; children?: unknown[] }
    return (n.text ?? '') + (n.children ?? []).map(toText).join(' ')
  }
  return toText(faq.answer?.root).replace(/\s+/g, ' ').trim()
}

type Props = {
  faqs: Faq[]
  /** marks the items for the FAQ page search */
  searchable?: boolean
}

export function FaqList({ faqs, searchable }: Props) {
  return (
    <div className="faq">
      {faqs.map((faq) => (
        <details
          key={faq.id}
          className="faq__item"
          {...(searchable && {
            'data-faq-item': '',
            'data-text': toSearchText(`${faq.question} ${faqAnswerText(faq)}`),
          })}
        >
          <summary>
            <span>{faq.question}</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <RichText data={faq.answer} className="faq__answer prose" />
        </details>
      ))}
    </div>
  )
}

/** FAQPage structured data so Google can show the questions in search results. */
export function FaqJsonLd({ faqs }: { faqs: Faq[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faqAnswerText(faq),
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
