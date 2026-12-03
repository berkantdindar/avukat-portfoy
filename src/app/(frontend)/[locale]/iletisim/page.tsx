import { ArrowUpRight, Clock, ExternalLink, Mail, MapPin, Navigation, Phone, Send, Signpost } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { ContactForm } from '@/components/ContactForm'
import { LadyJustice, Ornament } from '@/components/Ornaments'
import { PageHero } from '@/components/PageHero'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { alternates, getT, href, resolveLocale } from '@/i18n/server'
import {
  getPracticeAreas,
  getSiteSettings,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  mapsPlaceUrl,
  officeArea,
  telHref,
  whatsappHref,
} from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT()
  return { title: t.contact.metaTitle, description: t.contact.metaDescription, alternates: alternates('/iletisim') }
}

type Channel = { key: string; href: string; external?: boolean; icon: ReactNode; label: string; value: string }

export default async function ContactPage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const [s, practiceAreas] = await Promise.all([getSiteSettings(), getPracticeAreas()])
  const directionsUrl = mapsDirectionsUrl(s)
  const placeUrl = mapsPlaceUrl(s)
  const embedUrl = mapsEmbedUrl(s)
  const waHref = whatsappHref(s.whatsapp, s.whatsappMessage)
  const waDigits = waHref ? (s.whatsapp ?? '').replace(/\D/g, '') : null
  const officeCity = officeArea(s.address)

  const channels = [
    s.phone && {
      key: 'phone',
      href: telHref(s.phone),
      icon: <Phone size={20} strokeWidth={1.6} aria-hidden="true" />,
      label: t.common.phone,
      value: s.phone,
    },
    waHref && {
      key: 'whatsapp',
      href: waHref,
      external: true,
      icon: <WhatsAppIcon size={21} />,
      label: 'WhatsApp',
      value: s.whatsapp!,
    },
    s.email && {
      key: 'email',
      href: `mailto:${s.email}`,
      icon: <Mail size={20} strokeWidth={1.6} aria-hidden="true" />,
      label: t.common.email,
      value: s.email,
    },
  ].filter(Boolean) as Channel[]

  const hasForm = Boolean(waDigits || s.email)

  return (
    <>
      <PageHero
        label={t.contact.label}
        title={t.contact.title}
        description={t.contact.description}
        crumbs={[{ label: t.contact.label }]}
      />

      {/* ------------------------------------------ channels | message form */}
      <section id="mesaj" className="section">
        <div className={`container contact-hub${hasForm ? '' : ' contact-hub--single'}`}>
          <aside className="contact-panel">
            <LadyJustice className="contact-panel__watermark" />
            <span className="overline">{t.contact.directOverline}</span>
            <h2 className="contact-panel__title">{t.contact.directTitle}</h2>
            <Ornament />

            {channels.length > 0 ? (
              <ul className="channels">
                {channels.map(({ key, href, external, icon, label, value }) => (
                  <li key={key}>
                    <a
                      className="channel"
                      href={href}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      <span className="channel__icon">{icon}</span>
                      <span className="channel__body">
                        <small>{label}</small>
                        <strong>{value}</strong>
                      </span>
                      <ArrowUpRight size={18} className="channel__arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">{t.contact.empty}</p>
            )}

            {(officeCity || s.workingHours) && (
              <dl className="contact-panel__meta">
                {officeCity && (
                  <div>
                    <dt>
                      <MapPin size={15} aria-hidden="true" /> {t.common.office}
                    </dt>
                    <dd>
                      {officeCity}
                      {embedUrl && (
                        <>
                          {' · '}
                          <a href="#konum">{t.contact.showOnMap}</a>
                        </>
                      )}
                    </dd>
                  </div>
                )}
                {s.workingHours && (
                  <div>
                    <dt>
                      <Clock size={15} aria-hidden="true" /> {t.contact.hours}
                    </dt>
                    <dd>{s.workingHours}</dd>
                  </div>
                )}
              </dl>
            )}
          </aside>

          {hasForm && (
            <ContactForm
              whatsapp={waDigits}
              email={s.email ?? null}
              topics={practiceAreas.map((area) => area.title)}
              labels={t.contact.form}
              emailSubject={t.contact.emailSubject}
              privacyHref={href('/kvkk')}
            />
          )}
        </div>
      </section>

      {/* ------------------------------------------------- appointment steps */}
      <section id="randevu" className="section section--paper">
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
          {hasForm && (
            <div className="steps__actions">
              <a href="#mesaj" className="btn btn--gold">
                <Send size={16} aria-hidden="true" /> {t.contact.stepsCta}
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ---------------------------------------- full-width map + address card */}
      {s.address && (
        <section id="konum" className={`map-band${embedUrl ? '' : ' map-band--no-map'}`}>
          {embedUrl && (
            <iframe
              className="map-band__map"
              src={embedUrl}
              title={t.contact.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          )}
          <div className="container map-band__inner">
            <div className="map-card">
              <span className="overline">{t.contact.locationOverline}</span>
              <h2 className="map-card__title">{t.contact.locationTitle}</h2>
              <address className="map-card__address">
                {placeUrl ? (
                  <a href={placeUrl} target="_blank" rel="noopener noreferrer" title={t.common.openInMaps}>
                    {s.address}
                  </a>
                ) : (
                  s.address
                )}
              </address>
              {s.addressNote && (
                <p className="map-card__note">
                  <Signpost size={16} aria-hidden="true" />
                  {s.addressNote}
                </p>
              )}
              <div className="map-card__actions">
                {directionsUrl && (
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--sm">
                    <Navigation size={15} aria-hidden="true" /> {t.common.getDirections}
                  </a>
                )}
                {placeUrl && (
                  <a href={placeUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light btn--sm">
                    <ExternalLink size={14} aria-hidden="true" /> {t.common.openInMaps}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
