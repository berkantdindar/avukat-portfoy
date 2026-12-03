'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** "Anasayfa" entry at the top of the side menu, styled and marked active like Payload's links. */
export function DashboardLink({ href }: { href: string }) {
  const active = usePathname() === href
  const label = <span className="nav__link-label">Anasayfa</span>
  return active ? (
    <div className="nav__link" id="nav-dashboard">
      <div className="nav__link-indicator" />
      {label}
    </div>
  ) : (
    <Link className="nav__link" id="nav-dashboard" href={href}>
      {label}
    </Link>
  )
}
