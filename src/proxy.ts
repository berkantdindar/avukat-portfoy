import { NextResponse, type NextRequest } from 'next/server'

/**
 * Panel ile siteyi adrese (host) göre ayırır.
 *
 *  ADMIN_HOST (ör. panel.avukatadi.com)  → sadece /admin ve /api çalışır, kök adres /admin'e yönlenir
 *  Diğer tüm host'lar (ana site)          → /admin ve /api 404 döner (görsel dosyaları hariç)
 *
 * ADMIN_HOST tanımlı değilse: geliştirmede kısıtlama yapılmaz, canlıda panel her yerde kapalı kalır.
 */

const ADMIN_HOST = process.env.ADMIN_HOST?.toLowerCase()

const notFound = () => new NextResponse('Sayfa bulunamadı', { status: 404 })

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
    if (process.env.NODE_ENV === 'production' && isPanelPath && !isPublicMedia) return notFound()
    return NextResponse.next()
  }

  if (host === ADMIN_HOST) {
    if (pathname === '/') return NextResponse.redirect(new URL('/admin', req.url))
    if (!isPanelPath) return notFound()
    return NextResponse.next()
  }

  if (isPanelPath && !isPublicMedia) return notFound()
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/|favicon.ico|robots.txt|sitemap.xml).*)'],
}
