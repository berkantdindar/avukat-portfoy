import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone, Signpost } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Ornament } from '@/components/Ornaments'
import { PageHero } from '@/components/PageHero'
import { alternates, getT, resolveLocale } from '@/i18n/server'
import {
  getSiteSettings,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  mapsPlaceUrl,
  telHref,
} from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT()
  return { title: t.contact.metaTitle, description: t.contact.metaDescription, alternates: alternates('/iletisim') }
}

export default async function ContactPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const s = await getSiteSettings()
  const directionsUrl = mapsDirectionsUrl(s)
  const placeUrl = mapsPlaceUrl(s)
  const embedUrl = mapsEmbedUrl(s)

  const cards = [
    s.phone && { Icon: Phone, title: t.common.phone, body: <a href={telHref(s.phone)}>{s.phone}</a> },
    s.email && { Icon: Mail, title: t.common.email, body: <a href={`mailto:${s.email}`}>{s.email}</a> },
    s.address && {
      Icon: MapPin,
      title: t.contact.address,
      body: (
        <>
          {placeUrl ? (
            <a href={placeUrl} target="_blank" rel="noopener noreferrer" title={t.common.openInMaps}>
              {s.address}
            </a>
          ) : (
            <p>{s.address}</p>
          )}
          {directionsUrl && (
            <a className="contact-card__link" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              {t.common.getDirections} →
            </a>
          )}
        </>
      ),
    },
    s.workingHours && { Icon: Clock, title: t.contact.hours, body: <p>{s.workingHours}</p> },
  ].filter(Boolean) as { Icon: typeof Phone; title: string; body: ReactNode }[]

  return (
    <>
      <PageHero
        label={t.contact.label}
        title={t.contact.title}
        description={t.contact.description}
        crumbs={[{ label: t.contact.label }]}
      />

      <section className="section">
        <div className="container">
          {cards.length > 0 ? (
            <div className="contact-cards">
              {cards.map(({ Icon, title, body }) => (
                <div key={title} className="contact-card">
                  <div className="contact-card__icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  {body}
                </div>
              ))}
            </div>
          ) : (
            <p className="empty">{t.contact.empty}</p>
          )}

        </div>
      </section>

      {s.address && (
        <section id="ulasim" className="section section--paper">
          <div className="container location">
            <div className="location__info">
              <span className="overline">{t.contact.locationOverline}</span>
              <h2 className="section-title">{t.contact.locationTitle}</h2>
              <Ornament />
              <address className="location__address">
                {placeUrl ? (
                  <a href={placeUrl} target="_blank" rel="noopener noreferrer" title={t.common.openInMaps}>
                    {s.address}
                  </a>
                ) : (
                  s.address
                )}
              </address>
              {s.addressNote && (
                <p className="location__note">
                  <Signpost size={18} aria-hidden="true" />
                  {s.addressNote}
                </p>
              )}
              {s.workingHours && (
                <p className="location__note">
                  <Clock size={18} aria-hidden="true" />
                  {s.workingHours}
                </p>
              )}
              <div className="location__actions">
                {directionsUrl && (
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                    <Navigation size={16} aria-hidden="true" /> {t.common.getDirections}
                  </a>
                )}
                {placeUrl && (
                  <a href={placeUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                    <ExternalLink size={15} aria-hidden="true" /> {t.common.openInMaps}
                  </a>
                )}
              </div>
            </div>
            {embedUrl && (
              <div className="location__map">
                <iframe
                  src={embedUrl}
                  title={t.contact.mapTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </section>
      )}

      <section id="randevu" className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="overline">{t.contact.stepsOverline}</span>
            <h2 className="section-title">{t.contact.stepsTitle}</h2>
            <Ornament center />
          </div>
          <ol className="steps">
            {t.contact.steps.map((step, i) => (
              <li key={step.title}>
                <span className="steps__num">
                  <span>{['I', 'II', 'III'][i]}</span>
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="steps__actions">
            {s.phone && (
              <a href={telHref(s.phone)} className="btn btn--gold">
                <Phone size={16} aria-hidden="true" /> {s.phone}
              </a>
            )}
            {s.email && (
              <a href={`mailto:${s.email}?subject=${encodeURIComponent(t.contact.emailSubject)}`} className="btn btn--navy">
                <Mail size={16} aria-hidden="true" /> {t.contact.emailAppointment}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
