import { CalendarCheck, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

import { getT, href } from '@/i18n/server'
import type { SiteSetting } from '@/payload-types'
import { telHref } from '@/lib/payload'

/** Fixed bottom bar on phones: call, e-mail, appointment. Hidden on larger screens via CSS. */
export function ActionBar({ settings }: { settings: SiteSetting }) {
  const { phone, email } = settings
  if (!phone && !email) return null
  const t = getT()

  return (
    <nav className="action-bar" aria-label={t.common.quickContact}>
      {phone ? (
        <a href={telHref(phone)}>
          <Phone size={18} aria-hidden="true" /> {t.common.call}
        </a>
      ) : (
        <span />
      )}
      {email ? (
        <a href={`mailto:${email}`}>
          <Mail size={18} aria-hidden="true" /> {t.common.email}
        </a>
      ) : (
        <span />
      )}
      <Link href={href('/iletisim')} className="action-bar__primary">
        <CalendarCheck size={18} aria-hidden="true" /> {t.common.appointmentShort}
      </Link>
    </nav>
  )
}
