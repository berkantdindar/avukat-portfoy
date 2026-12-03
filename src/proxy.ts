import { NextResponse, type NextRequest } from 'next/server'

import { localizePath, parsePublicPath } from './i18n/config'

/**
 * 1) Panel ile siteyi adrese (host) göre ayırır.
 *
 *  ADMIN_HOST (ör. panel.avukatadi.com)  → sadece /admin ve /api çalışır, kök adres /admin'e yönlenir
 *  Diğer tüm host'lar (ana site)          → /admin ve /api 404 döner (görsel dosyaları hariç)
 *
 * ADMIN_HOST tanımlı değilse: geliştirmede kısıtlama yapılmaz, canlıda panel her yerde kapalı kalır.
 *
 * 2) Site sayfalarında dili çözer: /hakkimda → /tr/hakkimda, /en/about → /en/hakkimda (iç rewrite).
 *    /tr/... ve /en/hakkimda gibi standart olmayan adresler doğru adrese yönlendirilir.
 */

const ADMIN_HOST = process.env.ADMIN_HOST?.toLowerCase()

const notFound = () => new NextResponse('Sayfa bulunamadı', { status: 404 })

/** Rewrites a public site URL onto app/[locale]/…, or redirects it to its canonical form. */
function routeSitePath(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  // static files from /public (images, icons…) are served as they are
  if (/\.[a-z0-9]+$/i.test(pathname)) return NextResponse.next()

  const { locale, internal, canonical } = parsePublicPath(pathname)
  if (!canonical) {
    return NextResponse.redirect(new URL(`${localizePath(internal, locale)}${search}`, req.url), 308)
  }
  const target = req.nextUrl.clone()
  target.pathname = `/${locale}${internal === '/' ? '' : internal}`
  return NextResponse.rewrite(target)
}

export function proxy(req: NextRequest) {
  const host = (req.headers.get('host') ?? '').split(':')[0].toLowerCase()
  const { pathname } = req.nextUrl

  const isPanelPath =
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/api' ||
    pathname.startsWith('/api/')
  // Sitede gösterilen görseller (yerel diskte saklandığında) bu yoldan sunulur
  const isPublicMedia = pathname.startsWith('/api/media/file/')

  if (!ADMIN_HOST) {
    if (isPanelPath) {
      if (process.env.NODE_ENV === 'production' && !isPublicMedia) return notFound()
      return NextResponse.next()
    }
    return routeSitePath(req)
  }

  if (host === ADMIN_HOST) {
    if (pathname === '/') return NextResponse.redirect(new URL('/admin', req.url))
    if (!isPanelPath) return notFound()
    return NextResponse.next()
  }

  if (isPanelPath) return isPublicMedia ? NextResponse.next() : notFound()
  return routeSitePath(req)
}

export const config = {
  matcher: ['/((?!_next/|favicon.ico|robots.txt|sitemap.xml).*)'],
}
