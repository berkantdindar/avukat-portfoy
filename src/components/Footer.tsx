import { CalendarCheck, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

import type { PracticeArea, SiteSetting } from '@/payload-types'
import { lawyerTitle, mapsPlaceUrl, telHref } from '@/lib/payload'

import { Brand } from './Brand'
import { NAV_LINKS } from './navigation'
import { Scales } from './Ornaments'
import { InstagramIcon, LinkedinIcon, XIcon } from './SocialIcons'

type Props = { settings: SiteSetting; practiceAreas: PracticeArea[] }

export function Footer({ settings, practiceAreas }: Props) {
  const { phone, email, address, workingHours, linkedin, instagram, x } = settings
  const socials = [
    { href: linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: x, label: 'X', Icon: XIcon },
  ].filter((s) => s.href)
  const mapUrl = mapsPlaceUrl(settings)

  return (
    <footer className="footer">
      <div className="container footer__top">
        {/* anchored to the bottom of this block, i.e. it stands on the copyright bar */}
        <Scales className="footer__watermark" />
        <div>
          <Brand settings={settings} />
          {settings.aboutShort && (
            <p className="footer__about">
              {settings.aboutShort.length > 170
                ? `${settings.aboutShort.slice(0, 170).trimEnd()}…`
                : settings.aboutShort}
            </p>
          )}
          {socials.length > 0 && (
            <div className="footer__social">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href!} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3>Sayfalar</h3>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {practiceAreas.length > 0 && (
          <div>
            <h3>Çalışma alanları</h3>
            <ul className="footer__links">
              {practiceAreas.slice(0, 7).map((area) => (
                <li key={area.id}>
                  <Link href={`/calisma-alanlari/${area.slug}`}>{area.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <h3>İletişim</h3>
          <ul className="footer__contact">
            {address && (
              <li>
                <MapPin size={15} aria-hidden="true" />
                {mapUrl ? (
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ whiteSpace: 'pre-line' }}
                    title="Google Haritalar'da aç"
                  >
                    {address}
                  </a>
                ) : (
                  <span style={{ whiteSpace: 'pre-line' }}>{address}</span>
                )}
              </li>
            )}
            {phone && (
              <li>
                <Phone size={15} aria-hidden="true" />
                <a href={telHref(phone)}>{phone}</a>
              </li>
            )}
            {email && (
              <li>
                <Mail size={15} aria-hidden="true" />
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            )}
            {workingHours && (
              <li>
                <Clock size={15} aria-hidden="true" />
                <span>{workingHours}</span>
              </li>
            )}
          </ul>
          <Link href="/iletisim" className="btn btn--outline-gold btn--sm">
            <CalendarCheck size={15} aria-hidden="true" /> Randevu talebi
          </Link>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <span>
            © {new Date().getFullYear()} {lawyerTitle(settings)}
            {settings.bar ? ` · ${settings.bar}` : ''}
            {settings.registrationNo ? ` · Sicil No ${settings.registrationNo}` : ''}
          </span>
          <span>Bu sitedeki içerikler genel bilgilendirme amaçlıdır, hukuki danışmanlık yerine geçmez.</span>
        </div>
      </div>
    </footer>
  )
}
