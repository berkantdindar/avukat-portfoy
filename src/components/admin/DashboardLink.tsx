'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = {
  href: string
  label: string
  /** element id; the menu icon is chosen by it in custom.scss (#nav-…) */
  id: string
  /** opens in a new tab (the public site) */
  external?: boolean
}

/**
 * A side-menu entry styled and marked active like Payload's own links
 * (the current page is a div with a gold indicator, like Payload renders it).
 */
export function NavItem({ href, label, id, external }: Props) {
  const active = usePathname() === href
  const text = <span className="nav__link-label">{label}</span>
  if (external) {
    return (
      <a className="nav__link" id={id} href={href} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    )
  }
  return active ? (
    <div className="nav__link" id={id}>
      <div className="nav__link-indicator" />
      {text}
    </div>
  ) : (
    <Link className="nav__link" id={id} href={href} prefetch={false}>
      {text}
    </Link>
  )
}

/** "Ana sayfa" entry at the top of the side menu. */
export const DashboardLink = ({ href }: { href: string }) => (
  <NavItem href={href} label="Ana sayfa" id="nav-dashboard" />
)
