import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/**
 * Panelde içerik değişince sitenin önbelleğini temizler, değişiklik sitede hemen görünür.
 * Next.js dışında çalışırken (ör. seed script) revalidatePath hata verir, o yüzden sessizce geçilir.
 */
const revalidateAll = () => {
  try {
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
