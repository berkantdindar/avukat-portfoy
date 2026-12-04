/**
 * Brings the practice areas in line with src/content/practiceAreas.ts (both languages):
 * updates matching areas (by Turkish slug, or a former slug after a rename), creates missing ones
 * and deletes areas not in the list.
 * Images and FAQ links of kept areas are left alone.
 * Run with: npx payload run scripts/update-practice-areas.ts
 */
import { getPayload } from 'payload'

import { PRACTICE_AREAS, PRACTICE_AREAS_EN } from '../src/content/practiceAreas'
import config from '../src/payload.config'
import { toSlug } from '../src/utilities/slugify'

const payload = await getPayload({ config })
const wanted = PRACTICE_AREAS.map(({ formerSlugs = [], ...area }, order) => ({
  data: { ...area, slug: toSlug(area.title), order },
  formerSlugs,
}))

const { docs: existing } = await payload.find({ collection: 'practice-areas', locale: 'tr', limit: 100, depth: 0 })
const bySlug = new Map(existing.map((doc) => [doc.slug, doc]))

const kept = new Set<number>()
for (const [i, { data: area, formerSlugs }] of wanted.entries()) {
  const current = [area.slug, ...formerSlugs].map((slug) => bySlug.get(slug)).find(Boolean)
  const saved = current
    ? await payload.update({ collection: 'practice-areas', id: current.id, locale: 'tr', data: area })
    : await payload.create({ collection: 'practice-areas', locale: 'tr', data: area })
  kept.add(saved.id)
  const en = PRACTICE_AREAS_EN[i]
  await payload.update({ collection: 'practice-areas', id: saved.id, locale: 'en', data: { ...en, slug: toSlug(en.title) } })
  payload.logger.info(`${current ? 'Güncellendi' : 'Eklendi'}: ${area.title} / ${en.title}`)
}

for (const doc of existing) {
  if (!kept.has(doc.id)) {
    await payload.delete({ collection: 'practice-areas', id: doc.id })
    payload.logger.info(`Kaldırıldı: ${doc.title}`)
  }
}

process.exit(0)
