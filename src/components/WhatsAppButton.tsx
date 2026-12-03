import { getT } from '@/i18n/server'
import type { SiteSetting } from '@/payload-types'
import { whatsappHref } from '@/lib/payload'

import { WhatsAppIcon } from './WhatsAppIcon'

/** Floating WhatsApp button (bottom-right). Hidden when no WhatsApp number is set in the panel. */
export function WhatsAppButton({ settings }: { settings: SiteSetting }) {
  const href = whatsappHref(settings.whatsapp, settings.whatsappMessage)
  if (!href) return null
  const t = getT()

  return (
    <a
      href={href}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.common.whatsapp} ${t.common.opensInNewTab}`}
    >
      <span className="wa-float__label" aria-hidden="true">
        {t.common.whatsapp}
      </span>
      <span className="wa-float__icon" aria-hidden="true">
        <WhatsAppIcon size={28} />
      </span>
    </a>
  )
}
