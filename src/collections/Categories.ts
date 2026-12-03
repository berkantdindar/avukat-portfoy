import { slugField, type CollectionConfig } from 'payload'

import { revalidateHooks } from '../hooks/revalidateSite'
import { slugifyTurkish } from '../utilities/slugify'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Kategori', plural: 'Kategoriler' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'name',
    group: 'Yayınlar',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', localized: true, label: 'Kategori adı', required: true },
    slugField({ useAsSlug: 'name', slugify: slugifyTurkish }),
  ],
}
