/*
 * Default image shown when a page link is shared (WhatsApp, LinkedIn, X…): the lawyer's
 * name, bar and city on the navy card. Posts have their own (blog/[slug]/opengraph-image.tsx).
 */
import { SHARE_SIZE, shareCard, shareContext } from '@/lib/shareCard'

export const size = SHARE_SIZE
export const contentType = 'image/png'
export const alt = 'Avukat'
export const revalidate = 3600

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, settings, t, name, host } = await shareContext((await params).locale)
  return shareCard({
    overline: [t.common.lawyer, settings?.bar].filter(Boolean).join('  ·  ').toLocaleUpperCase(locale),
    title: name,
    footer: [settings?.city, host].filter(Boolean).join('  ·  '),
  })
}
