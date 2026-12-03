'use client'

import { usePathname } from 'next/navigation'

import { LOCALES, LOCALE_NAMES, switchLocalePath, type Locale } from '@/i18n/config'

/**
 * TR | EN segmented pill: the current language is highlighted, the other links to the same
 * page in that language. Detail pages keep their slug in the link; the target page looks
 * the slug up in every language and redirects to its own slug.
 * Plain <a> on purpose: a client-side switch re-renders the root layout and drops the
 * html[data-theme] set by the head script, so the page would lose its theme.
 */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname()
  return (
    <nav className="lang-switch" aria-label={label}>
      {LOCALES.map((locale) =>
        locale === current ? (
          <span key={locale} className="lang-switch__item" aria-current="true" title={LOCALE_NAMES[locale]}>
            {locale.toUpperCase()}
          </span>
        ) : (
          <a
            key={locale}
            href={switchLocalePath(pathname, locale)}
            hrefLang={locale}
            lang={locale}
            className="lang-switch__item"
            title={LOCALE_NAMES[locale]}
            aria-label={LOCALE_NAMES[locale]}
          >
            {locale.toUpperCase()}
          </a>
        ),
      )}
    </nav>
  )
}
