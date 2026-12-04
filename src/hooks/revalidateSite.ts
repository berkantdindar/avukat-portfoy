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
const revalidateAll = () => {
  try {
    revalidateTag(SITE_CACHE_TAG, { expire: 0 })
    revalidatePath('/', 'layout')
  } catch {
    // Next.js isteği dışında çağrıldı
  }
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
