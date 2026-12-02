import type { Metadata } from 'next'

import { ContactBand } from '@/components/ContactBand'
import { PageHero } from '@/components/PageHero'
import { FramedPortrait } from '@/components/Portrait'
import { RichText } from '@/components/RichText'
import { getSiteSettings, lawyerTitle } from '@/lib/payload'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return { title: 'Hakkımda', description: settings.aboutShort || undefined }
}

export default async function AboutPage() {
  const settings = await getSiteSettings()
  const career = settings.career ?? []
  const credentials = [settings.bar, settings.registrationNo && `Sicil No ${settings.registrationNo}`]
    .filter(Boolean)
    .join(' · ')

  return (
    <>
      <PageHero
        label="Hakkımda"
        title={lawyerTitle(settings)}
        description={credentials || undefined}
        crumbs={[{ label: 'Hakkımda' }]}
      />

      <section className="section">
        <div className="container about" style={{ alignItems: 'start' }}>
          <div>
            <span className="overline">Özgeçmiş</span>
            <div style={{ marginTop: 20 }}>
              {settings.about ? (
                <RichText data={settings.about} />
              ) : (
                settings.aboutShort && (
                  <div className="prose">
                    <p>{settings.aboutShort}</p>
                  </div>
                )
              )}
            </div>

            {career.length > 0 && (
              <div style={{ marginTop: 56 }}>
                <h2 style={{ fontSize: 26 }}>Eğitim ve kariyer</h2>
                <ul className="career-table">
                  {career.map((row) => (
                    <li key={row.id}>
                      <span className="career__year">{row.year}</span>
                      <span>{row.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="about__media">
            <FramedPortrait settings={settings} priority />
          </div>
        </div>
      </section>

      <ContactBand settings={settings} />
    </>
  )
}
