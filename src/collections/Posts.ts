import { slugField, type CollectionConfig } from 'payload'

import { revalidateHooks } from '../hooks/revalidateSite'
import { slugifyTurkish } from '../utilities/slugify'

// News coverage lives in the separate "press" collection (Basında), not here.
export const POST_TYPES = [
  { label: 'Makale', value: 'article' },
  { label: 'Blog', value: 'blog' },
] as const

export type PostType = (typeof POST_TYPES)[number]['value']

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Yazı', plural: 'Yazılar' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'category', 'publishedAt', '_status'],
    listSearchableFields: ['title', 'excerpt'],
    group: 'Yayınlar',
  },
  access: {
    // visitors only see published posts, logged-in users also see drafts
    read: ({ req: { user } }) => (user ? true : { _status: { equals: 'published' } }),
  },
  versions: {
    drafts: true,
    maxPerDoc: 10,
  },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', localized: true, label: 'Başlık', required: true },
    slugField({ useAsSlug: 'title', slugify: slugifyTurkish, localized: true }),
    {
      name: 'excerpt',
      type: 'textarea',
      localized: true,
      label: 'Özet',
      maxLength: 300,
      admin: { description: 'Listelerde ve paylaşımlarda görünen kısa açıklama.' },
    },
    { name: 'coverImage', type: 'upload', relationTo: 'media', label: 'Kapak görseli' },
    { name: 'content', type: 'richText', localized: true, label: 'İçerik', required: true },
    {
      name: 'type',
      type: 'select',
      label: 'Tür',
      required: true,
      defaultValue: 'blog',
      options: [...POST_TYPES],
      index: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      label: 'Kategori',
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Yayın tarihi',
      index: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime', displayFormat: 'dd.MM.yyyy HH:mm' },
      },
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          label: 'SEO başlığı',
          admin: { description: 'Boş bırakılırsa yazının başlığı kullanılır.' },
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          label: 'SEO açıklaması',
          maxLength: 160,
          admin: { description: 'Google sonuçlarında görünen açıklama (en fazla 160 karakter).' },
        },
      ],
    },
  ],
}
