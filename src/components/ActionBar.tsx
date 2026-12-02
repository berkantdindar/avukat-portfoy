import { CalendarCheck, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

import type { SiteSetting } from '@/payload-types'
import { telHref } from '@/lib/payload'

/** Fixed bottom bar on phones: call, e-mail, appointment. Hidden on larger screens via CSS. */
export function ActionBar({ settings }: { settings: SiteSetting }) {
  const { phone, email } = settings
  if (!phone && !email) return null

  return (
    <nav className="action-bar" aria-label="Hızlı iletişim">
      {phone ? (
        <a href={telHref(phone)}>
          <Phone size={18} aria-hidden="true" /> Ara
        </a>
      ) : (
        <span />
      )}
      {email ? (
        <a href={`mailto:${email}`}>
          <Mail size={18} aria-hidden="true" /> E-posta
        </a>
      ) : (
        <span />
      )}
      <Link href="/iletisim" className="action-bar__primary">
        <CalendarCheck size={18} aria-hidden="true" /> Randevu
      </Link>
    </nav>
  )
}
