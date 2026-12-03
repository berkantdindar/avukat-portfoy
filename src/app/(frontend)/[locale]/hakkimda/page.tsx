import type { Metadata } from 'next'

import { ContactBand } from '@/components/ContactBand'
import { PageHero } from '@/components/PageHero'
import { FramedPortrait } from '@/components/Portrait'
import { RichText } from '@/components/RichText'
import { alternates, getT, resolveLocale } from '@/i18n/server'
import { getSiteSettings, lawyerTitle } from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const settings = await getSiteSettings()
  return {
    title: getT().about.metaTitle,
    description: settings.aboutShort || undefined,
    alternates: alternates('/hakkimda'),
  }
}

export default async function AboutPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const settings = await getSiteSettings()
  const career = settings.career ?? []
  const credentials = [
    settings.bar,
    settings.registrationNo && `${t.common.registrationNo} ${settings.registrationNo}`,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <>
      <PageHero
        label={t.about.label}
        title={lawyerTitle(settings)}
        description={credentials || undefined}
        crumbs={[{ label: t.about.label }]}
      />

      <section className="section">
        <div className="container about" style={{ alignItems: 'start' }}>
          <div>
            <span className="overline">{t.about.biography}</span>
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
                <h2 style={{ fontSize: 26 }}>{t.about.career}</h2>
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
