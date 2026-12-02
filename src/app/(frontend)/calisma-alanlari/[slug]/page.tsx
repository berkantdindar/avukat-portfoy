import { CalendarCheck, Mail, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { FaqJsonLd, FaqList } from '@/components/FaqList'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { getFaqs, getPracticeArea, getPracticeAreas, getSiteSettings, telHref } from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const area = await getPracticeArea(slug)
  if (!area) return {}
  return { title: area.title, description: area.summary || undefined }
}

export default async function PracticeAreaPage({ params }: Props) {
  const { slug } = await params
  const area = await getPracticeArea(slug)
  if (!area) notFound()

  const [faqs, areas, settings] = await Promise.all([
    getFaqs({ practiceAreaId: area.id }),
    getPracticeAreas(),
    getSiteSettings(),
  ])

  return (
    <>
      <PageHero
        label="Çalışma alanı"
        title={area.title}
        description={area.summary}
        crumbs={[{ href: '/calisma-alanlari', label: 'Çalışma alanları' }, { label: area.title }]}
      />

      <section className="section">
        <div className="container with-aside">
          <div>
            {area.content ? (
              <RichText data={area.content} />
            ) : (
              <p className="empty">Bu alanın detaylı açıklaması yakında eklenecek.</p>
            )}

            {faqs.length > 0 && (
              <div style={{ marginTop: 72 }}>
                <span className="overline">Sıkça sorulan sorular</span>
                <h2 className="section-title" style={{ marginBottom: 28 }}>
                  {area.title} hakkında sorular
                </h2>
                <FaqList faqs={faqs} />
                <FaqJsonLd faqs={faqs} />
              </div>
            )}
          </div>

          <aside className="aside">
            <div className="aside-card">
              <h3>Görüşme talebi</h3>
              <p>Dosyanızla ilgili ön değerlendirme için iletişime geçebilirsiniz.</p>
              {(settings.phone || settings.email) && (
                <ul>
                  {settings.phone && (
                    <li>
                      <Phone size={16} aria-hidden="true" />
                      <a href={telHref(settings.phone)}>{settings.phone}</a>
                    </li>
                  )}
                  {settings.email && (
                    <li>
                      <Mail size={16} aria-hidden="true" />
                      <a href={`mailto:${settings.email}`}>{settings.email}</a>
                    </li>
                  )}
                </ul>
              )}
              <Link href="/iletisim" className="btn btn--gold">
                <CalendarCheck size={16} aria-hidden="true" /> Randevu talebi
              </Link>
            </div>

            {areas.length > 1 && (
              <nav className="aside-nav" aria-label="Çalışma alanları">
                <h4>Çalışma alanları</h4>
                <ul>
                  {areas.map((a) => (
                    <li key={a.id}>
                      <Link
                        href={`/calisma-alanlari/${a.slug}`}
                        aria-current={a.id === area.id ? 'page' : undefined}
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
