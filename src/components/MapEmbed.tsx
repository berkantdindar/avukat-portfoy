'use client'

import { MapPin } from 'lucide-react'
import { useState } from 'react'

type Props = {
  src: string
  title: string
  policyHref: string
  labels: { show: string; note: string; policy: string }
}

/**
 * Google Maps embed that loads only when the visitor asks for it. Until then nothing is
 * requested from Google, so no third-party cookies are set and no consent banner is needed.
 * The choice is not remembered: each visit starts with the placeholder again.
 */
export function MapEmbed({ src, title, policyHref, labels }: Props) {
  const [shown, setShown] = useState(false)

  if (shown) {
    return (
      <iframe
        className="map-band__map"
        src={src}
        title={title}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    )
  }

  return (
    <div className="map-consent">
      <div className="map-consent__body">
        <span className="map-consent__pin" aria-hidden="true">
          <MapPin size={24} strokeWidth={1.5} />
        </span>
        <button type="button" className="btn btn--outline-light btn--sm" onClick={() => setShown(true)}>
          {labels.show}
        </button>
        <p className="map-consent__note">
          {labels.note} <a href={policyHref}>{labels.policy}</a>
        </p>
      </div>
    </div>
  )
}
