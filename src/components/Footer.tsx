import { CalendarCheck, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'
import { Fragment } from 'react'

import { getT, href } from '@/i18n/server'
import type { PracticeArea, SiteSetting } from '@/payload-types'
import { credentialParts } from '@/lib/credentials'
import { lawyerTitle, mapsPlaceUrl, telHref } from '@/lib/payload'
import { isProfileUrl } from '@/lib/seo'

import { Brand } from './Brand'
import { navLinks } from './navigation'
import { Scales } from './Ornaments'
import { InstagramIcon, LinkedinIcon, XIcon } from './SocialIcons'

type Props = { settings: SiteSetting; practiceAreas: PracticeArea[] }

export function Footer({ settings, practiceAreas }: Props) {
  const { phone, email, address, workingHours, linkedin, instagram, x } = settings
  const socials = [
    { href: linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: x, label: 'X', Icon: XIcon },
    // a placeholder such as https://x.com/ is not shown
  ].filter((s) => isProfileUrl(s.href))
  const mapUrl = mapsPlaceUrl(settings)
  const t = getT()

  return (
    <footer className="footer">
      {/* brand strip: name, the general-information note and social links */}
      <div className="container footer__brandbar">
        <Brand settings={settings} />
        <p className="footer__note">{t.footer.disclaimer}</p>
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

      <div className="container footer__top">
        {/* anchored to the bottom of this block, i.e. it stands on the copyright bar */}
        <Scales className="footer__watermark" />
        <div className="footer__col footer__col--pages">
          <h3>{t.footer.pages}</h3>
          <ul className="footer__links">
            {navLinks(t, href).map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {practiceAreas.length > 0 && (
          <div className="footer__col footer__col--areas">
            <h3>{t.footer.areas}</h3>
            <ul className="footer__links footer__areas">
              {practiceAreas.map((area) => (
                <li key={area.id}>
                  <Link href={href(`/calisma-alanlari/${area.slug}`)}>{area.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="footer__col footer__col--contact">
          <h3>{t.footer.contact}</h3>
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
                    title={t.common.openInMaps}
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
          <Link href={href('/iletisim')} className="btn btn--outline-gold btn--sm">
            <CalendarCheck size={15} aria-hidden="true" /> {t.common.appointment}
          </Link>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <span>
            © {new Date().getFullYear()} {lawyerTitle(settings)}
            {/* each part stays on one line; small screens wrap between the parts */}
            {credentialParts(settings, t.common).map((part) => (
              <Fragment key={part}>
                {' · '}
                <span className="footer__credential">{part}</span>
              </Fragment>
            ))}
          </span>
          <ul className="footer__legal" aria-label={t.legal.label}>
            <li>
              <Link href={href('/kvkk')}>{t.legal.privacy.title}</Link>
            </li>
            <li>
              <Link href={href('/cerez-politikasi')}>{t.legal.cookies.title}</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
