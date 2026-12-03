import type { Dictionary } from '@/i18n/dictionaries'

/** Main pages by internal (Turkish-folder) path; labels come from the dictionary. */
const NAV_ITEMS = [
  { path: '/', key: 'home' },
  { path: '/hakkimda', key: 'about' },
  { path: '/calisma-alanlari', key: 'areas' },
  { path: '/blog', key: 'publications' },
  { path: '/basinda', key: 'press' },
  { path: '/sss', key: 'faq' },
  { path: '/iletisim', key: 'contact' },
] as const

export type NavLink = { href: string; label: string }

/** Menu links with public URLs for the current language. */
export const navLinks = (t: Dictionary, localize: (path: string) => string): NavLink[] =>
  NAV_ITEMS.map((item) => ({ href: localize(item.path), label: t.nav[item.key] }))

/** The home link only matches itself; others also match their sub-pages. */
export const isActivePath = (pathname: string, href: string, homeHref: string) =>
  href === homeHref ? pathname === homeHref : pathname === href || pathname.startsWith(`${href}/`)
