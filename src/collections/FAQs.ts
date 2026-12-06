import type { CollectionConfig } from 'payload'

import { showOnHome } from '../fields/showOnHome'
import { revalidateHooks } from '../hooks/revalidateSite'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Soru', plural: 'Sık sorulan sorular' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'practiceArea', 'order', 'showOnHome'],
    group: 'Site',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  fields: [
    { name: 'question', type: 'text', localized: true, label: 'Soru', required: true },
    { name: 'answer', type: 'richText', localized: true, label: 'Cevap', required: true },
    {
      name: 'practiceArea',
      type: 'relationship',
      relationTo: 'practice-areas',
      label: 'İlgili çalışma alanı',
      admin: {
        position: 'sidebar',
        description: 'Seçilirse soru o çalışma alanının sayfasında da gösterilir.',
      },
    },
    {
      name: 'order',
      type: 'number',
      label: 'Sıra',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Küçük sayı önce gösterilir.' },
    },
    showOnHome(
      'Ana sayfada en fazla 5 soru gösterilir; işaretlediğiniz sorular Sıra değerine göre önce gelir. Hiç soru işaretlemezseniz ya da 5’ten az işaretlerseniz kalan yerler kendiliğinden doldurulur (önce genel sorular, sonra her çalışma alanının ilk sorusu).',
    ),
  ],
}
