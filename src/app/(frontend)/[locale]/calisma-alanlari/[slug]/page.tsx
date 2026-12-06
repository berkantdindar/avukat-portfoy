import { ArrowRight, CalendarCheck, Mail, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect, redirect } from 'next/navigation'

import { FaqJsonLd, FaqList } from '@/components/FaqList'
import { PageHero } from '@/components/PageHero'
import { practiceAreaIcon } from '@/components/practiceAreaIcons'
import { RichText } from '@/components/RichText'
import { alternates, getT, href, resolveLocale } from '@/i18n/server'
import {
  findSlugInCurrentLocale,
  getFaqs,
  getPracticeArea,
  getPracticeAreas,
  getSiteSettings,
  getSlugsByLocale,
  telHref,
} from '@/lib/payload'
import { clipDescription } from '@/lib/seo'

export const revalidate = 3600

/** No page is built in advance: each one is rendered on its first visit, then served from cache. */
export const generateStaticParams = () => []

type Props = { params: Promise<{ locale: string; slug: string }> }

const pathFor = (slug: string) => `/calisma-alanlari/${slug}`
/** Questions shown on an area page (an area has five to eight); all are also on the FAQ page. */
const AREA_FAQ_LIMIT = 10

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const { slug } = await params
  const area = await getPracticeArea(decodeURIComponent(slug))
  if (!area) return {}
  const [slugs, settings] = await Promise.all([getSlugsByLocale('practice-areas', area.id), getSiteSettings()])
  return {
    // "Tüketici Hukuku – Bursa": people search for the area together with the city
    title: settings.city ? `${area.title} – ${settings.city}` : area.title,
    description: clipDescription(area.summary),
    alternates: alternates(Object.fromEntries(Object.entries(slugs).map(([l, s]) => [l, pathFor(s)]))),
  }
}

export default async function PracticeAreaPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const slug = decodeURIComponent((await params).slug)
  const area = await getPracticeArea(slug)
  if (!area) {
    // slug from the other language (e.g. via the language switcher): go to this language's slug
    const translated = await findSlugInCurrentLocale('practice-areas', slug)
    if (translated) permanentRedirect(href(pathFor(translated)))
    // the area exists but is not translated yet: show this language's list of areas
    if (translated === null) redirect(href('/calisma-alanlari'))
    notFound()
  }

  const [faqs, areas, settings] = await Promise.all([
    getFaqs({ practiceAreaId: area.id, limit: AREA_FAQ_LIMIT }),
    getPracticeAreas(),
    getSiteSettings(),
  ])

  return (
    <>
      <PageHero
        label={t.areas.detailLabel}
        title={area.title}
        description={area.summary}
        crumbs={[{ href: href('/calisma-alanlari'), label: t.areas.title }, { label: area.title }]}
      />

      <section className="section">
        <div className="container with-aside">
          <div>
            <div className="area-content">
              {area.content ? <RichText data={area.content} /> : <p className="empty">{t.areas.contentSoon}</p>}
            </div>

            {faqs.length > 0 && (
              <div style={{ marginTop: 72 }}>
                <span className="overline">{t.areas.faqOverline}</span>
                <h2 className="section-title" style={{ marginBottom: 28 }}>
                  {t.areas.faqTitle(area.title)}
                </h2>
                <FaqList faqs={faqs} />
                <FaqJsonLd faqs={faqs} />
                <Link href={`${href('/sss')}#${area.slug}`} className="text-link area-faq__more">
                  {t.areas.faqMore} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            )}

            {areas.length > 1 && (
              <nav className="area-links" aria-label={t.areas.otherAreas}>
                <span className="overline">{t.areas.otherAreas}</span>
                <ul>
                  {areas
                    .filter((a) => a.id !== area.id)
                    .map((a) => {
                      const Icon = practiceAreaIcon(a.icon)
                      return (
                        <li key={a.id}>
                          <Link href={href(pathFor(a.slug!))}>
                            <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                            <span>{a.title}</span>
                            <ArrowRight className="area-links__arrow" size={14} aria-hidden="true" />
                          </Link>
                        </li>
                      )
                    })}
                </ul>
              </nav>
            )}
          </div>

          <aside className="aside">
            <div className="aside-card">
              <h3>{t.areas.asideTitle}</h3>
              <p>{t.areas.asideText}</p>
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
              <Link href={href('/iletisim')} className="btn btn--gold">
                <CalendarCheck size={16} aria-hidden="true" /> {t.common.appointment}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
