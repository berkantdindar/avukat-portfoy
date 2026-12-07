/**
 * Copies every file from one Vercel Blob store to another, keeping the same paths.
 * Used when the site moves to another Vercel account: Payload builds image addresses from the
 * store in BLOB_READ_WRITE_TOKEN plus the file name, so once the files exist under the same
 * names in the new store, the site finds them with the new token and nothing in the database
 * has to change.
 *
 * Run through scripts/blob-kopyala.ps1 (npm run blob-kopyala), which asks for both tokens.
 * Safe to run again: files that already exist in the new store with the same size are skipped.
 * Nothing is deleted from the old store.
 */
import { del, head, list, put } from '@vercel/blob'

const from = (process.env.BLOB_FROM_TOKEN || '').trim()
const to = (process.env.BLOB_TO_TOKEN || '').trim()

const storeId = (token) => token.match(/^vercel_blob_rw_([a-z\d]+)_[a-z\d]+$/i)?.[1]?.toLowerCase()

if (!storeId(from) || !storeId(to)) {
  console.error('Anahtarlardan biri geçersiz: ikisi de "vercel_blob_rw_" ile başlamalı.')
  process.exit(1)
}
if (storeId(from) === storeId(to)) {
  console.error('İki anahtar aynı depoya ait. Eski ve yeni hesabın anahtarlarını girdiğinizden emin olun.')
  process.exit(1)
}

const targetBase = `https://${storeId(to)}.public.blob.vercel-storage.com`

const stop = (message) => {
  console.error(message)
  process.exit(1)
}

/**
 * Before copying, makes sure the new store accepts public files with this token. The site's
 * storage adapter only works with a public store, and the library reports both a wrong token and
 * a private store as the same "access denied", so each is tried on its own.
 */
async function checkTarget() {
  try {
    await list({ token: to, limit: 1 })
  } catch (err) {
    stop(`Yeni hesabın anahtarı kabul edilmedi (${err instanceof Error ? err.message : err}).
Yeni hesapta Storage > avukat-medya > .env.local sekmesindeki BLOB_READ_WRITE_TOKEN değerini kopyaladığınızdan emin olun.`)
  }
  const probe = `kopyalama-denemesi-${Date.now()}.txt`
  let publicError
  try {
    const { url } = await put(probe, 'ok', { access: 'public', token: to, addRandomSuffix: false })
    await del(url, { token: to })
    return
  } catch (err) {
    publicError = err
  }
  let isPrivate = false
  try {
    const { url } = await put(probe, 'ok', { access: 'private', token: to, addRandomSuffix: false })
    await del(url, { token: to })
    isPrivate = true
  } catch {
    /* not a private store either: report the original error below */
  }
  if (isPrivate) {
    stop(`Yeni depo "Private" (gizli) olarak açılmış; site görselleri herkese açık (Public) bir depoda bekliyor.
Yeni hesapta bu depoyu silip aynı adla "Public" seçerek yeniden oluşturun, projeye bağlayın, yeni anahtarla betiği tekrar çalıştırın.`)
  }
  stop(`Yeni depoya dosya yazılamadı (${publicError instanceof Error ? publicError.message : publicError}).
Anahtarın yeni hesaptaki avukat-medya deposuna ait olduğunu ve deponun "Public" olduğunu kontrol edin.`)
}

await checkTarget()

/** size of the file in the new store, or null when it is not there yet */
async function existingSize(pathname) {
  try {
    const info = await head(`${targetBase}/${pathname}`, { token: to })
    return info.size
  } catch {
    return null
  }
}

let copied = 0
let skipped = 0
let failed = 0
let cursor

do {
  const page = await list({ token: from, cursor, limit: 1000 })
  for (const blob of page.blobs) {
    try {
      if ((await existingSize(blob.pathname)) === blob.size) {
        skipped++
        continue
      }
      const res = await fetch(blob.url)
      if (!res.ok) throw new Error(`indirilemedi (HTTP ${res.status})`)
      const body = Buffer.from(await res.arrayBuffer())
      await put(blob.pathname, body, {
        access: 'public',
        token: to,
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: res.headers.get('content-type') || undefined,
        // same cache lifetime the site's storage adapter uses for uploads
        cacheControlMaxAge: 60 * 60 * 24 * 365,
      })
      copied++
      console.log(`Kopyalandı: ${blob.pathname}`)
    } catch (err) {
      failed++
      console.error(`Kopyalanamadı: ${blob.pathname} (${err instanceof Error ? err.message : err})`)
    }
  }
  cursor = page.hasMore ? page.cursor : undefined
} while (cursor)

console.log(`\n${copied} dosya kopyalandı, ${skipped} dosya zaten vardı, ${failed} dosyada hata.`)
process.exit(failed ? 1 : 0)
