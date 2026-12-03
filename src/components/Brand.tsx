import Link from 'next/link'

import { getT, href } from '@/i18n/server'
import type { SiteSetting } from '@/payload-types'
import { initials, lawyerTitle } from '@/lib/payload'

type Props = {
  settings: SiteSetting
  /** false = monogram only (header); the name is still announced to screen readers */
  showName?: boolean
}

export function Brand({ settings, showName = true }: Props) {
  const t = getT()
  return (
    <Link
      href={href('/')}
      className={`brand${showName ? '' : ' brand--logo'}`}
      aria-label={`${lawyerTitle(settings)} — ${t.common.homeAria}`}
    >
      <span className="emblem" aria-hidden="true">
        {initials(settings)}
      </span>
      {showName && (
        <span className="brand__text">
          <span className="brand__name">{lawyerTitle(settings)}</span>
          <span className="brand__role">
            {t.common.lawyer}
            {settings.city ? ` · ${settings.city}` : ''}
          </span>
        </span>
      )}
    </Link>
  )
}
