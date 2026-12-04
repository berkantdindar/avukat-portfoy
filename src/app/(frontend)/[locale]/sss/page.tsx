import { ArrowRight, CalendarCheck, Phone, SearchX } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactBand } from '@/components/ContactBand'
import { FaqIndex } from '@/components/FaqIndex'
import { FaqJsonLd, FaqList } from '@/components/FaqList'
import { PageHero } from '@/components/PageHero'
import { faqGroupIcon } from '@/components/practiceAreaIcons'
import { alternates, getT, href, resolveLocale } from '@/i18n/server'
import type { Faq, PracticeArea } from '@/payload-types'
import { getFaqs, getSiteSettings, telHref } from '@/lib/payload'
import { toSlug } from '@/utilities/slugify'
import { metaDescription } from '@/lib/meta'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT()
  return { title: t.faq.metaTitle, description: await metaDescription(t.faq.metaDescription), alternates: alternates('/sss') }
}

type Group = {
  id: string
  title: string
  icon: string
  lead?: string
  order: number
  areaSlug?: string
  faqs: Faq[]
}

/** Groups questions by practice area; questions without one go under "General". `id` is the anchor. */
const groupByArea = (faqs: Faq[], general: { title: string; lead: string }) => {
  const groups = new Map<string, Group>()
  for (const faq of faqs) {
    const area = typeof faq.practiceArea === 'object' ? (faq.practiceArea as PracticeArea | null) : null
    const key = area ? String(area.id) : 'general'
    if (!groups.has(key)) {
      groups.set(key, {
        id: area?.slug ?? toSlug(general.title),
        title: area?.title ?? general.title,
        icon: area ? (area.icon ?? 'scale') : 'general',
        lead: area ? (area.summary ?? undefined) : general.lead,
        order: area ? (area.order ?? 0) : -1,
        areaSlug: area?.slug ?? undefined,
        faqs: [],
      })
    }
    groups.get(key)!.faqs.push(faq)
  }
  return [...groups.values()].sort((a, b) => a.order - b.order)
}

export default async function FaqPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const [faqs, settings] = await Promise.all([getFaqs(), getSiteSettings()])
  const groups = groupByArea(faqs, { title: t.faq.general, lead: t.faq.generalLead })

  return (
    <>
      <PageHero
        label={t.faq.label}
        title={t.faq.title}
        description={t.faq.description}
        crumbs={[{ label: t.faq.label }]}
      />
      <section className="section faq-section">
        <div className="container">
          {groups.length === 0 ? (
            <p className="empty">{t.faq.empty}</p>
          ) : (
            <>
              <FaqIndex
                groups={groups.map(({ id, title, icon, faqs }) => ({ id, title, icon, count: faqs.length }))}
                total={faqs.length}
                labels={{
                  title: t.faq.indexTitle,
                  lead: t.faq.indexLead,
                  topics: t.faq.topics,
                  search: t.faq.search,
                  searchPlaceholder: t.faq.searchPlaceholder,
                  clearSearch: t.faq.clearSearch,
                  resultsTemplate: t.faq.resultsTemplate,
                  showResults: t.faq.showResults,
                  currentTopic: t.faq.currentTopic,
                  allTopics: t.faq.allTopics,
                }}
              />
              <div className="faq-chapters">
                {groups.map((group) => {
                  const Icon = faqGroupIcon(group.icon)
                  return (
                    <section key={group.id} id={group.id} className="faq-chapter" data-faq-group>
                      <header className="faq-chapter__head">
                        <span className="faq-medallion" aria-hidden="true">
                          <Icon size={26} strokeWidth={1.3} />
                        </span>
                        <div className="faq-chapter__text">
                          <h2>{group.title}</h2>
                          {group.lead && <p>{group.lead}</p>}
                          {group.areaSlug && (
                            <Link href={href(`/calisma-alanlari/${group.areaSlug}`)} className="text-link">
                              {t.faq.toArea} <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </header>
                      <FaqList faqs={group.faqs} searchable />
                    </section>
                  )
                })}
                <div className="faq-empty" data-faq-empty hidden>
                  <span className="faq-medallion" aria-hidden="true">
                    <SearchX size={24} strokeWidth={1.3} />
                  </span>
                  <h2>{t.faq.noResultsTitle}</h2>
                  <p>{t.faq.noResults}</p>
                  <div className="faq-empty__actions">
                    <Link href={href('/iletisim')} className="btn btn--gold">
                      <CalendarCheck size={16} aria-hidden="true" /> {t.common.appointment}
                    </Link>
                    {settings.phone && (
                      <a href={telHref(settings.phone)} className="btn btn--outline">
                        <Phone size={16} aria-hidden="true" /> {t.common.callNow}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          {faqs.length > 0 && <FaqJsonLd faqs={faqs} />}
        </div>
      </section>
      <ContactBand settings={settings} />
    </>
  )
}
