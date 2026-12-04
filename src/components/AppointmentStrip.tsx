import { CalendarCheck, Phone } from 'lucide-react'
import Link from 'next/link'

import { getT, href } from '@/i18n/server'
import type { SiteSetting } from '@/payload-types'
import { telHref } from '@/lib/payload'

import { LadyJustice } from './Ornaments'

type Props = {
  settings: SiteSetting
  title?: string
  text?: string
  className?: string
}

/** Compact navy appointment call-to-action, reused across pages. */
export function AppointmentStrip({ settings, title, text, className }: Props) {
  const t = getT()
  title ??= t.appointmentStrip.title
  text ??= t.appointmentStrip.text
  return (
    <aside className={className ? `appt ${className}` : 'appt'}>
      <LadyJustice className="appt__watermark" />
      <span className="appt__icon" aria-hidden="true">
        <CalendarCheck size={30} strokeWidth={1.4} />
      </span>
      <div className="appt__text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className="appt__actions">
        <Link href={href('/iletisim')} className="btn btn--gold">
          <CalendarCheck size={16} aria-hidden="true" /> {t.common.appointment}
        </Link>
        {settings.phone && (
          <a href={telHref(settings.phone)} className="btn btn--outline-light">
            <Phone size={16} aria-hidden="true" /> {t.common.callNow}
          </a>
        )}
      </div>
    </aside>
  )
}
