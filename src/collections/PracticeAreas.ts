import { slugField, type CollectionConfig } from 'payload'

import { revalidateHooks } from '../hooks/revalidateSite'
import { slugifyTurkish } from '../utilities/slugify'

export const PracticeAreas: CollectionConfig = {
  slug: 'practice-areas',
  labels: { singular: 'Çalışma alanı', plural: 'Çalışma alanları' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order'],
    group: 'Site içeriği',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', localized: true, label: 'Başlık', required: true },
    slugField({ useAsSlug: 'title', slugify: slugifyTurkish, localized: true }),
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      label: 'Kısa açıklama',
      maxLength: 200,
      admin: { description: 'Ana sayfadaki kartlarda görünür.' },
    },
    {
      name: 'icon',
      type: 'select',
      label: 'İkon',
      defaultValue: 'scale',
      // keys must match src/components/practiceAreaIcons.ts
      options: [
        { label: 'Terazi (genel)', value: 'scale' },
        { label: 'Aile', value: 'family' },
        { label: 'Kalp / el sıkışma (sosyal güvenlik)', value: 'heart' },
        { label: 'Çanta (iş)', value: 'briefcase' },
        { label: 'Tokmak (ceza)', value: 'gavel' },
        { label: 'Ev (kira, gayrimenkul)', value: 'house' },
        { label: 'Kamu binası (idare)', value: 'landmark' },
        { label: 'Şirket binası (ticaret)', value: 'company' },
        { label: 'Apartman (kat mülkiyeti)', value: 'apartment' },
        { label: 'Belge rulosu (miras)', value: 'scroll' },
        { label: 'El sıkışma (sözleşme)', value: 'handshake' },
        { label: 'Kalkan (tüketici)', value: 'shield' },
        { label: 'Şemsiye (sigorta)', value: 'umbrella' },
        { label: 'Kimlik kartı (kişiler hukuku)', value: 'person' },
        { label: 'Dosya (icra, idari işlemler)', value: 'file' },
        { label: 'Para (alacak, vergi)', value: 'coins' },
        { label: 'Araç (trafik kazası)', value: 'car' },
        { label: 'Sağlık (malpraktis)', value: 'health' },
        { label: 'Dünya (yabancılar hukuku)', value: 'globe' },
      ],
      admin: { position: 'sidebar', description: 'Kartlarda gösterilen simge.' },
    },
    { name: 'content', type: 'richText', localized: true, label: 'Detaylı açıklama' },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Görsel' },
    {
      name: 'order',
      type: 'number',
      label: 'Sıra',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Küçük sayı önce gösterilir.' },
    },
  ],
}
