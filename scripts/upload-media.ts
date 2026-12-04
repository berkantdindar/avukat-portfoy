/**
 * Uploads the images of the media collection from the local /media folder to the storage the
 * current environment uses (Vercel Blob when BLOB_READ_WRITE_TOKEN is set), and regenerates
 * their sizes. Used once at launch by scripts/neon-aktar.ps1, after the data is copied.
 *
 * Run with: npx payload run scripts/upload-media.ts   (with DATABASE_URL and BLOB_READ_WRITE_TOKEN
 * of the live site in the environment)
 */
import fs from 'node:fs'
import path from 'node:path'

import { getPayload } from 'payload'

import config from '../src/payload.config'

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error('BLOB_READ_WRITE_TOKEN tanımlı değil: görseller yine yerel klasöre yazılırdı. Durduruldu.')
  process.exit(1)
}

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'media', limit: 1000, depth: 0, pagination: false })

let failed = 0
for (const doc of docs) {
  const filePath = path.resolve('media', doc.filename ?? '')
  if (!doc.filename || !fs.existsSync(filePath)) {
    console.warn(`Atlandı (dosya yok): ${doc.filename}`)
    failed++
    continue
  }
  // re-saving with the original file uploads it (and its sizes) to the configured storage
  await payload.update({ collection: 'media', id: doc.id, data: {}, filePath, overrideAccess: true })
  console.log(`Yüklendi: ${doc.filename}`)
}

console.log(`\n${docs.length - failed}/${docs.length} görsel yüklendi.`)
process.exit(failed ? 1 : 0)
