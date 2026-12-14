import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '../hooks/revalidateSite'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site bilgileri',
  hooks: { afterChange: [revalidateGlobal] },
  admin: {
    group: 'Site',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Kimlik',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'firstName',
                  type: 'text',
                  label: 'Ad',
                  required: true,
                  admin: { placeholder: 'Berkay Dinçer' },
                },
                {
                  name: 'lastName',
                  type: 'text',
                  label: 'Soyad',
                  required: true,
                  admin: {
                    placeholder: 'Şenyol',
                    description: 'Sitede otomatik olarak büyük harfle yazılır.',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'bar', type: 'text', localized: true, label: 'Kayıtlı olduğu baro' },
                { name: 'registrationNo', type: 'text', label: 'Baro sicil no' },
                { name: 'tbbRegistrationNo', type: 'text', label: 'TBB sicil no' },
              ],
            },
            { name: 'city', type: 'text', label: 'Şehir', admin: { placeholder: 'Bursa' } },
          ],
        },
        {
          label: 'Ana sayfa',
          fields: [
            {
              name: 'heroText',
              type: 'textarea',
              localized: true,
              label: 'İsim altındaki tanıtım metni',
              maxLength: 280,
            },
            {
              name: 'approachTitle',
              type: 'text',
              localized: true,
              label: 'Çalışma anlayışı başlığı',
              maxLength: 80,
              admin: { placeholder: 'Analitik strateji, şeffaf temsil' },
            },
            {
              name: 'statement',
              type: 'textarea',
              localized: true,
              label: 'Çalışma anlayışı metni',
              maxLength: 400,
              admin: {
                description:
                  'Ana sayfadaki "Çalışma anlayışı" bölümünde başlığın altında yer alır. Alıntı gibi değil, genel bir dille yazılması önerilir.',
              },
            },
            {
              name: 'principles',
              type: 'array',
              label: 'İlkeler',
              labels: { singular: 'İlke', plural: 'İlkeler' },
              maxRows: 4,
              fields: [
                { name: 'title', type: 'text', localized: true, label: 'Başlık', required: true },
                { name: 'text', type: 'textarea', localized: true, label: 'Açıklama', maxLength: 200 },
              ],
            },
          ],
        },
        {
          label: 'Hakkımda',
          fields: [
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              label: 'Portre fotoğrafı',
              admin: { description: 'Dikey (portre) bir fotoğraf en iyi sonucu verir.' },
            },
            {
              name: 'aboutShort',
              type: 'textarea',
              localized: true,
              label: 'Kısa tanıtım',
              maxLength: 500,
              admin: { description: 'Ana sayfadaki "Hakkımda" bölümünde görünür.' },
            },
            { name: 'about', type: 'richText', localized: true, label: 'Hakkımda sayfası metni' },
            {
              name: 'career',
              type: 'array',
              label: 'Eğitim ve kariyer',
              labels: { singular: 'Satır', plural: 'Satırlar' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'year', type: 'text', label: 'Yıl', admin: { width: '25%' } },
                    { name: 'description', type: 'text', localized: true, label: 'Açıklama', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'İletişim',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', label: 'Telefon' },
                { name: 'email', type: 'email', label: 'E-posta' },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'whatsapp',
                  type: 'text',
                  label: 'WhatsApp numarası',
                  admin: {
                    placeholder: '90 532 000 00 00',
                    description: 'Ülke koduyla birlikte. Boş bırakılırsa WhatsApp butonu gizlenir.',
                  },
                },
                {
                  name: 'whatsappMessage',
                  type: 'text',
                  localized: true,
                  label: 'WhatsApp hazır mesajı',
                  defaultValue: 'Merhaba, randevu almak istiyorum.',
                  admin: { description: 'Ziyaretçi butona bastığında mesaj kutusunda hazır gelir.' },
                },
              ],
            },
            {
              name: 'address',
              type: 'textarea',
              label: 'Adres',
              admin: {
                description: 'Son satıra posta kodu ve ilçe / il yazın (ör. 16080 Osmangazi / Bursa).',
              },
            },
            {
              name: 'addressNote',
              type: 'text',
              localized: true,
              label: 'Adres tarifi',
              admin: { placeholder: 'Opet Benzin İstasyonu yanı, Plaza Turizm üstü' },
            },
            {
              name: 'mapQuery',
              type: 'text',
              label: 'Harita konumu',
              admin: {
                description:
                  'İsteğe bağlı. Haritanın doğru noktayı göstermesi için sade bir adres veya koordinat (ör. 40.2105, 29.0090). Boş bırakılırsa adres kullanılır.',
              },
            },
            {
              name: 'mapUrl',
              type: 'text',
              label: 'Google Haritalar linki',
              admin: {
                description: 'İsteğe bağlı. Boş bırakılırsa adresten otomatik oluşturulur.',
              },
            },
            {
              name: 'workingHours',
              type: 'text',
              localized: true,
              label: 'Çalışma saatleri',
              admin: { placeholder: 'Pazartesi – Cumartesi 09:00 – 19:00' },
            },
          ],
        },
        {
          label: 'Sosyal medya',
          fields: [
            { name: 'linkedin', type: 'text', label: 'LinkedIn' },
            { name: 'instagram', type: 'text', label: 'Instagram' },
            { name: 'x', type: 'text', label: 'X (Twitter)' },
          ],
        },
      ],
    },
  ],
}
