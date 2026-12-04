import type { Metadata } from 'next'

import { AppointmentStrip } from '@/components/AppointmentStrip'
import { PracticeAreaGrid } from '@/components/Cards'
import { ContactBand } from '@/components/ContactBand'
import { PageHero } from '@/components/PageHero'
import { alternates, getT, resolveLocale } from '@/i18n/server'
import { getPracticeAreas, getSiteSettings } from '@/lib/payload'
import { metaDescription } from '@/lib/meta'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT()
  return {
    title: t.areas.metaTitle,
    description: await metaDescription(t.areas.metaDescription, {
      areas: (await getPracticeAreas()).map((a) => a.title).join(', '),
    }),
    alternates: alternates('/calisma-alanlari'),
  }
}

export default async function PracticeAreasPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const [areas, settings] = await Promise.all([getPracticeAreas(), getSiteSettings()])

  return (
    <>
      <PageHero
        label={t.areas.label}
        title={t.areas.title}
        description={t.areas.description}
        crumbs={[{ label: t.areas.title }]}
      />
      <section className="section section--paper">
        <div className="container">
          {areas.length > 0 ? (
            <PracticeAreaGrid areas={areas} full>
              <AppointmentStrip
                settings={settings}
                title={t.areas.ctaTitle}
                text={t.areas.ctaText}
                // in the three-column layout the tile fills whatever the last row leaves free
                className={`areas__cta areas__cta--after-${areas.length % 3}`}
              />
            </PracticeAreaGrid>
          ) : (
            <p className="empty">{t.areas.empty}</p>
          )}
        </div>
      </section>
      <ContactBand settings={settings} />
    </>
  )
}
