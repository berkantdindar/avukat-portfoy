import type { Metadata } from 'next'

import { ContactBand } from '@/components/ContactBand'
import { FaqJsonLd, FaqList } from '@/components/FaqList'
import { PageHero } from '@/components/PageHero'
import { alternates, getT, resolveLocale } from '@/i18n/server'
import type { Faq, PracticeArea } from '@/payload-types'
import { getFaqs, getSiteSettings } from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT()
  return { title: t.faq.metaTitle, description: t.faq.metaDescription, alternates: alternates('/sss') }
}

/** Groups questions by practice area; questions without one go under "General". */
const groupByArea = (faqs: Faq[], generalTitle: string) => {
  const groups = new Map<string, { title: string; order: number; faqs: Faq[] }>()
  for (const faq of faqs) {
    const area = typeof faq.practiceArea === 'object' ? (faq.practiceArea as PracticeArea | null) : null
    const key = area ? String(area.id) : 'general'
    if (!groups.has(key)) {
      groups.set(key, { title: area?.title ?? generalTitle, order: area ? (area.order ?? 0) : -1, faqs: [] })
    }
    groups.get(key)!.faqs.push(faq)
  }
  return [...groups.values()].sort((a, b) => a.order - b.order)
}

export default async function FaqPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const [faqs, settings] = await Promise.all([getFaqs(), getSiteSettings()])
  const groups = groupByArea(faqs, t.faq.general)

  return (
    <>
      <PageHero
        label={t.faq.label}
        title={t.faq.title}
        description={t.faq.description}
        crumbs={[{ label: t.faq.label }]}
      />
      <section className="section">
        <div className="container container--narrow">
          {groups.length === 0 && <p className="empty">{t.faq.empty}</p>}
          {groups.length === 1 && <FaqList faqs={groups[0].faqs} />}
          {groups.length > 1 &&
            groups.map((group) => (
              <div key={group.title} className="faq-group">
                <h2>{group.title}</h2>
                <FaqList faqs={group.faqs} />
              </div>
            ))}
          {faqs.length > 0 && <FaqJsonLd faqs={faqs} />}
        </div>
      </section>
      <ContactBand settings={settings} />
    </>
  )
}
