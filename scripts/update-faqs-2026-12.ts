/**
 * One-off update from the FAQ report (December 2026):
 *  1. adds the five new practice areas (the last five in src/content/practiceAreas.ts),
 *  2. updates Gayrimenkul Hukuku, whose tenancy items moved to the new Kira Hukuku area,
 *  3. replaces the old area questions with the new set in src/content/areaFaqs.ts (both languages),
 *  4. renumbers the questions: general ones first, then each area in its own order.
 * Nothing edited in the panel is overwritten: an existing area is left alone, Gayrimenkul Hukuku and
 * the old questions are changed only if they still read exactly as before (scripts/data/beforeFaqUpdate.ts),
 * and questions added in the panel stay. Running it again changes nothing.
 *
 * Local database: npx payload run scripts/update-faqs-2026-12.ts
 * Live database:  npm run canli-guncelle   (asks for the Neon address)
 */
import { getPayload } from 'payload'

import { AREA_FAQS } from '../src/content/areaFaqs'
import { doc, p } from '../src/content/lexical'
import { PRACTICE_AREAS, PRACTICE_AREAS_EN } from '../src/content/practiceAreas'
import config from '../src/payload.config'
import { toSlug } from '../src/utilities/slugify'
import { OLD_AREA_FAQS, OLD_REAL_ESTATE } from './data/beforeFaqUpdate'

const NEW_AREA_COUNT = 5
const REAL_ESTATE_SLUG = 'gayrimenkul-hukuku'

const payload = await getPayload({ config })
const log = (message: string) => payload.logger.info(message)
const warnings: string[] = []

/** Plain text of a rich-text value: blocks separated by line breaks, as in beforeFaqUpdate.ts. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const plain = (node: any): string =>
  !node
    ? ''
    : (node.text ??
      (node.children ?? []).map(plain).join(node.type === 'root' || node.type === 'list' ? '\n' : ''))
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const richText = (value: any) => plain(value?.root)

/* ---------------------------------------------------------------- 1. new practice areas */

const findAreas = async () =>
  (await payload.find({ collection: 'practice-areas', locale: 'tr', limit: 200, depth: 0, sort: 'order' })).docs

let areas = await findAreas()
let nextOrder = Math.max(-1, ...areas.map((area) => area.order ?? 0)) + 1
const firstNew = PRACTICE_AREAS.length - NEW_AREA_COUNT

for (let i = firstNew; i < PRACTICE_AREAS.length; i++) {
  const { formerSlugs: _formerSlugs, ...area } = PRACTICE_AREAS[i]
  const slug = toSlug(area.title)
  if (areas.some((existing) => existing.slug === slug)) {
    log(`Çalışma alanı zaten var, dokunulmadı: ${area.title}`)
    continue
  }
  const created = await payload.create({
    collection: 'practice-areas',
    locale: 'tr',
    data: { ...area, slug, order: nextOrder++ },
  })
  const en = PRACTICE_AREAS_EN[i]
  await payload.update({
    collection: 'practice-areas',
    id: created.id,
    locale: 'en',
    data: { ...en, slug: toSlug(en.title) },
  })
  log(`Çalışma alanı eklendi: ${area.title}`)
}

/* ---------------------------------------------------------------- 2. Gayrimenkul Hukuku */

