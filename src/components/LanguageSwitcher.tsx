'use client'

import { usePathname } from 'next/navigation'

import { LOCALES, LOCALE_NAMES, switchLocalePath, type Locale } from '@/i18n/config'

/**
 * Links to the same page in the other language(s). Detail pages keep their slug in the link;
 * the target page looks the slug up in every language and redirects to its own slug.
 * Plain <a> on purpose: a client-side switch re-renders the root layout and drops the
 * html[data-theme] set by the head script, so the page would lose its theme.
 */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname()
  return (
    <nav className="lang-switch" aria-label={label}>
      {LOCALES.filter((locale) => locale !== current).map((locale) => (
        <a
          key={locale}
          href={switchLocalePath(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          className="lang-switch__link"
          title={LOCALE_NAMES[locale]}
        >
          {locale.toUpperCase()}
        </a>
      ))}
    </nav>
  )
}
