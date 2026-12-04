'use client'

/*
 * Panel helpers for search-engine fields, written for an editor who is not familiar with SEO:
 * a plain-language hint with a live character counter, the slug field with a hint, and a
 * preview of how the page appears in Google results.
 */
import { FieldDescription, SlugField, useFormFields, useLocale } from '@payloadcms/ui'
import { useEffect, useState } from 'react'

import { DEFAULT_LOCALE, isLocale, localizePath } from '@/i18n/config'
import { DICTIONARIES } from '@/i18n/dictionaries'

const useFieldValue = (path: string): string => {
  const value = useFormFields(([fields]) => fields[path]?.value)
  return typeof value === 'string' ? value : ''
}

const SEPARATOR = '<|>'

/** Current values of several fields (selected as one string so the form re-renders only on change). */
const useFieldValues = (paths: string[]): string[] =>
  useFormFields(([fields]) =>
    paths.map((p) => (typeof fields[p]?.value === 'string' ? fields[p].value : '')).join(SEPARATOR),
  ).split(SEPARATOR)

type LengthHintProps = {
  path: string
  hint: string
  /** recommended range in characters */
  min: number
  max: number
  /** what the site uses when the field is left empty, e.g. "yazının başlığı" */
  fallback?: string
}

/** Field description with a counter that says whether the text has a good length. */
export function LengthHint({ path, hint, min, max, fallback }: LengthHintProps) {
  const length = useFieldValue(path).trim().length

  let tone: 'empty' | 'short' | 'ok' | 'long' = 'ok'
  let status = 'İdeal uzunluk'
  if (length === 0) {
    tone = 'empty'
    status = fallback ? `Boş: yerine ${fallback} kullanılacak` : 'Henüz yazılmadı'
  } else if (length < min) {
    tone = 'short'
    status = 'Biraz kısa, bir iki kelime daha eklenebilir'
  } else if (length > max) {
    tone = 'long'
    status = 'Uzun: Google fazlasını “…” ile keser'
  }

  return (
    <div className="seo-hint">
      <p className="seo-hint__text">{hint}</p>
      <p className={`seo-hint__meter seo-hint__meter--${tone}`}>
        <span className="seo-hint__count">{length} karakter</span>
        <span aria-hidden="true">·</span>
        <span>{status}</span>
        <span className="seo-hint__range">
          (önerilen {min}–{max})
        </span>
      </p>
    </div>
  )
}

type SlugWithHintProps = React.ComponentProps<typeof SlugField> & { hint: string }

/** Payload's slug field does not show a description, so it is rendered underneath. */
export function SlugWithHint({ hint, ...props }: SlugWithHintProps) {
  return (
    <div className="seo-slug">
      <SlugField {...props} />
      <FieldDescription description={hint} path={props.path ?? props.field.name} />
    </div>
  )
}

type SeoPreviewProps = {
  /** Turkish page folder, e.g. "/blog" */
  basePath: string
  titleFields: string[]
  descriptionFields: string[]
  /** the site adds " – City" after the title (practice area pages) */
  withCity?: boolean
}

type Settings = { firstName?: string; lastName?: string; city?: string }

/** Public site host: NEXT_PUBLIC_SITE_URL, or the panel host without "panel." (browser only). */
const siteHost = () =>
  process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host
    : window.location.host.replace(/^panel\./, '')

const clip = (value: string, max: number) =>
  value.length > max ? `${value.slice(0, max).replace(/\s+\S*$/, '')} …` : value

/** Approximation of a Google result for the document being edited, updated while typing. */
export function SeoPreview({ basePath, titleFields, descriptionFields, withCity }: SeoPreviewProps) {
  const { code } = useLocale()
  const locale = isLocale(code) ? code : DEFAULT_LOCALE
  const [settings, setSettings] = useState<Settings>({})
  // set in an effect: the server render has no window, and both renders must match
  const [host, setHost] = useState('')

  useEffect(() => {
    setHost(siteHost())
    fetch('/api/globals/site-settings?depth=0', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : {}))
      .then(setSettings)
      .catch(() => {})
  }, [])

  const titles = useFieldValues(titleFields)
  const descriptions = useFieldValues(descriptionFields)
  const slug = useFieldValue('slug')

  const name = settings.firstName
    ? `${DICTIONARIES[locale].common.honorific} ${settings.firstName} ${(settings.lastName ?? '').toLocaleUpperCase('tr-TR')}`
    : ''
  const baseTitle = titles.find((t) => t.trim()) ?? ''
  const pageTitle = baseTitle && withCity && settings.city ? `${baseTitle} – ${settings.city}` : baseTitle
  const title = pageTitle ? (name ? `${pageTitle} | ${name}` : pageTitle) : 'Başlık yazıldığında burada görünecek'
  const description =
    descriptions.find((d) => d.trim()) ?? 'Açıklama yazıldığında burada görünecek. Boş kalırsa Google sayfadan rastgele bir parça seçer.'
  const path = localizePath(`${basePath}/${slug || '…'}`, locale)
  const crumbs = path.split('/').filter(Boolean).join(' › ')

  return (
    <div className="seo-preview">
      <p className="seo-preview__label">Google’da yaklaşık böyle görünür</p>
      <div className="seo-preview__card">
        <div className="seo-preview__site">
          <span className="seo-preview__favicon" aria-hidden="true">
            {(settings.firstName ?? 'A').charAt(0)}
          </span>
          <span>
            <span className="seo-preview__name">{name || host}</span>
            <span className="seo-preview__url">
              https://{host} › {crumbs}
            </span>
          </span>
        </div>
        <p className="seo-preview__title">{clip(title, 60)}</p>
        <p className="seo-preview__desc">{clip(description, 158)}</p>
      </div>
      <p className="seo-preview__note">
        Önizleme, yazdıkça güncellenir. Google bazen başlığı veya açıklamayı kendisi değiştirebilir; bu normaldir.
      </p>
    </div>
  )
}
