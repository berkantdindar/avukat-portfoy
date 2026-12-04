import type { CollectionConfig } from 'payload'

import { slugWithHint } from '../fields/seo'
import { revalidateHooks } from '../hooks/revalidateSite'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Kategori', plural: 'Kategoriler' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'name',
    group: false, // off the menu: chosen or added from a post's "Kategori" field
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', localized: true, label: 'Kategori adı', required: true },
    slugWithHint({ useAsSlug: 'name', example: 'tuketici-hukuku', source: 'Kategori adından' }),
  ],
}
