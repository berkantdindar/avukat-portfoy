import { Clock, Mail, MapPin, Phone } from 'lucide-react'

import type { SiteSetting } from '@/payload-types'
import { mapsPlaceUrl, officeArea, telHref } from '@/lib/payload'

import { Brand } from './Brand'
import { HeaderShell } from './Nav'
import { InstagramIcon, LinkedinIcon, XIcon } from './SocialIcons'

/** Thin top banner (social links, hours / phone, e-mail), then the sticky header. */
export function Header({ settings }: { settings: SiteSetting }) {
  const { phone, email, workingHours, address, linkedin, instagram, x } = settings
  const socials = [
    { href: linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: x, label: 'X', Icon: XIcon },
  ].filter((s) => s.href)
  const city = officeArea(address)
  const mapUrl = mapsPlaceUrl(settings)

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__group topbar__hide-sm">
            {socials.length > 0 && (
              <span className="topbar__social">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} href={href!} target="_blank" rel="noopener noreferrer" aria-label={label}>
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
              <a className="topbar__item topbar__hide-md" href={mapUrl} target="_blank" rel="noopener noreferrer">
                <MapPin size={14} aria-hidden="true" />
                {city}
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
      <HeaderShell brand={<Brand settings={settings} showName={false} />} />
    </>
  )
}