const realEstateIndex = PRACTICE_AREAS.findIndex((area) => toSlug(area.title) === REAL_ESTATE_SLUG)
const realEstate = areas.find((area) => area.slug === REAL_ESTATE_SLUG)
if (!realEstate) {
  warnings.push('Gayrimenkul Hukuku alanı bulunamadı (adresi değişmiş olabilir); güncellenmedi.')
} else {
  for (const locale of ['tr', 'en'] as const) {
    const current = await payload.findByID({ collection: 'practice-areas', id: realEstate.id, locale, depth: 0, fallbackLocale: false })
    const wanted = locale === 'tr' ? PRACTICE_AREAS[realEstateIndex] : PRACTICE_AREAS_EN[realEstateIndex]
    const before = OLD_REAL_ESTATE[locale]
    if (current.summary === wanted.summary && richText(current.content) === richText(wanted.content)) {
      log(`Gayrimenkul Hukuku (${locale}) zaten güncel.`)
    } else if (current.summary === before.summary && richText(current.content) === before.text) {
      await payload.update({
        collection: 'practice-areas',
        id: realEstate.id,
        locale,
        data: { summary: wanted.summary, content: wanted.content },
      })
      log(`Gayrimenkul Hukuku (${locale}) güncellendi: kira maddeleri Kira Hukuku’na taşındı.`)
    } else {
      warnings.push(
        `Gayrimenkul Hukuku (${locale}) panelde değiştirilmiş; üzerine yazılmadı. Kira tespiti ve tahliye maddelerini isterseniz panelden kaldırın.`,
      )
    }
  }
}

/* ---------------------------------------------------------------- 3. area questions */

areas = await findAreas()
const areaIdByKey = new Map<string, number>()
for (const area of areas) {
  areaIdByKey.set(area.title, area.id)
  if (area.slug) areaIdByKey.set(area.slug, area.id)
}
const areaIdFor = (title: string) => areaIdByKey.get(title) ?? areaIdByKey.get(toSlug(title))

const oldAnswers = new Map(OLD_AREA_FAQS)
const newQuestions = new Set(AREA_FAQS.map((faq) => faq.question))
const findFaqs = async () =>
  (await payload.find({ collection: 'faqs', locale: 'tr', sort: 'order', limit: 1000, depth: 0 })).docs

let removed = 0
for (const faq of await findFaqs()) {
  if (!oldAnswers.has(faq.question) || newQuestions.has(faq.question)) continue
  if (richText(faq.answer) !== oldAnswers.get(faq.question)) {
    warnings.push(`Eski soru panelde düzenlenmiş, silinmedi: "${faq.question}"`)
    continue
  }
  await payload.delete({ collection: 'faqs', id: faq.id })
  removed++
}
log(`${removed} eski alan sorusu kaldırıldı.`)

const known = new Set((await findFaqs()).map((faq) => faq.question))
let added = 0
for (const faq of AREA_FAQS) {
  if (known.has(faq.question)) continue
  const areaId = areaIdFor(faq.area)
  if (!areaId) {
    warnings.push(`Çalışma alanı bulunamadı, soru eklenmedi: ${faq.area} – "${faq.question}"`)
    continue
  }
  const created = await payload.create({
    collection: 'faqs',
    locale: 'tr',
    data: { question: faq.question, answer: doc(p(faq.answer)), practiceArea: areaId, order: 100_000 + added },
  })
  await payload.update({
    collection: 'faqs',
    id: created.id,
    locale: 'en',
    data: { question: faq.questionEn, answer: doc(p(faq.answerEn)) },
  })
  added++
}
log(`${added} yeni soru eklendi.`)

/* ---------------------------------------------------------------- 4. order */

// general questions first (their order kept), then by area; within an area the report's order,
// then questions added in the panel
const areaOrder = new Map(areas.map((area) => [area.id, area.order ?? 0]))
const groupRank = (areaId: unknown) => (typeof areaId === 'number' ? (areaOrder.get(areaId) ?? 0) : -1)
const fileRank = new Map(AREA_FAQS.map((faq, i) => [faq.question, i]))
const all = await findFaqs()
const sorted = all
  .map((faq, i) => ({ faq, i }))
  .sort(
    (a, b) =>
      groupRank(a.faq.practiceArea) - groupRank(b.faq.practiceArea) ||
      (fileRank.get(a.faq.question) ?? Infinity) - (fileRank.get(b.faq.question) ?? Infinity) ||
      a.i - b.i,
  )
for (const [order, { faq }] of sorted.entries()) {
  if (faq.order !== order) await payload.update({ collection: 'faqs', id: faq.id, data: { order } })
}
log(`Toplam ${all.length} soru sıralandı.`)

if (warnings.length > 0) {
  payload.logger.warn(`Dikkat:\n- ${warnings.join('\n- ')}`)
}
process.exit(0)
