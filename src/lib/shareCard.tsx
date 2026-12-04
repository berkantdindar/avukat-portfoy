/*
 * Share images (Open Graph) drawn with next/og: navy card, gold frame, scales emblem.
 * Used by opengraph-image.tsx files; the result is a 1200×630 PNG.
 */
import config from '@payload-config'
import { ImageResponse } from 'next/og'
import { getPayload } from 'payload'

import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { DICTIONARIES } from '@/i18n/dictionaries'
import type { SiteSetting } from '@/payload-types'

import { FAVICON_SVG, svgDataUri } from './favicon'
import { SITE_URL } from './seo'

export const SHARE_SIZE = { width: 1200, height: 630 }

const NAVY = '#0b1a2e'
const GOLD = '#b8955a'
const GOLD_LIGHT = '#d4b984'
const IVORY = '#f4efe6'

export async function shareContext(rawLocale: string) {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const payload = await getPayload({ config })
  const settings = (await payload
    .findGlobal({ slug: 'site-settings', locale, depth: 0 })
    .catch(() => null)) as SiteSetting | null
  const t = DICTIONARIES[locale]
  const name = `${t.common.honorific} ${settings?.firstName ?? ''} ${(settings?.lastName ?? '').toLocaleUpperCase('tr-TR')}`.trim()
  return { locale, payload, settings, t, name, host: new URL(SITE_URL).host }
}

type CardProps = {
  overline: string
  title: string
  footer: string
  /** absolute address of a photo shown behind the text (post cover) */
  background?: string
}

export function shareCard({ overline, title, footer, background }: CardProps) {
  const long = title.length > 60
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: `radial-gradient(circle at 78% 30%, #16304f 0%, ${NAVY} 62%)`,
          padding: 36,
        }}
      >
        {background && (
          // eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not HTML
          <img
            src={background}
            alt=""
            width={SHARE_SIZE.width}
            height={SHARE_SIZE.height}
            style={{ position: 'absolute', inset: 0, objectFit: 'cover' }}
          />
        )}
        {background && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              background: `linear-gradient(90deg, ${NAVY} 0%, ${NAVY}e6 45%, ${NAVY}80 100%)`,
            }}
          />
        )}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            border: `1px solid ${GOLD}66`,
            padding: '0 72px',
            gap: 60,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not HTML */}
          <img src={svgDataUri(FAVICON_SVG)} width={170} height={170} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ display: 'flex', color: GOLD_LIGHT, fontSize: 24, letterSpacing: 6 }}>{overline}</div>
            <div
              style={{
                display: 'flex',
                color: IVORY,
                fontSize: long ? 46 : 60,
                lineHeight: 1.15,
                marginTop: 22,
              }}
            >
              {title}
            </div>
            <div style={{ display: 'flex', width: 120, height: 2, background: GOLD, margin: '32px 0 28px' }} />
            <div style={{ display: 'flex', color: '#c9cfd8', fontSize: 26 }}>{footer}</div>
          </div>
        </div>
      </div>
    ),
    SHARE_SIZE,
  )
}
