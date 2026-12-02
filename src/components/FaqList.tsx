import type { Faq } from '@/payload-types'

import { RichText } from './RichText'

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq">
      {faqs.map((faq) => (
        <details key={faq.id} className="faq__item">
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
  const toText = (node: unknown): string => {
    if (!node || typeof node !== 'object') return ''
    const n = node as { text?: string; children?: unknown[] }
    return (n.text ?? '') + (n.children ?? []).map(toText).join(' ')
  }

  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: toText(faq.answer?.root).replace(/\s+/g, ' ').trim(),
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
