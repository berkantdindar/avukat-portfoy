import { getT } from '@/i18n/server'
import type { SiteSetting } from '@/payload-types'
import { whatsappHref } from '@/lib/payload'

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
        {/* simplified WhatsApp glyph: speech bubble + handset */}
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path
            d="M12 2.2a9.8 9.8 0 0 0-8.43 14.8L2.2 21.8l4.93-1.3A9.8 9.8 0 1 0 12 2.2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.6 7.3c.25-.45.5-.5.8-.5h.55c.2 0 .42.02.6.45l.78 1.85c.08.2.07.42-.04.6l-.58.84c-.12.17-.13.4-.02.58a7.6 7.6 0 0 0 2.6 2.55c.18.1.4.09.57-.04l.74-.66c.17-.16.42-.2.63-.1l1.86.88c.22.1.37.22.37.45 0 .55-.12 1.15-.52 1.55-.52.52-1.33.82-2.05.74-1.03-.11-2.05-.5-3.1-1.17a10.7 10.7 0 0 1-3.43-3.6c-.6-1-.92-2-.92-2.95 0-.55.17-1.02.5-1.47Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </a>
  )
}
