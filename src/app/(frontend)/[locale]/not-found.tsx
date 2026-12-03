'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { localizePath, parsePublicPath } from '@/i18n/config'
import { DICTIONARIES } from '@/i18n/dictionaries'

/** not-found pages get no params, so the language is read from the URL. */
export default function NotFound() {
  const { locale } = parsePublicPath(usePathname() ?? '/')
  const t = DICTIONARIES[locale].notFound
  return (
    <section className="not-found">
      <div>
        <div className="not-found__code">404</div>
        <h1>{t.title}</h1>
        <p>{t.text}</p>
        <Link href={localizePath('/', locale)} className="btn btn--gold">
          {t.back}
        </Link>
      </div>
    </section>
  )
}
