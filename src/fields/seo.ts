/*
 * Search-engine related fields shared by the collections, with hints written for an editor who
 * is not familiar with SEO: what the field is, how to fill it in and why it matters.
 * The components live in src/components/admin/seo.tsx.
 */
import { slugField, type Field, type RowField, type TextField } from 'payload'

import { slugifyTurkish } from '../utilities/slugify'

const COMPONENTS = '/components/admin/seo'

/** Google shows about 60 characters of a title; " | Av. Ad SOYAD" is added after the page title. */
export const SEO_TITLE = { min: 15, max: 35 }
/** Google shows about 155 characters of a description. */
export const SEO_DESCRIPTION = { min: 110, max: 155 }

/** Description with a live character counter (see LengthHint). */
export const lengthHint = (hint: string, range: { min: number; max: number }, fallback?: string) => ({
  Description: { path: `${COMPONENTS}#LengthHint`, clientProps: { hint, ...range, fallback } },
})

/** Slug field labelled in Turkish, with a hint under it. */
export const slugWithHint = ({
  useAsSlug = 'title',
  localized,
  example,
  source = 'Başlıktan',
}: {
  useAsSlug?: string
  /** where the address comes from, e.g. "Kategori adından" */
  source?: string
  localized?: boolean
  /** a full example address, e.g. "siteniz.com/blog/ayipli-mal" */
  example: string
}): Field =>
  slugField({
    useAsSlug,
    slugify: slugifyTurkish,
    localized,
    overrides: (field) => {
      const row = field as RowField
      const slug = row.fields.find((f) => 'name' in f && f.name === 'slug') as TextField
      slug.label = 'Adres (URL)'
      slug.admin = {
        ...slug.admin,
        components: {
          Field: {
            path: `${COMPONENTS}#SlugWithHint`,
            clientProps: {
              useAsSlug,
              hint: `Sayfanın internet adresinin son kısmıdır (örnek: ${example}). ${source} otomatik oluşur; Türkçe harfler sadeleştirilir, boşluklar tireye dönüşür. Yayınladıktan sonra değiştirmeyin: adres değişirse paylaşılmış bağlantılar ve Google'daki kayıt çalışmaz hale gelir. Mutlaka değiştirmeniz gerekirse yanındaki "Kilidi Aç" düğmesini kullanın.`,
            },
          },
        },
      }
      return row
    },
  })

/** Read-only preview of the Google result; `basePath` is the Turkish page folder, e.g. "/blog". */
export const seoPreview = (
  basePath: string,
  titleFields: string[],
  descriptionFields: string[],
  options: { withCity?: boolean } = {},
): Field => ({
  name: 'seoPreview',
  type: 'ui',
  admin: {
    components: {
      Field: { path: `${COMPONENTS}#SeoPreview`, clientProps: { basePath, titleFields, descriptionFields, ...options } },
    },
  },
})

export const SEO_GROUP_DESCRIPTION =
  'Bu bölüm, yazının Google aramalarında nasıl görüneceğini belirler. Doldurmak zorunlu değildir: boş bırakırsanız başlık ve özet kullanılır. Yine de kısa, açık ve insanların arayacağı kelimeleri içeren bir başlık ve açıklama, yazınızın aramalarda bulunmasını ve tıklanmasını kolaylaştırır. Avukatlık meslek kuralları gereği "uzman", "en iyi", "garantili sonuç" gibi ifadeler kullanmayın.'

/** "SEO" group of a post: Google title and description, with the preview above them. */
export const seoGroup = (basePath: string): Field => ({
  name: 'seo',
  type: 'group',
  label: 'Google görünümü (SEO)',
  admin: { description: SEO_GROUP_DESCRIPTION },
  fields: [
    seoPreview(basePath, ['seo.title', 'title'], ['seo.description', 'excerpt']),
    {
      name: 'title',
      type: 'text',
      localized: true,
      label: 'Google başlığı',
      admin: {
        components: lengthHint(
          'Google sonuçlarında mavi, tıklanabilir satır olarak görünür. Konuyu birkaç kelimeyle söyleyin ve en önemli kelimeyi başa koyun (örnek: "Ayıplı Mal ve Tüketici Hakları"). Adınız sonuna otomatik eklenir, ayrıca yazmayın.',
          SEO_TITLE,
          'yazının başlığı',
        ),
      },
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: 'Google açıklaması',
      maxLength: 160,
      admin: {
        components: lengthHint(
          'Google’da başlığın altında görünen bir iki cümlelik tanıtımdır. Okuyana yazıda ne bulacağını anlatın; insanların arayacağı kelimeleri (örneğin "kira artışı", "tahliye") doğal bir dille cümleye yerleştirin. Kelimeleri art arda sıralamak işe yaramaz.',
          SEO_DESCRIPTION,
          'özet',
        ),
      },
    },
  ],
})
