import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { tr } from '@payloadcms/translations/languages/tr'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Categories } from './collections/Categories'
import { FAQs } from './collections/FAQs'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { PracticeAreas } from './collections/PracticeAreas'
import { Press } from './collections/Press'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

/** Browser tab icon of the panel: gold scales on navy (inline, the panel host serves no static files). */
const PANEL_FAVICON =
  'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%2215.5%22%20fill%3D%22%230b1a2e%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%2214%22%20fill%3D%22none%22%20stroke%3D%22%23b8955a%22%20stroke-width%3D%221%22%2F%3E%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2218%22%20height%3D%2218%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23d4b984%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20aria-hidden%3D%22true%22%20x%3D%227%22%20y%3D%227%22%3E%3Cpath%20d%3D%22M12%203v18%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m19%208%203%208a5%205%200%200%201-6%200zV7%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M3%207h1a17%2017%200%200%200%208-2%2017%2017%200%200%200%208%202h1%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22m5%208%203%208a5%205%200%200%201-6%200zV7%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M7%2021h10%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E%3C%2Fsvg%3E'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Yönetim Paneli',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: PANEL_FAVICON }],
    },
    components: {
      // the site's emblem and name instead of Payload's logo
      graphics: {
        Logo: '/components/admin/Brand#Logo',
        Icon: '/components/admin/Brand#Icon',
      },
      beforeNavLinks: ['/components/admin/Brand#NavBrand'],
      providers: ['/components/admin/PanelFonts#PanelFonts'],
      // greeting, quick actions and recent content above the default collection cards
      beforeDashboard: ['/components/admin/Welcome#Welcome'],
    },
  },
  i18n: {
    supportedLanguages: { tr },
    fallbackLanguage: 'tr',
  },
  // content is entered per language in the panel; missing translations fall back to Turkish
  localization: {
    locales: [
      { label: 'Türkçe', code: 'tr' },
      { label: 'English', code: 'en' },
    ],
    defaultLocale: 'tr',
    fallback: true,
  },
  collections: [Posts, Press, Categories, PracticeAreas, FAQs, Media, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [
    // On Vercel, uploads go to Vercel Blob when BLOB_READ_WRITE_TOKEN is set.
    // Locally (no token) they are stored in the /media folder.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
