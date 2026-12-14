/**
 * Fills the LOCAL database with sample content so the design can be reviewed.
 *   npm run seed
 * Deletes existing posts, categories, practice areas and FAQs first. Users and media are untouched.
 * Refuses to run against a non-local database (e.g. Neon).
 */
import path from 'path'
import { getPayload } from 'payload'

import { APPROACH } from './content/approach'
import { AREA_FAQS } from './content/areaFaqs'
import { SELF_REPRESENTATION_FAQ } from './content/faqs'
import { PRESS_ITEMS } from './content/press'
import { doc, h, p, ul } from './content/lexical'
import { PRACTICE_AREAS, PRACTICE_AREAS_EN } from './content/practiceAreas'
import { PROFILE } from './content/profile'
import config from './payload.config'
import { toSlug } from './utilities/slugify'

const dbUrl = process.env.DATABASE_URL || ''
if (!/@(127\.0\.0\.1|localhost)[:/]/.test(dbUrl)) {
  console.error('Seed only runs against a local database. DATABASE_URL is not local, aborting.')
  process.exit(1)
}

/* ---------- sample content ---------- */

const faqs = [
  {
    question: 'İlk görüşme nasıl gerçekleşiyor?',
    questionEn: 'How does the first meeting work?',
    answerEn: 'In the first meeting your situation is heard, the relevant documents are reviewed and you are informed about the legal options available. The meeting can take place at the office or online.',
    answer: 'İlk görüşmede durumunuz dinlenir, gerekli belgeler değerlendirilir ve izlenecek hukuki yol hakkında bilgi verilir. Görüşme ofiste veya çevrim içi yapılabilir.',
    area: null,
  },
  ...SELF_REPRESENTATION_FAQ,
  {
    question: 'Görüşmeye hangi belgelerle gelmeliyim?',
    questionEn: 'Which documents should I bring?',
    answerEn: 'Bringing related contracts, correspondence, official notifications and your ID makes the assessment easier.',
    answer: 'Konuyla ilgili sözleşmeler, yazışmalar, tebligatlar ve kimlik belgenizi getirmeniz değerlendirmeyi kolaylaştırır.',
    area: null,
  },
  ...AREA_FAQS,
]

const categories = [
  { tr: 'Kira Hukuku', en: 'Tenancy Law' },
  { tr: 'İş Hukuku', en: 'Employment Law' },
  { tr: 'Mevzuat', en: 'Legislation' },
]

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString()

const posts = [
  {
    title: 'Konut kiralarında artış oranı nasıl belirlenir?',
    type: 'article' as const,
    category: 'Kira Hukuku',
    excerpt: 'Konut kiralarında yenilenen kira dönemi için uygulanacak artış oranının sınırları ve dikkat edilmesi gereken noktalar.',
    publishedAt: daysAgo(3),
    status: 'published' as const,
  },
  {
    title: 'Arabuluculuk sürecinde işçinin bilmesi gerekenler',
    type: 'blog' as const,
    category: 'İş Hukuku',
    excerpt: 'İş uyuşmazlıklarında dava öncesi zorunlu arabuluculuk sürecinin işleyişi ve süreleri hakkında genel bilgiler.',
    publishedAt: daysAgo(12),
    status: 'published' as const,
  },
  {
    title: 'Resmi Gazete’de yayımlanan yeni düzenlemeler',
    type: 'article' as const,
    category: 'Mevzuat',
    excerpt: 'Bu ay yürürlüğe giren mevzuat değişikliklerinin kısa bir özeti.',
    publishedAt: daysAgo(20),
    status: 'published' as const,
  },
  {
    title: 'TASLAK: Bu yazı sitede görünmemeli',
    type: 'blog' as const,
    category: 'Mevzuat',
    excerpt: 'Taslak yazıların sitede listelenmediğini test etmek için eklendi.',
    publishedAt: daysAgo(1),
    status: 'draft' as const,
  },
]

const postBody = (title: string) =>
  doc(
    p(`${title} konusu, uygulamada sıkça karşılaşılan sorulardan biridir. Bu yazıda konunun genel çerçevesi özetlenmektedir.`),
    h('h2', 'Yasal çerçeve'),
    p('Konuya ilişkin temel düzenlemeler ilgili kanun ve yönetmeliklerde yer almaktadır. Somut olayın özelliklerine göre farklı hükümler uygulanabilir.'),
    h('h2', 'Dikkat edilmesi gerekenler'),
    ul(['Sürelerin kaçırılmaması', 'Belgelerin eksiksiz saklanması', 'Yazılı bildirimlerin usulüne uygun yapılması']),
    p('Her somut olay kendine özgü olduğundan, karar vermeden önce bir avukattan görüş alınması önerilir.'),
  )

/* ---------- run ---------- */

const payload = await getPayload({ config })

for (const collection of ['faqs', 'posts', 'press', 'practice-areas', 'categories'] as const) {
  await payload.delete({ collection, where: { id: { exists: true } } })
}

// every record is created in Turkish, then its English translation is added (locale: 'en')
const areaIds = new Map<string, number>()
for (const [i, { formerSlugs: _formerSlugs, ...area }] of PRACTICE_AREAS.entries()) {
  const created = await payload.create({ collection: 'practice-areas', data: { ...area, slug: toSlug(area.title), order: i } })
  const en = PRACTICE_AREAS_EN[i]
  await payload.update({ collection: 'practice-areas', id: created.id, locale: 'en', data: { ...en, slug: toSlug(en.title) } })
  areaIds.set(area.title, created.id)
}

