import type { Payload, ServerProps } from 'payload'

import { DashboardLink } from './DashboardLink'

/*
 * Panel branding in place of Payload's own logo: the site's monogram emblem and the lawyer's name.
 * Logo → login screen, Icon → header breadcrumb, NavBrand → top of the side menu.
 */

type Identity = { initials: string; name: string }

const FALLBACK: Identity = { initials: 'BDŞ', name: 'Av. Berkay Dinçer ŞENYOL' }

async function identity(payload?: Payload): Promise<Identity> {
  if (!payload) return FALLBACK
  try {
    const s = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const first = s.firstName?.trim()
    const last = s.lastName?.trim()
    if (!first || !last) return FALLBACK
    const upper = (v: string) => v.toLocaleUpperCase('tr-TR')
    return {
      initials: upper(`${first} ${last}`.split(/\s+/).map((w) => w[0]).join('')),
      name: `Av. ${first} ${upper(last)}`,
    }
  } catch {
    return FALLBACK
  }
}

const Emblem = ({ initials, size }: { initials: string; size: 'sm' | 'md' | 'lg' }) => (
  <span className={`panel-emblem panel-emblem--${size}`} aria-hidden="true">
    {initials}
  </span>
)

export async function Logo({ payload }: Partial<ServerProps>) {
  const { initials, name } = await identity(payload)
  return (
    <div className="panel-logo">
      <Emblem initials={initials} size="lg" />
      <span className="panel-logo__name">{name}</span>
      <span className="panel-logo__role">Yönetim paneli</span>
    </div>
  )
}

export async function Icon({ payload }: Partial<ServerProps>) {
  const { initials } = await identity(payload)
  return <Emblem initials={initials} size="sm" />
}

export async function NavBrand({ payload }: Partial<ServerProps>) {
  const { initials, name } = await identity(payload)
  const admin = payload?.config.routes.admin ?? '/admin'
  return (
    <>
      <a href={admin} className="nav-brand">
        <Emblem initials={initials} size="md" />
        <span className="nav-brand__text">
          <span className="nav-brand__name">{name}</span>
          <span className="nav-brand__role">Yönetim paneli</span>
        </span>
      </a>
      <DashboardLink href={admin} />
    </>
  )
}
