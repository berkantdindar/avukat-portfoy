import type { CollectionConfig } from 'payload'

import { revalidateHooks } from '../hooks/revalidateSite'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Görsel', plural: 'Medya' },
  hooks: revalidateHooks,
  admin: {
    group: 'Site içeriği',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      localized: true,
      label: 'Alternatif metin',
      required: true,
      admin: { description: 'Görseli kısaca tarif edin. Erişilebilirlik ve SEO için kullanılır.' },
    },
  ],
  upload: {
    // SVG is intentionally disabled: it can embed scripts and sharp's SVG handler has a known vulnerability
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 800 },
      { name: 'wide', width: 1600 },
    ],
    adminThumbnail: 'thumbnail',
  },
}
