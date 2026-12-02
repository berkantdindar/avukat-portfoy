'use client'

import { CalendarCheck, ChevronRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'

import { NAV_LINKS, isActivePath } from './navigation'

/** Sticky header with desktop nav and the mobile dropdown. `brand` is rendered on the server. */
export function HeaderShell({ brand }: { brand: ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname])

  const current = (href: string) => (isActivePath(pathname, href) ? ('page' as const) : undefined)

  return (
    <header className="header">
      <div className="container header__inner">
        {brand}

        <nav className="nav" aria-label="Ana menü">
          <ul className="nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="nav__link" aria-current={current(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/iletisim" className="btn btn--outline-gold btn--sm">
            <CalendarCheck size={16} aria-hidden="true" /> Randevu talebi
          </Link>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div id="mobile-nav" className="mobile-nav" data-open={open}>
        <nav className="container" aria-label="Mobil menü">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="mobile-nav__link" aria-current={current(link.href)}>
                  {link.label}
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/iletisim" className="btn btn--gold">
            <CalendarCheck size={16} aria-hidden="true" /> Randevu talebi
          </Link>
        </nav>
      </div>
    </header>
  )
}
