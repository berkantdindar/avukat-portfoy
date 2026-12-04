import { Scale } from 'lucide-react'
import type { Payload, ServerProps } from 'payload'

import { DashboardLink } from './DashboardLink'
import { LoginGreeting } from './LoginGreeting'

/*
 * Panel branding in place of Payload's own logo: the site's monogram emblem and the lawyer's name.
 * Logo → sign-in screen: the "Yönetim paneli" plaque on the screen's frame, then the card's head
 *   (greeting, name, scales ornament), no emblem so the card stays airy; Icon → header breadcrumb, NavBrand → top of the side menu.
 */

type Identity = { initials: string; name: string }

const FALLBACK: Identity = { initials: 'BDŞ', name: 'Av. Berkay Dinçer ŞENYOL' }

async function identity(payload?: Payload): Promise<Identity> {
  if (!payload) return FALLBACK
  try {
    const s = await payload.findGlobal({ slug: 'site-settings', locale: 'tr', depth: 0 })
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

const Emblem = ({ initials, size }: { initials: string; size: 'sm' | 'md' }) => (
  <span className={`panel-emblem panel-emblem--${size}`} aria-hidden="true">
    {initials}
  </span>
)

/** Small diamond on a hairline, the site's ornament (as under the practice-area titles). */
const Rule = () => (
  <span className="panel-rule" aria-hidden="true">
    <i />
  </span>
)

export async function Logo({ payload }: Partial<ServerProps>) {
  const { name } = await identity(payload)
  return (
    <>
      <p className="login-plaque">
        <Rule />
        <span>Yönetim paneli</span>
        <Rule />
      </p>
      <div className="login-head">
        <LoginGreeting />
        <h1 className="login-head__name">{name}</h1>
        <span className="login-head__ornament" aria-hidden="true">
          <i />
          <Scale size={18} strokeWidth={1.25} />
          <i />
        </span>
      </div>
    </>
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
