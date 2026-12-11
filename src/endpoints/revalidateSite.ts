import { timingSafeEqual } from 'crypto'
import type { Endpoint } from 'payload'

import { clearSiteCache } from '@/hooks/revalidateSite'

/** Kısa ya da tahmin edilebilir bir anahtarla bu adres hiç açılmaz. */
const MIN_SECRET_LENGTH = 32

const sameSecret = (given: string, expected: string) => {
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

/**
 * POST /api/revalidate-site (yalnızca panel adresinde açık, bkz. proxy.ts)
 *
 * Bu bilgisayarda canlı veritabanıyla çalışan panel bir kayıttan sonra buraya istek atar, canlı
 * site önbelleğini temizler (hooks/revalidateSite.ts). İki tarafta aynı REVALIDATE_SECRET olmalı.
 */
export const revalidateSiteEndpoint: Endpoint = {
  path: '/revalidate-site',
  method: 'post',
  handler: async (req) => {
    const expected = process.env.REVALIDATE_SECRET ?? ''
    const given = req.headers.get('x-revalidate-secret') ?? ''
    if (expected.length < MIN_SECRET_LENGTH || !sameSecret(given, expected)) {
      return Response.json({ error: 'Yetkisiz' }, { status: 401 })
    }
    clearSiteCache()
    return Response.json({ ok: true })
  },
}
