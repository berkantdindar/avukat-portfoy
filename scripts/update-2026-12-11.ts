/**
 * 11 Aralık 2026 güncellemesi (avukatın gönderdiği bilgiler):
 *  - Site ayarları: Bursa Barosu sicil no, TBB sicil no, Instagram ve LinkedIn adresleri.
 *    X adresi yalnızca boş ya da yer tutucuysa (https://x.com/) temizlenir.
 *  - Tüketici yazısı: ayıplı hizmette zamanaşımının başlangıcı ("hizmetin ifası tarihinden
 *    itibaren") ve tüketici hakem heyeti sınırı için rakamsız ifade (src/content/articles.ts ile aynı).
 *
 * Çalıştırma: npx payload run scripts/update-2026-12-11.ts
 * .env canlı veritabanını gösteriyorsa (npm run yerel-canli) canlıya uygulanır.
 * Tekrar çalıştırmak bir şey değiştirmez.
 */
import { getPayload } from 'payload'

import config from '../src/payload.config'
import { isProfileUrl } from '../src/lib/seo'

const POST_SLUG = 'ayipli-mal-ve-ayipli-hizmetten-kaynakli-tuketici-hukuku-davalari'

const REPLACEMENTS: [string, string][] = [
  [
    'Zamanaşımı süresi, ayıbın ortaya çıktığı tarihten itibaren başlayacaktır.',
    'Zamanaşımı süresi, hizmetin ifası tarihinden itibaren başlayacaktır.',
  ],
  [
    '2023 yılı için yapılacak başvurularda değeri 66.000 TL (altmış altı bin) Türk Lirasının altında bulunan uyuşmazlıklarda, İl veya İlçe Tüketici Hakem Heyetleri görevlidir.',
    'Değeri her yıl belirlenen parasal sınırın altında bulunan uyuşmazlıklarda İl veya İlçe Tüketici Hakem Heyetleri görevlidir.',
  ],
  [
    'değeri 66.000 TL (altmış altı bin) Türk Lirasının altında bulunan uyuşmazlıklarda tüketici hakem heyetlerine başvuru usulen zorunludur.',
    'değeri her yıl belirlenen parasal sınırın altında bulunan uyuşmazlıklarda tüketici hakem heyetlerine başvuru usulen zorunludur.',
  ],
]

const payload = await getPayload({ config })

/* ------------------------------ site ayarları ------------------------------ */

const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
const settingsData = {
  registrationNo: '6077',
  tbbRegistrationNo: '183307',
  instagram: 'https://www.instagram.com/av.berkaydincersenyol1/',
  linkedin: 'https://www.linkedin.com/in/avberkaydincersenyol/',
  ...(!isProfileUrl(settings.x) && { x: null }),
}
const changed = Object.entries(settingsData).filter(
  ([key, value]) => (settings as unknown as Record<string, unknown>)[key] !== value,
)
if (changed.length) {
  await payload.updateGlobal({ slug: 'site-settings', data: settingsData, depth: 0 })
  payload.logger.info(`Site ayarları güncellendi: ${changed.map(([key]) => key).join(', ')}`)
} else {
  payload.logger.info('Site ayarları zaten güncel.')
}

/* ------------------------------ tüketici yazısı ------------------------------ */

type Node = { type?: string; text?: string; children?: Node[] }

/** Replaces the old sentences inside the text nodes of a Lexical document; returns how many were changed. */
const patch = (node: Node): number => {
  let count = 0
  if (typeof node.text === 'string') {
    for (const [from, to] of REPLACEMENTS) {
      if (node.text.includes(from)) {
        node.text = node.text.replace(from, to)
        count++
      }
    }
  }
  for (const child of node.children ?? []) count += patch(child)
  return count
}

const { docs } = await payload.find({
  collection: 'posts',
  locale: 'tr',
  where: { slug: { equals: POST_SLUG } },
  limit: 1,
  depth: 0,
})
const post = docs[0]
if (!post) {
  payload.logger.warn(`Tüketici yazısı bulunamadı (${POST_SLUG}); yazı değiştirilmedi.`)
} else {
  const content = structuredClone(post.content) as unknown as { root: Node }
  const replaced = patch(content.root)
  if (replaced) {
    await payload.update({
      collection: 'posts',
      id: post.id,
      locale: 'tr',
      data: { content: content as unknown as typeof post.content, _status: 'published' },
      depth: 0,
    })
    payload.logger.info(`Tüketici yazısında ${replaced} ifade düzeltildi.`)
  } else {
    payload.logger.info('Tüketici yazısı zaten güncel (ya da panelde değiştirilmiş; eski ifadeler bulunamadı).')
  }
}

/* --------------------------- canlı sitenin önbelleği --------------------------- */

const panelUrl = process.env.LIVE_PANEL_URL
const secret = process.env.REVALIDATE_SECRET
if (panelUrl && secret) {
  const res = await fetch(new URL('/api/revalidate-site', panelUrl), {
    method: 'POST',
    headers: { 'x-revalidate-secret': secret },
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null)
  payload.logger.info(
    res?.ok
      ? 'Canlı sitenin önbelleği temizlendi; değişiklikler sitede görünür.'
      : 'Canlı sitenin önbelleği temizlenemedi; değişiklikler sitede en geç bir saat içinde görünür.',
  )
}

process.exit(0)
