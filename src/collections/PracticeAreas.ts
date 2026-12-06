import type { CollectionConfig } from 'payload'

import { lengthHint, SEO_DESCRIPTION, seoPreview, slugWithHint } from '../fields/seo'
import { revalidateHooks } from '../hooks/revalidateSite'

export const PracticeAreas: CollectionConfig = {
  slug: 'practice-areas',
  labels: { singular: 'Çalışma alanı', plural: 'Çalışma alanları' },
  hooks: revalidateHooks,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order'],
    group: 'Site',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      label: 'Başlık',
      required: true,
      admin: {
        description:
          'Alanın herkesçe bilinen adını kullanın ("Kira Hukuku", "Boşanma ve Aile Hukuku" gibi). Google’da sayfa başlığı olarak şehirle birlikte görünür (örnek: "Kira Hukuku – Bursa").',
      },
    },
    slugWithHint({ localized: true, example: 'siteniz.com/calisma-alanlari/kira-hukuku' }),
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      label: 'Kısa açıklama',
      maxLength: 200,
      admin: {
        components: lengthHint(
          'Çalışma alanları sayfasındaki kartta ve alan sayfasının başında görünür; ana sayfadaki kartta yalnızca ilk iki satırı çıkar, bu yüzden en önemli işleri başa yazın. Google da bu metni sayfanın açıklaması olarak gösterir. Bu alanda hangi işlerde yardımcı olduğunuzu bir iki cümleyle, sade bir dille anlatın (örnek: "Kira tespiti, tahliye ve kira alacağı davalarında danışmanlık ve temsil.").',
          SEO_DESCRIPTION,
        ),
      },
    },
    seoPreview('/calisma-alanlari', ['title'], ['summary'], { withCity: true }),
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
        { label: 'Ev (gayrimenkul)', value: 'house' },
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
        { label: 'Anahtar (kira)', value: 'key' },
        { label: 'Bilgisayar (bilişim, KVKK)', value: 'laptop' },
        { label: 'Ampul (marka, patent, telif)', value: 'lightbulb' },
        { label: 'Banka kartı (bankacılık)', value: 'card' },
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
