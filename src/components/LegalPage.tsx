import { Fragment, type ReactNode } from 'react'

import type { LegalBlock, LegalContext, LegalSection } from '@/content/legal'
import { LEGAL_UPDATED } from '@/content/legal'
import { DATE_LOCALE } from '@/i18n/config'
import { getLocale, getT, href } from '@/i18n/server'
import { lawyerTitle } from '@/lib/payload'
import type { SiteSetting } from '@/payload-types'

import { PageHero } from './PageHero'

/** Renders "[label](href)" links inside a plain text paragraph. */
function withLinks(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  for (const match of text.matchAll(pattern)) {
    const [whole, label, url] = match
    if (match.index > last) parts.push(text.slice(last, match.index))
    const external = /^https?:\/\//.test(url)
    parts.push(
      <a key={match.index} href={url} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
        {label}
      </a>,
    )
    last = match.index + whole.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p>{withLinks(block)}</p>
  if (Array.isArray(block)) {
    return (
      <ul>
        {block.map((item) => (
          <li key={item}>{withLinks(item)}</li>
        ))}
      </ul>
    )
  }
  return (
    <div className="legal-table">
      <table>
        <thead>
          <tr>
            {block.head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i} data-label={block.head[i]}>
                  {withLinks(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

type Props = { title: string; description: string; sections: LegalSection[] }

/** Shared layout of the privacy notice and cookie policy pages. */
export function LegalPage({ title, description, sections }: Props) {
  const t = getT()
  const updated = new Intl.DateTimeFormat(DATE_LOCALE[getLocale()], { dateStyle: 'long' }).format(
    new Date(`${LEGAL_UPDATED}T12:00:00`),
  )

  return (
    <>
      <PageHero label={t.legal.label} title={title} description={description} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container container--narrow">
          <p className="legal-meta">
            {t.legal.updated}: <time dateTime={LEGAL_UPDATED}>{updated}</time>
          </p>
          {t.legal.translationNote && <p className="legal-note">{t.legal.translationNote}</p>}
          <div className="prose legal">
            {sections.map((section) => (
              <Fragment key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/** Site details the legal texts refer to. */
export const legalContext = (s: SiteSetting): LegalContext => ({
  controller: lawyerTitle(s),
  bar: s.bar,
  registrationNo: s.registrationNo,
  tbbRegistrationNo: s.tbbRegistrationNo,
  address: s.address,
  email: s.email,
  phone: s.phone,
  privacyHref: href('/kvkk'),
  cookiesHref: href('/cerez-politikasi'),
  contactHref: href('/iletisim'),
})
