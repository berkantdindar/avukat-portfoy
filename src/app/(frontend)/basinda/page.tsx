import type { Metadata } from 'next'
import Link from 'next/link'

import { AppointmentStrip } from '@/components/AppointmentStrip'
import { ContactBand } from '@/components/ContactBand'
import { PageHero } from '@/components/PageHero'
import { PressList } from '@/components/PressList'
import { getPress, getSiteSettings } from '@/lib/payload'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Basında',
  description: 'Basında yer alan haber ve röportajlar.',
}

type Props = { searchParams: Promise<{ sayfa?: string }> }

export default async function PressPage({ searchParams }: Props) {
  const { sayfa } = await searchParams
  const page = Math.max(1, Number(sayfa) || 1)
  const [press, settings] = await Promise.all([getPress({ page, limit: 12 }), getSiteSettings()])

  return (
    <>
      <PageHero
        label="Basında"
        title="Basında yer alan haberler"
        description="Hakkımda çıkan haber, röportaj ve görüş yazıları."
        crumbs={[{ label: 'Basında' }]}
      />

      <section className="section">
        <div className="container container--narrow">
          {press.docs.length > 0 ? (
            <PressList items={press.docs} />
          ) : (
            <p className="empty">Basında yer alan haberler yakında eklenecek.</p>
          )}

          {press.totalPages > 1 && (
            <nav className="pagination" aria-label="Sayfalar">
              {Array.from({ length: press.totalPages }, (_, i) => i + 1).map((p) =>
                p === press.page ? (
                  <span key={p} aria-current="page">
                    {p}
                  </span>
                ) : (
                  <Link key={p} href={p === 1 ? '/basinda' : `/basinda?sayfa=${p}`}>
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
