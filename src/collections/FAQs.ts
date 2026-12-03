import type { CollectionConfig } from 'payload'

import { revalidateHooks } from '../hooks/revalidateSite'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Soru', plural: 'Sıkça sorulan sorular' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'practiceArea', 'order'],
    group: 'Site içeriği',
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
  ],
}
