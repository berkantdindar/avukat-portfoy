import type { SlugField } from 'payload'

type Slugify = NonNullable<NonNullable<Parameters<SlugField>[0]>['slugify']>

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  ğ: 'g',
  ı: 'i',
  i̇: 'i',
  ö: 'o',
  ş: 's',
  ü: 'u',
}

/** "Kira Artışı Nasıl Hesaplanır?" → "kira-artisi-nasil-hesaplanir" */
export const toSlug = (value: string): string =>
  value
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıöşü]|i̇/g, (ch) => TURKISH_CHAR_MAP[ch] ?? ch)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const slugifyTurkish: Slugify = ({ valueToSlugify }) =>
  typeof valueToSlugify === 'string' ? toSlug(valueToSlugify) : undefined
