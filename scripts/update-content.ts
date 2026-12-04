/**
 * Writes the hero, bio, "Hakkımda" texts, career rows and "Çalışma anlayışı" (src/content/*) into
 * Site settings in both languages, without touching any other field.
 * Run with: npx payload run scripts/update-content.ts
 */
import { getPayload } from 'payload'

import { APPROACH } from '../src/content/approach'
import { PROFILE } from '../src/content/profile'
import config from '../src/payload.config'

const payload = await getPayload({ config })

await payload.updateGlobal({ slug: 'site-settings', locale: 'tr', data: { ...PROFILE.tr, ...APPROACH.tr } })

// array rows are shared between languages: reuse the Turkish row ids for the English texts
const saved = await payload.findGlobal({ slug: 'site-settings', locale: 'tr', depth: 0 })
await payload.updateGlobal({
  slug: 'site-settings',
  locale: 'en',
  data: {
    ...PROFILE.en,
    approachTitle: APPROACH.en.approachTitle,
    statement: APPROACH.en.statement,
    principles: (saved.principles ?? []).map((row, i) => ({ ...row, ...APPROACH.en.principles[i] })),
    career: (saved.career ?? []).map((row, i) => ({ ...row, description: PROFILE.en.career[i]?.description ?? row.description })),
  },
})

payload.logger.info('Site metinleri güncellendi (tr, en).')
process.exit(0)
