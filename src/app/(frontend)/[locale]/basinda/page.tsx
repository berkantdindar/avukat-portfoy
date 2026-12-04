import type { Metadata } from 'next'
import Link from 'next/link'

import { AppointmentStrip } from '@/components/AppointmentStrip'
import { ContactBand } from '@/components/ContactBand'
import { PageHero } from '@/components/PageHero'
import { PressList } from '@/components/PressList'
import { alternates, getT, href, resolveLocale } from '@/i18n/server'
import { getPress, getSiteSettings } from '@/lib/payload'
import { metaDescription } from '@/lib/meta'

export const revalidate = 3600

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<Record<string, string | undefined>>
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT()
  return { title: t.press.metaTitle, description: await metaDescription(t.press.metaDescription), alternates: alternates('/basinda') }
}

export default async function PressPage({ params, searchParams }: Props) {
  await resolveLocale(params)
  const t = getT()
  const query = await searchParams
  const page = Math.max(1, Number(query[t.press.pageParam]) || 1)
  const [press, settings] = await Promise.all([getPress({ page, limit: 12 }), getSiteSettings()])
  const pageHref = (p: number) => href(p === 1 ? '/basinda' : `/basinda?${t.press.pageParam}=${p}`)

  return (
    <>
      <PageHero
        label={t.press.label}
        title={t.press.title}
        description={t.press.description}
        crumbs={[{ label: t.press.label }]}
      />

      <section className="section">
        <div className="container container--narrow">
          {press.docs.length > 0 ? (
            <PressList items={press.docs} />
          ) : (
            <p className="empty">{t.press.empty}</p>
          )}

          {press.totalPages > 1 && (
            <nav className="pagination" aria-label={t.common.pagination}>
              {Array.from({ length: press.totalPages }, (_, i) => i + 1).map((p) =>
                p === press.page ? (
                  <span key={p} aria-current="page">
                    {p}
                  </span>
                ) : (
                  <Link key={p} href={pageHref(p)}>
                    {p}
                  </Link>
                ),
              )}
            </nav>
          )}

          <div className="appt-wrap">
            <AppointmentStrip settings={settings} />
          </div>
        </div>
      </section>

      <ContactBand settings={settings} />
    </>
  )
}
