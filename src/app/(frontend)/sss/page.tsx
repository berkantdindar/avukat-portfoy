import type { Metadata } from 'next'

import { ContactBand } from '@/components/ContactBand'
import { FaqJsonLd, FaqList } from '@/components/FaqList'
import { PageHero } from '@/components/PageHero'
import type { Faq, PracticeArea } from '@/payload-types'
import { getFaqs, getSiteSettings } from '@/lib/payload'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Sıkça sorulan sorular',
  description: 'Hukuki süreçler hakkında sıkça sorulan sorular ve cevapları.',
}

/** Groups questions by practice area; questions without one go under "Genel". */
const groupByArea = (faqs: Faq[]) => {
  const groups = new Map<string, { title: string; order: number; faqs: Faq[] }>()
  for (const faq of faqs) {
    const area = typeof faq.practiceArea === 'object' ? (faq.practiceArea as PracticeArea | null) : null
    const key = area ? String(area.id) : 'general'
    if (!groups.has(key)) {
      groups.set(key, { title: area?.title ?? 'Genel', order: area ? (area.order ?? 0) : -1, faqs: [] })
    }
    groups.get(key)!.faqs.push(faq)
  }
  return [...groups.values()].sort((a, b) => a.order - b.order)
}

export default async function FaqPage() {
  const [faqs, settings] = await Promise.all([getFaqs(), getSiteSettings()])
  const groups = groupByArea(faqs)

  return (
    <>
      <PageHero
        label="SSS"
        title="Sıkça sorulan sorular"
        description="Hukuki süreçlerle ilgili en çok merak edilen konular."
        crumbs={[{ label: 'SSS' }]}
      />
      <section className="section">
        <div className="container container--narrow">
          {groups.length === 0 && <p className="empty">Sorular yakında eklenecek.</p>}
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
