/**
 * Fills the LOCAL database with sample content so the design can be reviewed.
 *   npm run seed
 * Deletes existing posts, categories, practice areas and FAQs first. Users and media are untouched.
 * Refuses to run against a non-local database (e.g. Neon).
 */
import path from 'path'
import { getPayload } from 'payload'

import config from './payload.config'
import { toSlug } from './utilities/slugify'

const dbUrl = process.env.DATABASE_URL || ''
if (!/@(127\.0\.0\.1|localhost)[:/]/.test(dbUrl)) {
  console.error('Seed only runs against a local database. DATABASE_URL is not local, aborting.')
  process.exit(1)
}

/* ---------- minimal Lexical rich text builders ---------- */

const text = (value: string) => ({
  type: 'text',
  text: value,
  format: 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
const block = { format: '', indent: 0, version: 1, direction: 'ltr' as const }
const p = (value: string) => ({ ...block, type: 'paragraph', textFormat: 0, children: [text(value)] })
const h = (tag: 'h2' | 'h3', value: string) => ({ ...block, type: 'heading', tag, children: [text(value)] })
const ul = (items: string[]) => ({
  ...block,
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  children: items.map((item, i) => ({ ...block, type: 'listitem', value: i + 1, children: [text(item)] })),
})
const doc = (...children: object[]) => ({ root: { ...block, type: 'root', children } }) as any

/* ---------- sample content ---------- */

const practiceAreas = [
  {
    title: 'Aile Hukuku',
    summary: 'Boşanma, velayet, nafaka ve mal rejimi davalarında danışmanlık ve dava takibi.',
    content: doc(
      p('Aile hukuku; evlilik birliğinin kurulması, sürdürülmesi ve sona ermesiyle ilgili tüm hukuki ilişkileri kapsar.'),
      h('h2', 'Hizmet verdiğimiz konular'),
      ul(['Anlaşmalı ve çekişmeli boşanma', 'Velayet ve kişisel ilişki tesisi', 'Nafaka davaları', 'Mal rejiminin tasfiyesi']),
    ),
  },
  {
    title: 'İş Hukuku',
    summary: 'İşçi ve işveren uyuşmazlıklarında arabuluculuk ve dava süreçlerinin yürütülmesi.',
    content: doc(
      p('İş hukuku, işçi ile işveren arasındaki ilişkileri düzenleyen kurallar bütünüdür.'),
      h('h2', 'Hizmet verdiğimiz konular'),
      ul(['Kıdem ve ihbar tazminatı', 'İşe iade davaları', 'Fazla mesai ve ücret alacakları', 'İş sözleşmelerinin hazırlanması']),
    ),
  },
  {
    title: 'Ceza Hukuku',
    summary: 'Soruşturma ve kovuşturma aşamalarında müdafilik ve mağdur vekilliği.',
    content: doc(
      p('Ceza yargılamasının her aşamasında hukuki destek sunulmaktadır.'),
      ul(['Soruşturma aşamasında müdafilik', 'Kovuşturma aşamasında savunma', 'Mağdur ve katılan vekilliği']),
    ),
  },
  {
    title: 'Kira ve Gayrimenkul Hukuku',
    summary: 'Kira sözleşmeleri, tahliye, kira tespiti ve tapu uyuşmazlıkları.',
    content: doc(
      p('Kira ve gayrimenkul hukuku, taşınmazlara ilişkin hak ve yükümlülükleri düzenler.'),
      ul(['Kira tespit ve uyarlama davaları', 'Tahliye davaları', 'Tapu iptali ve tescil', 'Ortaklığın giderilmesi']),
    ),
  },
  {
    title: 'Ticaret Hukuku',
    summary: 'Şirket kuruluşu, ticari sözleşmeler ve ticari alacakların takibi.',
    content: doc(
      p('Ticari hayatın gerektirdiği sözleşme ve uyuşmazlık süreçlerinde danışmanlık verilmektedir.'),
      ul(['Şirket kuruluşu ve ana sözleşmeler', 'Ticari sözleşmelerin hazırlanması', 'Alacak takibi ve icra']),
    ),
  },
  {
    title: 'Miras Hukuku',
    summary: 'Mirasçılık belgesi, vasiyetname, tenkis ve miras paylaşımı davaları.',
    content: doc(
      p('Miras hukuku, kişinin ölümüyle birlikte malvarlığının mirasçılarına geçişini düzenler.'),
      ul(['Mirasçılık belgesi alınması', 'Vasiyetname düzenlenmesi', 'Tenkis ve muris muvazaası davaları']),
    ),
  },
]

const AREA_ICONS: Record<string, 'family' | 'briefcase' | 'gavel' | 'house' | 'landmark' | 'scroll' | 'scale'> = {
  'Aile Hukuku': 'family',
  'İş Hukuku': 'briefcase',
  'Ceza Hukuku': 'gavel',
  'Kira ve Gayrimenkul Hukuku': 'house',
  'Ticaret Hukuku': 'landmark',
  'Miras Hukuku': 'scroll',
}

const faqs = [
  {
    question: 'İlk görüşme nasıl gerçekleşiyor?',
    answer: 'İlk görüşmede durumunuz dinlenir, gerekli belgeler değerlendirilir ve izlenecek hukuki yol hakkında bilgi verilir. Görüşme ofiste veya çevrim içi yapılabilir.',
    area: null,
  },
  {
    question: 'Görüşmeye hangi belgelerle gelmeliyim?',
    answer: 'Konuyla ilgili sözleşmeler, yazışmalar, tebligatlar ve kimlik belgenizi getirmeniz değerlendirmeyi kolaylaştırır.',
    area: null,
  },
  {
    question: 'Anlaşmalı boşanma ne kadar sürer?',
    answer: 'Tarafların tüm konularda anlaştığı durumlarda dava genellikle tek duruşmada sonuçlanır. Süre, mahkemenin iş yüküne göre değişebilir.',
    area: 'Aile Hukuku',
  },
  {
    question: 'İşten çıkarıldım, ne yapmalıyım?',
    answer: 'İşe iade veya alacak davası açmadan önce arabulucuya başvuru zorunludur. Bu başvurunun süreleri kısa olduğundan vakit kaybetmeden hukuki destek almanız önerilir.',
    area: 'İş Hukuku',
  },
  {
    question: 'Kiracı kira bedelini ödemezse ne olur?',
    answer: 'Kira bedelinin ödenmemesi halinde ihtarname, icra takibi ve tahliye davası gibi yollara başvurulabilir. Hangi yolun uygun olduğu sözleşmenin içeriğine göre belirlenir.',
    area: 'Kira ve Gayrimenkul Hukuku',
  },
]

const categories = ['Kira Hukuku', 'İş Hukuku', 'Mevzuat']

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

const areaIds = new Map<string, number>()
for (const [i, area] of practiceAreas.entries()) {
  const created = await payload.create({ collection: 'practice-areas', data: { ...area, slug: toSlug(area.title), icon: AREA_ICONS[area.title] ?? 'scale', order: i } })
  areaIds.set(area.title, created.id)
}

for (const [i, faq] of faqs.entries()) {
  await payload.create({
    collection: 'faqs',
    data: {
      question: faq.question,
      answer: doc(p(faq.answer)),
      practiceArea: faq.area ? areaIds.get(faq.area) : undefined,
      order: i,
    },
  })
}

const categoryIds = new Map<string, number>()
for (const name of categories) {
  const created = await payload.create({ collection: 'categories', data: { name, slug: toSlug(name) } })
  categoryIds.set(name, created.id)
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
    heroText:
      'Bireysel ve kurumsal müvekkillere, hukuki süreçlerin her aşamasında açık, titiz ve ulaşılabilir bir danışmanlık sunuyorum.',
    statement:
      'Her dosya kendine özgü bir hikâyedir. Süreci açık ve anlaşılır biçimde yürütmek, müvekkilin her aşamada ne olduğunu bilmesini sağlamak çalışma biçimimin temelidir.',
    principles: [
      { title: 'Şeffaflık', text: 'Sürecin her adımı, olası sonuçları ve maliyetleriyle birlikte açıkça paylaşılır.' },
      { title: 'Özen', text: 'Her dosya, ayrıntılarına inilerek ve güncel içtihatlar takip edilerek hazırlanır.' },
      { title: 'Ulaşılabilirlik', text: 'Sorularınız yanıtsız kalmaz; dosyanızın durumu hakkında düzenli bilgi verilir.' },
    ],
    aboutShort:
      'Hukuk fakültesinden mezun olduktan sonra avukatlık stajını tamamlayarak mesleğe başladı. Aile, iş ve kira hukuku başta olmak üzere danışmanlık ve dava takibi hizmeti vermektedir.',
    about: doc(
      p('Hukuk fakültesinden mezun olduktan sonra avukatlık stajını tamamlayarak mesleğe başladı.'),
      p('Aile, iş ve kira hukuku başta olmak üzere bireysel ve kurumsal müvekkillere danışmanlık ve dava takibi hizmeti vermektedir. Çalışmalarında müvekkillerini sürecin her aşamasında bilgilendirmeyi esas alır.'),
      p('Mesleki gelişimini seminerler ve güncel içtihat takibiyle sürdürmektedir.'),
    ),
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

console.log('Seed complete: 6 practice areas, 5 FAQs, 3 categories, 4 posts (1 draft), 3 press items, site settings.')
process.exit(0)
