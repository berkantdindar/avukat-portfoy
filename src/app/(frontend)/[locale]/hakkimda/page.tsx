import type { Metadata } from 'next'

import { ContactBand } from '@/components/ContactBand'
import { PageHero } from '@/components/PageHero'
import { FramedPortrait } from '@/components/Portrait'
import { RichText } from '@/components/RichText'
import { alternates, getT, resolveLocale } from '@/i18n/server'
import { getSiteSettings, lawyerTitle } from '@/lib/payload'
import { clipDescription } from '@/lib/seo'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const settings = await getSiteSettings()
  return {
    title: getT().about.metaTitle,
    description: clipDescription(settings.aboutShort),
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
    settings.tbbRegistrationNo && `${t.common.tbbRegistrationNo} ${settings.tbbRegistrationNo}`,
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
        <div className="container about-page">
          <div className="about-page__portrait">
            <FramedPortrait settings={settings} priority />
          </div>

          <div className="about-page__bio">
            <span className="overline">{t.about.biography}</span>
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
            <div className="about-page__career">
              <h2>{t.about.career}</h2>
              <ol className="career-list">
                {career.map((row) => (
                  <li key={row.id}>
                    <span className="career-list__year">{row.year}</span>
                    <span>{row.description}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <ContactBand settings={settings} />
    </>
  )
}
