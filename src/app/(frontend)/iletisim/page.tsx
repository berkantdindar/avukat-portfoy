import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone, Signpost } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Ornament } from '@/components/Ornaments'
import { PageHero } from '@/components/PageHero'
import {
  getSiteSettings,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  mapsPlaceUrl,
  telHref,
} from '@/lib/payload'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'İletişim bilgileri, adres ve çalışma saatleri.',
}

export default async function ContactPage() {
  const s = await getSiteSettings()
  const directionsUrl = mapsDirectionsUrl(s)
  const placeUrl = mapsPlaceUrl(s)
  const embedUrl = mapsEmbedUrl(s)

  const cards = [
    s.phone && { Icon: Phone, title: 'Telefon', body: <a href={telHref(s.phone)}>{s.phone}</a> },
    s.email && { Icon: Mail, title: 'E-posta', body: <a href={`mailto:${s.email}`}>{s.email}</a> },
    s.address && {
      Icon: MapPin,
      title: 'Adres',
      body: (
        <>
          {placeUrl ? (
            <a href={placeUrl} target="_blank" rel="noopener noreferrer" title="Google Haritalar'da aç">
              {s.address}
            </a>
          ) : (
            <p>{s.address}</p>
          )}
          {directionsUrl && (
            <a className="contact-card__link" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              Yol tarifi al →
            </a>
          )}
        </>
      ),
    },
    s.workingHours && { Icon: Clock, title: 'Çalışma saatleri', body: <p>{s.workingHours}</p> },
  ].filter(Boolean) as { Icon: typeof Phone; title: string; body: ReactNode }[]

  return (
    <>
      <PageHero
        label="İletişim"
        title="İletişim bilgileri"
        description="Görüşme talebiniz veya sorularınız için aşağıdaki kanallardan ulaşabilirsiniz."
        crumbs={[{ label: 'İletişim' }]}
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
            <p className="empty">İletişim bilgileri yakında eklenecek.</p>
          )}

        </div>
      </section>

      {s.address && (
        <section id="ulasim" className="section section--paper">
          <div className="container location">
            <div className="location__info">
              <span className="overline">Ofise ulaşım</span>
              <h2 className="section-title">Ofis adresi</h2>
              <Ornament />
              <address className="location__address">
                {placeUrl ? (
                  <a href={placeUrl} target="_blank" rel="noopener noreferrer" title="Google Haritalar'da aç">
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
                    <Navigation size={16} aria-hidden="true" /> Yol tarifi al
                  </a>
                )}
                {placeUrl && (
                  <a href={placeUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                    <ExternalLink size={15} aria-hidden="true" /> Google Haritalar'da aç
                  </a>
                )}
              </div>
            </div>
            {embedUrl && (
              <div className="location__map">
                <iframe
                  src={embedUrl}
                  title="Ofis konumu — Google Haritalar"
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
            <span className="overline">Randevu</span>
            <h2 className="section-title">Randevu nasıl alınır?</h2>
            <Ornament center />
          </div>
          <ol className="steps">
            <li>
              <span className="steps__num">
                <span>I</span>
              </span>
              <h3>İletişime geçin</h3>
              <p>Telefon veya e-posta ile ulaşarak görüşme talebinizi iletin.</p>
            </li>
            <li>
              <span className="steps__num">
                <span>II</span>
              </span>
              <h3>Kısa ön bilgi</h3>
              <p>Konunuzu ana hatlarıyla paylaşın; gerekli belgeler hakkında bilgi verilsin.</p>
            </li>
            <li>
              <span className="steps__num">
                <span>III</span>
              </span>
              <h3>Görüşme</h3>
              <p>Belirlenen tarihte ofiste veya çevrim içi olarak görüşmenizi gerçekleştirin.</p>
            </li>
          </ol>
          <div className="steps__actions">
            {s.phone && (
              <a href={telHref(s.phone)} className="btn btn--gold">
                <Phone size={16} aria-hidden="true" /> {s.phone}
              </a>
            )}
            {s.email && (
              <a href={`mailto:${s.email}?subject=Randevu%20talebi`} className="btn btn--navy">
                <Mail size={16} aria-hidden="true" /> E-posta ile randevu
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
