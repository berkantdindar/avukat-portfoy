import { Clock, Mail, MapPin, Phone } from 'lucide-react'

import { getLocale, getT, href } from '@/i18n/server'
import type { SiteSetting } from '@/payload-types'
import { mapsPlaceUrl, officeArea, telHref } from '@/lib/payload'
import { isProfileUrl } from '@/lib/seo'

import { Brand } from './Brand'
import { LanguageSwitcher } from './LanguageSwitcher'
import { HeaderShell } from './Nav'
import { navLinks } from './navigation'
import { InstagramIcon, LinkedinIcon, XIcon } from './SocialIcons'
import { ThemeToggle } from './ThemeToggle'

/** Thin top banner (social links, hours / phone, e-mail), then the sticky header with the language and theme switches. */
export function Header({ settings }: { settings: SiteSetting }) {
  const { phone, email, workingHours, address, linkedin, instagram, x } = settings
  const socials = [
    { href: linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: x, label: 'X', Icon: XIcon },
    // a placeholder such as https://x.com/ is not shown
  ].filter((s) => isProfileUrl(s.href))
  const city = officeArea(address)
  const mapUrl = mapsPlaceUrl(settings)
  const t = getT()

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__group topbar__hide-sm">
            {socials.length > 0 && (
              <span className="topbar__social">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <Icon size={13} />
                  </a>
                ))}
              </span>
            )}
            {workingHours && (
              <span className="topbar__item topbar__hide-md">
                <Clock size={14} aria-hidden="true" />
                {workingHours}
              </span>
            )}
            {city && mapUrl && (
              <a
                className="topbar__item topbar__hide-md"
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={14} aria-hidden="true" />
                {t.contact.mapTitle}
              </a>
            )}
          </div>
          <div className="topbar__group">
            {phone && (
              <a className="topbar__item" href={telHref(phone)}>
                <Phone size={14} aria-hidden="true" />
                {phone}
              </a>
            )}
            {email && (
              <a className="topbar__item topbar__hide-sm" href={`mailto:${email}`}>
                <Mail size={14} aria-hidden="true" />
                {email}
              </a>
            )}
          </div>
        </div>
      </div>
      <HeaderShell
        brand={<Brand settings={settings} showName={false} />}
        tools={
          <>
            <LanguageSwitcher current={getLocale()} label={t.language.label} />
            <ThemeToggle labels={t.theme} />
          </>
        }
        links={navLinks(t, href)}
        homeHref={href('/')}
        appointmentHref={href('/iletisim')}
        labels={{
          appointment: t.common.appointment,
          main: t.nav.main,
          mobile: t.nav.mobile,
          open: t.nav.open,
          close: t.nav.close,
        }}
      />
    </>
  )
}
