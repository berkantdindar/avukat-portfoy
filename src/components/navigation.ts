export const NAV_LINKS = [
  { href: '/', label: 'Ana sayfa' },
  { href: '/hakkimda', label: 'Hakkımda' },
  { href: '/calisma-alanlari', label: 'Çalışma alanları' },
  { href: '/blog', label: 'Yayınlar' },
  { href: '/basinda', label: 'Basında' },
  { href: '/sss', label: 'SSS' },
  { href: '/iletisim', label: 'İletişim' },
] as const

export const isActivePath = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
