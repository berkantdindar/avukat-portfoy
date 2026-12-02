import type { Metadata } from 'next'

import { AppointmentStrip } from '@/components/AppointmentStrip'
import { PracticeAreaGrid } from '@/components/Cards'
import { ContactBand } from '@/components/ContactBand'
import { PageHero } from '@/components/PageHero'
import { getPracticeAreas, getSiteSettings } from '@/lib/payload'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Çalışma alanları',
  description: 'Danışmanlık ve dava takibi hizmeti verilen hukuk alanları.',
}

export default async function PracticeAreasPage() {
  const [areas, settings] = await Promise.all([getPracticeAreas(), getSiteSettings()])

  return (
    <>
      <PageHero
        label="Hizmetler"
        title="Çalışma alanları"
        description="Danışmanlık ve dava takibi hizmeti verdiğim başlıca hukuk alanları."
        crumbs={[{ label: 'Çalışma alanları' }]}
      />
      <section className="section section--paper">
        <div className="container">
          {areas.length > 0 ? (
            <PracticeAreaGrid areas={areas} />
          ) : (
            <p className="empty">Çalışma alanları yakında eklenecek.</p>
          )}
        </div>
      </section>
      <section className="section section--paper section--flush-top">
        <div className="container">
          <AppointmentStrip settings={settings} />
        </div>
      </section>
      <ContactBand settings={settings} />
    </>
  )
}
