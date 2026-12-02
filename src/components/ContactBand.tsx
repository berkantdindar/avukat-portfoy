import { CalendarCheck, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

import type { SiteSetting } from '@/payload-types'
import { mapsDirectionsUrl, officeArea, telHref } from '@/lib/payload'

import { LadyJustice, Ornament } from './Ornaments'

/** Centered navy contact block shown at the bottom of most pages. */
export function ContactBand({ settings }: { settings: SiteSetting }) {
  const { phone, email, address } = settings
  // the office card opens turn-by-turn directions
  const mapUrl = mapsDirectionsUrl(settings)

  return (
    <section className="cta">
      <LadyJustice className="cta__watermark cta__watermark--left" />
      <LadyJustice className="cta__watermark cta__watermark--right" />
      <div className="container">
        <span className="overline">İletişim</span>
        <h2>Hukuki süreçlerinizde güvenilir bir rehberlik</h2>
        <Ornament center />
        <p>Görüşme talebiniz veya sorularınız için aşağıdaki kanallardan bana ulaşabilirsiniz.</p>

        {(phone || email || address) && (
          <div className="cta__items">
            {phone && (
              <a className="cta__item" href={telHref(phone)}>
                <Phone size={24} strokeWidth={1.5} aria-hidden="true" />
                <small>Telefon</small>
                <strong>{phone}</strong>
              </a>
            )}
            {email && (
              <a className="cta__item" href={`mailto:${email}`}>
                <Mail size={24} strokeWidth={1.5} aria-hidden="true" />
                <small>E-posta</small>
                <strong>{email}</strong>
              </a>
            )}
            {address &&
              (mapUrl ? (
                <a className="cta__item" href={mapUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin size={24} strokeWidth={1.5} aria-hidden="true" />
                  <small>Ofis · Yol tarifi</small>
                  <strong>{officeArea(address)}</strong>
                </a>
              ) : (
                <div className="cta__item">
                  <MapPin size={24} strokeWidth={1.5} aria-hidden="true" />
                  <small>Ofis</small>
                  <strong>{officeArea(address)}</strong>
                </div>
              ))}
          </div>
        )}

        <div className="cta__actions">
          <Link href="/iletisim" className="btn btn--gold">
            <CalendarCheck size={16} aria-hidden="true" /> Randevu talebi
          </Link>
        </div>
      </div>
    </section>
  )
}
