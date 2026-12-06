/**
 * Adds the HEMAD role (src/content/profile.ts) to the "Hakkımda" text and to the career rows, in both
 * languages. The rest of the text, edited in the panel or not, is kept: the paragraph goes after the
 * one about the Bursa Bar membership (or at the end if that paragraph was changed), and the career
 * row is added at the end. A language that already mentions HEMAD is left alone, so running it again
 * changes nothing.
 *
 * Local database: npx payload run scripts/update-about-hemad.ts
 * Live database:  npm run canli-guncelle   (asks for the Neon address)
 */
import { getPayload } from 'payload'

import { p } from '../src/content/lexical'
import { HEMAD } from '../src/content/profile'
import config from '../src/payload.config'

const CAREER_YEAR = '2026 –'
/** Text of the paragraph the new one follows, per language. */
const ANCHOR = { tr: 'Bursa Barosu’na kayıtlı', en: 'Bursa Bar Association since' }

const payload = await getPayload({ config })

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const plain = (node: any): string => (!node ? '' : (node.text ?? (node.children ?? []).map(plain).join(' ')))

for (const locale of ['tr', 'en'] as const) {
  const settings = await payload.findGlobal({ slug: 'site-settings', locale, depth: 0, fallbackLocale: false })
  const data: Record<string, unknown> = {}

  const about = settings.about as { root: { children: object[] } } | null | undefined
  if (!about?.root) {
    payload.logger.warn(`Hakkımda metni (${locale}) boş; paragraf eklenmedi.`)
  } else if (plain(about.root).includes('HEMAD')) {
    payload.logger.info(`Hakkımda metni (${locale}) zaten HEMAD’ı içeriyor.`)
  } else {
    const blocks = [...about.root.children]
    const anchor = blocks.findIndex((block) => plain(block).includes(ANCHOR[locale]))
    blocks.splice(anchor >= 0 ? anchor + 1 : blocks.length, 0, p(HEMAD[locale].paragraph))
    data.about = { ...about, root: { ...about.root, children: blocks } }
    payload.logger.info(`Hakkımda metnine (${locale}) HEMAD paragrafı eklendi${anchor >= 0 ? '' : ' (sona)'}.`)
  }

  // rows are shared between languages (only the description is translated): the Turkish run adds
  // the row, the English run fills in its English description
  const career = settings.career ?? []
  const hemadRow = career.find((row) => row.year === CAREER_YEAR && (!row.description || row.description.includes('HEMAD')))
  if (locale === 'tr' && !career.some((row) => row.description?.includes('HEMAD'))) {
    data.career = [...career, { year: CAREER_YEAR, description: HEMAD.tr.career }]
    payload.logger.info('Kariyer listesine HEMAD satırı eklendi.')
  } else if (locale === 'en' && hemadRow && !hemadRow.description?.includes('HEMAD')) {
    data.career = career.map((row) => (row.id === hemadRow.id ? { ...row, description: HEMAD.en.career } : row))
    payload.logger.info('HEMAD satırının İngilizcesi eklendi.')
  }

  if (Object.keys(data).length > 0) await payload.updateGlobal({ slug: 'site-settings', locale, data })
}
process.exit(0)
