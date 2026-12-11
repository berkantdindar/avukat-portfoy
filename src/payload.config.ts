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
import { revalidateSiteEndpoint } from './endpoints/revalidateSite'
import { PANEL_TRANSLATIONS_TR } from './i18n/panelTranslations'
import { FAVICON_SVG, svgDataUri } from './lib/favicon'
import { SiteSettings } from './globals/SiteSettings'

/** Browser tab icon of the panel (inline: the panel host serves no static files). */
const PANEL_FAVICON = svgDataUri(FAVICON_SVG)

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
      // site, account and sign-out written out at the bottom of the menu
      afterNavLinks: ['/components/admin/NavFooter#NavFooter'],
      providers: ['/components/admin/PanelFonts#PanelFonts'],
      // greeting, quick actions and recent content above the default collection cards
      beforeDashboard: ['/components/admin/Welcome#Welcome'],
      // no e-mail password reset: tells the user whom to ask instead
      afterLogin: ['/components/admin/LoginHelp#LoginHelp'],
    },
  },
  i18n: {
    supportedLanguages: { tr },
    fallbackLanguage: 'tr',
    // clearer wording for some of Payload's Turkish texts ("yerel ayar" → "dil" …)
    translations: { tr: PANEL_TRANSLATIONS_TR },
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
  endpoints: [revalidateSiteEndpoint],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // Outside production Payload syncs the tables to the code on its own ("push"). Only allowed
    // on the local Docker database: a script run from this computer against Neon (set-password,
    // upload-media) must never change the live tables; they change only through migrations.
    push: /@(127\.0\.0\.1|localhost)[:/]/.test(process.env.DATABASE_URL || ''),
  }),
  sharp,
  plugins: [
    // On Vercel, uploads go to Vercel Blob when BLOB_READ_WRITE_TOKEN is set.
    // Locally (no token) they are stored in the /media folder.
    vercelBlobStorage({
      // With a token the plugin adds a hidden media._objectkey column. Create migrations
      // (payload migrate:create) with a Blob token in .env so they match the live tables.
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