for (const [i, faq] of faqs.entries()) {
  const created = await payload.create({
    collection: 'faqs',
    data: {
      question: faq.question,
      answer: doc(...[faq.answer].flat().map(p)),
      practiceArea: faq.area ? areaIds.get(faq.area) : undefined,
      order: i,
    },
  })
  await payload.update({
    collection: 'faqs',
    id: created.id,
    locale: 'en',
    data: { question: faq.questionEn, answer: doc(...[faq.answerEn].flat().map(p)) },
  })
}

const categoryIds = new Map<string, number>()
for (const name of categories) {
  const created = await payload.create({ collection: 'categories', data: { name: name.tr, slug: toSlug(name.tr) } })
  await payload.update({ collection: 'categories', id: created.id, locale: 'en', data: { name: name.en } })
  categoryIds.set(name.tr, created.id)
}

for (const post of posts) {
  await payload.create({
    collection: 'posts',
    draft: post.status === 'draft',
    data: {
      title: post.title,
      slug: toSlug(post.title),
      type: post.type,
      excerpt: post.excerpt,
      category: categoryIds.get(post.category),
      publishedAt: post.publishedAt,
      content: postBody(post.title),
      _status: post.status,
    },
  })
}

// Press coverage (both languages)
for (const item of PRESS_ITEMS) {
  const created = await payload.create({
    collection: 'press',
    data: {
      title: item.title,
      outlet: item.outlet,
      publishedAt: `${item.publishedAt}T12:00:00.000Z`,
      url: item.url,
      excerpt: item.excerpt,
    },
  })
  await payload.update({ collection: 'press', id: created.id, locale: 'en', data: { title: item.titleEn, excerpt: item.excerptEn } })
}

// Portrait: upload once (seed-assets/avukat-portre.jpg), reuse on later runs
const PORTRAIT_FILE = 'avukat-portre.jpg'
const existingPortrait = await payload.find({
  collection: 'media',
  where: { filename: { equals: PORTRAIT_FILE } },
  limit: 1,
})
const portrait =
  existingPortrait.docs[0] ??
  (await payload.create({
    collection: 'media',
    data: { alt: 'Av. Berkay Dinçer Şenyol ofisinde, çalışma masasında' },
    filePath: path.resolve(process.cwd(), 'seed-assets', PORTRAIT_FILE),
  }))
await payload.update({
  collection: 'media',
  id: portrait.id,
  locale: 'en',
  data: { alt: 'Attorney Berkay Dinçer Şenyol at his desk in the office' },
})

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    photo: portrait.id,
    // NOTE: registration no and contact details below are placeholders — replace them in the panel
    firstName: 'Berkay Dinçer',
    lastName: 'Şenyol',
    bar: 'Bursa Barosu',
    registrationNo: '00000',
    city: 'Bursa',
    ...PROFILE.tr,
    ...APPROACH.tr,
    phone: '+90 212 000 00 00',
    email: 'iletisim@example.com',
    whatsapp: '90 532 000 00 00', // placeholder
    whatsappMessage: 'Merhaba, randevu almak istiyorum.',
    // exactly as given by the owner (only the stray combining dot in "Osmangazi" removed)
    address:
      'Opet Benzin İstasyonu yanı; Plaza Turizm üstü, Kükürtlü, Oulu Cd. Selva Apt No:31-33 K:2 D:4, 16080 Osmangazi/Bursa',
    addressNote: '',
    // Google Business listing: the short link opens the listing; the query makes the embed and
    // directions resolve to the same listing (pin at 40.21033, 29.01966)
    mapUrl: 'https://maps.app.goo.gl/jSKA68EsaLVnyCbN7',
    mapQuery: 'AVUKAT BERKAY DİNÇER ŞENYOL - HUKUK & DANIŞMANLIK, Oulu Cd. No:31, Osmangazi/Bursa',
    workingHours: 'Pazartesi – Cumartesi 09:00 – 19:00',
    // placeholder profile links — replace with the real accounts
    linkedin: 'https://www.linkedin.com/',
    instagram: 'https://www.instagram.com/',
    x: 'https://x.com/',
  },
})

// English translations of the settings; array rows are matched by id
const saved = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
await payload.updateGlobal({
  slug: 'site-settings',
  locale: 'en',
  data: {
    bar: 'Bursa Bar Association',
    heroText: PROFILE.en.heroText,
    aboutShort: PROFILE.en.aboutShort,
    about: PROFILE.en.about,
    approachTitle: APPROACH.en.approachTitle,
    statement: APPROACH.en.statement,
    principles: (saved.principles ?? []).map((row, i) => ({ ...row, ...APPROACH.en.principles[i] })),
    career: (saved.career ?? []).map((row, i) => ({ ...row, description: PROFILE.en.career[i]?.description ?? row.description })),
    whatsappMessage: 'Hello, I would like to book an appointment.',
    workingHours: 'Monday – Saturday 09:00 – 19:00',
  },
})

console.log('Seed complete: 21 practice areas, 111 FAQs, 3 categories, 4 posts (1 draft), 10 press items, site settings.')
process.exit(0)
