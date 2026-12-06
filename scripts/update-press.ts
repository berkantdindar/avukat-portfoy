/**
 * Brings the press list ("Basında") in line with src/content/press.ts (both languages):
 * removes the seed's sample entries (links to example.com) and adds the listed news items whose
 * link is not in the list yet. Entries added or edited in the panel are left alone, and running it
 * again changes nothing.
 *
 * Local database: npx payload run scripts/update-press.ts
 * Live database:  npm run canli-guncelle   (asks for the Neon address)
 */
import { getPayload } from 'payload'

import { PRESS_ITEMS } from '../src/content/press'
import config from '../src/payload.config'

const SAMPLE_URL = /^https?:\/\/(www\.)?example\.com\b/i

const payload = await getPayload({ config })

const { docs } = await payload.find({ collection: 'press', locale: 'tr', limit: 500, depth: 0 })

let removed = 0
for (const item of docs) {
  if (!SAMPLE_URL.test(item.url)) continue
  await payload.delete({ collection: 'press', id: item.id })
  removed++
}
payload.logger.info(`${removed} örnek basın kaydı kaldırıldı.`)

const knownUrls = new Set(docs.map((item) => item.url))
let added = 0
for (const item of PRESS_ITEMS) {
  if (knownUrls.has(item.url)) continue
  const created = await payload.create({
    collection: 'press',
    locale: 'tr',
    data: {
      title: item.title,
      outlet: item.outlet,
      // midday, so the date shows the same in every time zone
      publishedAt: `${item.publishedAt}T12:00:00.000Z`,
      url: item.url,
      excerpt: item.excerpt,
    },
  })
  await payload.update({
    collection: 'press',
    id: created.id,
    locale: 'en',
    data: { title: item.titleEn, excerpt: item.excerptEn },
  })
  added++
}
payload.logger.info(`${added} basın haberi eklendi.`)
process.exit(0)
