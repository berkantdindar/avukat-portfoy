import type { CollectionConfig } from 'payload'

import { lengthHint, seoGroup, slugWithHint } from '../fields/seo'
import { showOnHome } from '../fields/showOnHome'
import { revalidateHooks } from '../hooks/revalidateSite'

// News coverage lives in the separate "press" collection (Basında), not here.
export const POST_TYPES = [
  { label: 'Makale', value: 'article' },
  { label: 'Blog', value: 'blog' },
] as const

export type PostType = (typeof POST_TYPES)[number]['value']

export const Posts: CollectionConfig = {
  slug: 'posts',
  // one section for both post types (Tür: Makale / Blog); the singular reads in "Yeni Yazı oluştur"
  labels: { singular: 'Yazı', plural: 'Blog / Makale' },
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
    {
      name: 'title',
      type: 'text',
      localized: true,
      label: 'Başlık',
      required: true,
      admin: {
        description:
          'Konuyu açıkça söyleyen bir başlık seçin. İnsanların Google’a yazacağı kelimeleri içeren başlıklar ("Kira Artışı Nasıl Hesaplanır?" gibi) aramalarda daha kolay bulunur.',
      },
    },
    slugWithHint({ localized: true, example: 'siteniz.com/blog/kira-artisi-nasil-hesaplanir' }),
    {
      name: 'excerpt',
      type: 'textarea',
      localized: true,
      label: 'Özet',
      maxLength: 300,
      admin: {
        components: lengthHint(
          'Yazı listelerinde, kartlarda ve bağlantı WhatsApp, LinkedIn gibi yerlerde paylaşıldığında görünen kısa tanıtım. Aşağıdaki Google açıklaması boş kalırsa Google da bunu gösterir. Yazının konusunu bir iki cümleyle anlatmanız yeterli.',
          { min: 100, max: 200 },
        ),
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Kapak görseli',
      admin: {
        description:
          'İsteğe bağlı. Yazının başında ve bağlantı paylaşıldığında önizlemede görünür. Yatay (geniş) bir görsel seçin; yüklerken "Alternatif metin" alanını doldurmayı unutmayın.',
      },
    },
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
      // categories have no menu entry: they are picked, added or renamed right here
      admin: {
        position: 'sidebar',
        allowCreate: true,
        allowEdit: true,
        description:
          'Yazının konusu; sitede başlığın üstünde görünür. Listede yoksa yanındaki + düğmesiyle yeni kategori ekleyin (ör. Aile Hukuku).',
      },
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
    showOnHome(
      'Ana sayfada en yeni yazılar gösterilir (basında haberi varsa 2, yoksa 3 yazı). İşaretlediğiniz yazılar en yenisinden başlayarak önce gelir; kalan yerler en yeni yazılarla doldurulur.',
    ),
    seoGroup('/blog'),
  ],
}
