/**
 * Fills the LOCAL database with sample content so the design can be reviewed.
 *   npm run seed
 * Deletes existing posts, categories, practice areas and FAQs first. Users and media are untouched.
 * Refuses to run against a non-local database (e.g. Neon).
 */
import path from 'path'
import { getPayload } from 'payload'

import { APPROACH } from './content/approach'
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
  {
    question: 'Görüşmeye hangi belgelerle gelmeliyim?',
    questionEn: 'Which documents should I bring?',
    answerEn: 'Bringing related contracts, correspondence, official notifications and your ID makes the assessment easier.',
    answer: 'Konuyla ilgili sözleşmeler, yazışmalar, tebligatlar ve kimlik belgenizi getirmeniz değerlendirmeyi kolaylaştırır.',
    area: null,
  },
  {
    question: 'Anlaşmalı boşanma ne kadar sürer?',
    questionEn: 'How long does an uncontested divorce take?',
    answerEn: 'When the parties agree on all matters, the case is usually concluded at a single hearing. The duration may vary with the court’s workload.',
    answer: 'Tarafların tüm konularda anlaştığı durumlarda dava genellikle tek duruşmada sonuçlanır. Süre, mahkemenin iş yüküne göre değişebilir.',
    area: 'Aile Hukuku',
  },
  {
    question: 'İşten çıkarıldım, ne yapmalıyım?',
    questionEn: 'I have been dismissed. What should I do?',
    answerEn: 'Applying to a mediator is mandatory before filing a reinstatement or receivables claim. As the deadlines for this application are short, it is advisable to seek legal support without delay.',
    answer: 'İşe iade veya alacak davası açmadan önce arabulucuya başvuru zorunludur. Bu başvurunun süreleri kısa olduğundan vakit kaybetmeden hukuki destek almanız önerilir.',
    area: 'İş Hukuku',
  },
  {
    question: 'Kiracı kira bedelini ödemezse ne olur?',
    questionEn: 'What happens if a tenant does not pay the rent?',
    answerEn: 'If rent is not paid, remedies such as a formal notice, enforcement proceedings and an eviction case are available. Which one is appropriate depends on the terms of the lease.',
    answer: 'Kira bedelinin ödenmemesi halinde ihtarname, icra takibi ve tahliye davası gibi yollara başvurulabilir. Hangi yolun uygun olduğu sözleşmenin içeriğine göre belirlenir.',
    area: 'Kira ve Gayrimenkul Hukuku',
  },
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
for (const [i, area] of PRACTICE_AREAS.entries()) {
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
      answer: doc(p(faq.answer)),
      practiceArea: faq.area ? areaIds.get(faq.area) : undefined,
      order: i,
    },
  })
  await payload.update({
    collection: 'faqs',
    id: created.id,
    locale: 'en',
    data: { question: faq.questionEn, answer: doc(p(faq.answerEn)) },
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

// Sample posts and press items are Turkish only: the English site lists only translated ones.
// Sample press mentions — placeholder outlets and links, replace in the panel
const pressItems = [
  {
    title: 'Kira artışlarında yeni dönem: Avukatlar uyarıyor',
    outlet: 'Örnek Gazete',
    publishedAt: daysAgo(15),
    excerpt: 'Konut kiralarında uygulanacak artış oranlarına ilişkin değerlendirmeler.',
  },
  {
    title: 'İşçi alacaklarında arabuluculuk süreci nasıl işliyor?',
    outlet: 'Yerel Haber Portalı',
    publishedAt: daysAgo(48),
    excerpt: 'Zorunlu arabuluculuk sürecinin işleyişi ve dikkat edilmesi gereken süreler.',
  },
  {
    title: 'Miras paylaşımında sık yapılan hatalar',
    outlet: 'Hukuk Dergisi',
    publishedAt: daysAgo(90),
  },
]
for (const item of pressItems) {
  await payload.create({ collection: 'press', data: { ...item, url: 'https://example.com/' } })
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
    // NOTE: bar, registration no, career and texts below are placeholders — replace them in the panel
    firstName: 'Berkay Dinçer',
    lastName: 'Şenyol',
    bar: 'Bursa Barosu',
    registrationNo: '00000',
    city: 'Bursa',
    ...PROFILE.tr,
    ...APPROACH.tr,
    career: [
      { year: '2016', description: 'Hukuk Fakültesi, lisans' },
      { year: '2017', description: 'Avukatlık stajı' },
      { year: '2018', description: 'Baro levhasına kayıt' },
      { year: '2020', description: 'Serbest avukatlık' },
    ],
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
    workingHours: 'Hafta içi 09:00 – 18:00',
    // placeholder profile links — replace with the real accounts
    linkedin: 'https://www.linkedin.com/',
    instagram: 'https://www.instagram.com/',
    x: 'https://x.com/',
  },
})

// English translations of the settings; array rows are matched by id
const saved = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
const CAREER_EN = ['Faculty of Law, LL.B.', 'Legal internship', 'Admitted to the bar', 'Independent practice']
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
    career: (saved.career ?? []).map((row, i) => ({ ...row, description: CAREER_EN[i] ?? row.description })),
    whatsappMessage: 'Hello, I would like to book an appointment.',
    workingHours: 'Weekdays 09:00 – 18:00',
  },
})

console.log('Seed complete: 6 practice areas, 5 FAQs, 3 categories, 4 posts (1 draft), 3 press items, site settings.')
process.exit(0)
