import { revalidatePath, revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

import { SITE_CACHE_TAG } from '@/lib/cacheTags'

/**
 * Panelde içerik değişince sitenin önbelleğini temizler, değişiklik sitede hemen görünür.
 * Sayfaların yanında, sorgu sonuçlarının önbelleği de (SITE_CACHE_TAG) silinir.
 * Next.js dışında çalışırken (ör. seed script) revalidatePath hata verir, o yüzden sessizce geçilir.
 */
export const clearSiteCache = () => {
  try {
    revalidateTag(SITE_CACHE_TAG, { expire: 0 })
    revalidatePath('/', 'layout')
  } catch {
    // Next.js isteği dışında çağrıldı
  }
}

/**
 * Panel bu bilgisayarda canlı veritabanıyla çalışırken (LIVE_PANEL_URL tanımlı) canlı sitenin
 * önbelleği Vercel'dedir, buradaki temizlik ona ulaşmaz: canlı panelden temizlemesi istenir
 * (endpoints/revalidateSite.ts). Vercel'de çalışırken gerekmez.
 */
const clearLiveSiteCache = () => {
  const panelUrl = process.env.LIVE_PANEL_URL
  const secret = process.env.REVALIDATE_SECRET
  if (!panelUrl || !secret || process.env.VERCEL) return
  void fetch(new URL('/api/revalidate-site', panelUrl), {
    method: 'POST',
    headers: { 'x-revalidate-secret': secret },
    signal: AbortSignal.timeout(10_000),
  })
    .then((res) => {
      if (!res.ok) {
        console.warn(
          `Canlı sitenin önbelleği temizlenemedi (HTTP ${res.status}); değişiklik sitede en geç bir saat içinde görünür.`,
        )
      }
    })
    .catch((err: unknown) => {
      console.warn(
        `Canlı sitenin önbelleği temizlenemedi (${err instanceof Error ? err.message : err}); değişiklik sitede en geç bir saat içinde görünür.`,
      )
    })
}

const revalidateAll = () => {
  clearSiteCache()
  clearLiveSiteCache()
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  revalidateAll()
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidateAll()
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  revalidateAll()
  return doc
}

export const revalidateHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
}
