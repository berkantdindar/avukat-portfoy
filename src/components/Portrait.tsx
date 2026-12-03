import Image from 'next/image'

import { getT } from '@/i18n/server'
import type { SiteSetting } from '@/payload-types'
import { lawyerTitle, resolveImage } from '@/lib/payload'

import { LadyJustice } from './Ornaments'

type Props = { settings: SiteSetting; priority?: boolean; badge?: boolean }

/** Hero portrait: photo with a thin inner rule and an offset gold frame. Renders nothing without a photo. */
export function HeroPortrait({ settings }: { settings: SiteSetting }) {
  const photo = resolveImage(settings.photo, 'card')
  if (!photo) return null
  return (
    <figure className="hero-portrait">
      <div className="hero-portrait__frame">
        <Image
          src={photo.url}
          alt={photo.alt || lawyerTitle(settings)}
          fill
          sizes="(max-width: 900px) 360px, 440px"
          priority
        />
      </div>
    </figure>
  )
}

/** Portrait with an offset gold frame and an optional name badge. */
export function FramedPortrait({ settings, priority, badge = true }: Props) {
  const photo = resolveImage(settings.photo, 'card')
  return (
    <div className="framed">
      <div className="framed__inner">
        {photo ? (
          <Image
            src={photo.url}
            alt={photo.alt || lawyerTitle(settings)}
            fill
            sizes="420px"
            priority={priority}
          />
        ) : (
          <div className="framed__placeholder" aria-hidden="true">
            <LadyJustice />
          </div>
        )}
      </div>
      {badge && (
        <div className="framed__badge">
          <strong>{lawyerTitle(settings)}</strong>
          <span>{settings.bar || getT().common.lawyer}</span>
        </div>
      )}
    </div>
  )
}
