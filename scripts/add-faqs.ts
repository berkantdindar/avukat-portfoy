/**
 * Adds the FAQ entries in src/content/faqs.ts and src/content/areaFaqs.ts (both languages)
 * unless a question with the same Turkish text already exists, then renumbers every FAQ:
 * general questions first (their current order kept), then each practice area in its own order;
 * within an area, questions from other sources (e.g. the seed) come first, then file order.
 * Existing FAQs keep their content.
 * Run with: npx payload run scripts/add-faqs.ts
 */
import { getPayload } from 'payload'

import { AREA_FAQS } from '../src/content/areaFaqs'
import { SELF_REPRESENTATION_FAQ } from '../src/content/faqs'
import { doc, p } from '../src/content/lexical'
import config from '../src/payload.config'

const payload = await getPayload({ config })

const { docs: areas } = await payload.find({ collection: 'practice-areas', locale: 'tr', limit: 100, depth: 0 })
const areaByTitle = new Map(areas.map((area) => [area.title, area]))
const areaOrder = new Map(areas.map((area) => [area.id, area.order ?? 0]))

const wanted = [...SELF_REPRESENTATION_FAQ, ...AREA_FAQS]
const { docs: before } = await payload.find({ collection: 'faqs', locale: 'tr', sort: 'order', limit: 500, depth: 0 })
const known = new Set(before.map((faq) => faq.question))

for (const [i, faq] of wanted.entries()) {
  if (known.has(faq.question)) continue
  const area = faq.area ? areaByTitle.get(faq.area) : undefined
  if (faq.area && !area) throw new Error(`Çalışma alanı bulunamadı: ${faq.area}`)
  const created = await payload.create({
    collection: 'faqs',
    locale: 'tr',
    data: { question: faq.question, answer: doc(...[faq.answer].flat().map(p)), practiceArea: area?.id, order: 10_000 + i },
  })
  await payload.update({
    collection: 'faqs',
    id: created.id,
    locale: 'en',
    data: { question: faq.questionEn, answer: doc(...[faq.answerEn].flat().map(p)) },
  })
  payload.logger.info(`Eklendi: ${faq.question}`)
}

// general questions first, then by practice area; within an area: other questions, then file order
const { docs: all } = await payload.find({ collection: 'faqs', locale: 'tr', sort: 'order', limit: 500, depth: 0 })
const groupRank = (areaId: unknown) => (typeof areaId === 'number' ? (areaOrder.get(areaId) ?? 0) : -1)
const fileRank = new Map(AREA_FAQS.map((faq, i) => [faq.question, i]))
const sorted = all
  .map((faq, i) => ({ faq, i }))
  .sort(
    (a, b) =>
      groupRank(a.faq.practiceArea) - groupRank(b.faq.practiceArea) ||
      (fileRank.get(a.faq.question) ?? -1) - (fileRank.get(b.faq.question) ?? -1) ||
      a.i - b.i,
  )

for (const [order, { faq }] of sorted.entries()) {
  if (faq.order !== order) await payload.update({ collection: 'faqs', id: faq.id, data: { order } })
}

payload.logger.info(`Toplam ${all.length} soru sıralandı.`)
process.exit(0)
