import Link from 'next/link'

import type { SiteSetting } from '@/payload-types'
import { fullName, initials } from '@/lib/payload'

type Props = {
  settings: SiteSetting
  /** false = monogram only (header); the name is still announced to screen readers */
  showName?: boolean
}

export function Brand({ settings, showName = true }: Props) {
  return (
    <Link
      href="/"
      className={`brand${showName ? '' : ' brand--logo'}`}
      aria-label={`Av. ${fullName(settings)} — ana sayfa`}
    >
      <span className="emblem" aria-hidden="true">
        {initials(settings)}
      </span>
      {showName && (
        <span className="brand__text">
          <span className="brand__name">Av. {fullName(settings)}</span>
          <span className="brand__role">Avukat{settings.city ? ` · ${settings.city}` : ''}</span>
        </span>
      )}
    </Link>
  )
}
