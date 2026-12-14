import type { CollectionConfig } from 'payload'

import { showOnHome } from '../fields/showOnHome'
import { revalidateHooks } from '../hooks/revalidateSite'

/** News articles published about the lawyer in external media ("Basında"). */
export const Press: CollectionConfig = {
  slug: 'press',
  labels: { singular: 'Basın haberi', plural: 'Basında' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'outlet', 'publishedAt', 'showOnHome'],
    group: 'Yayınlar',
    description: 'Hakkınızda basında çıkan haberler. Her kayıt haberin kendi sitesine bağlantı verir.',
  },
  access: {
    read: () => true,
  },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', localized: true, label: 'Haber başlığı', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'outlet',
          type: 'text',
          label: 'Yayın organı',
          required: true,
          admin: { placeholder: 'Gazete, dergi veya haber sitesi adı' },
        },
        {
          name: 'publishedAt',
          type: 'date',
          label: 'Yayın tarihi',
          required: true,
          admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' } },
        },
      ],
    },
    {
      name: 'url',
      type: 'text',
      label: 'Haber linki',
      required: true,
      admin: { placeholder: 'https://...' },
      validate: (value: unknown) =>
        typeof value === 'string' && /^https?:\/\/\S+$/i.test(value)
          ? true
          : 'Geçerli bir bağlantı girin (https:// ile başlamalı).',
    },
    {
      name: 'excerpt',
      type: 'textarea',
      localized: true,
      label: 'Kısa özet',
      maxLength: 300,
      admin: { description: 'Haberden kısa bir alıntı veya özet (isteğe bağlı).' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Görsel',
      admin: { description: 'Yayın organının logosu veya haber görseli (isteğe bağlı).' },
    },
    showOnHome(
      'Ana sayfada en fazla 3 haber gösterilir; işaretlediğiniz haberler en yenisinden başlayarak önce gelir. Hiç haber işaretlemezseniz ya da 3’ten az işaretlerseniz kalan yerler önce başlığında, sonra özetinde adınız geçen haberlerle, ardından diğer yeni haberlerle doldurulur; aynı günlerde çıkan haberlerden yalnızca biri alınır.',
    ),
  ],
}
