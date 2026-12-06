'use client'

import { CalendarCheck, ChevronRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'

import { isActivePath, type NavLink } from './navigation'

type Props = {
  brand: ReactNode
  /** language and theme switches; stay visible next to the menu button on small screens */
  tools: ReactNode
  links: NavLink[]
  homeHref: string
  appointmentHref: string
  labels: { appointment: string; main: string; mobile: string; open: string; close: string }
}

/** Sticky header with desktop nav and the mobile dropdown. Links and labels come from the server. */
export function HeaderShell({ brand, tools, links, homeHref, appointmentHref, labels }: Props) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const [scrolled, setScrolled] = useState(false)

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname])

  // deepen the header shadow once content scrolls underneath it
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const current = (href: string) => (isActivePath(pathname, href, homeHref) ? ('page' as const) : undefined)

  return (
    <header className="header" data-scrolled={scrolled}>
      <div className="container header__inner">
        {brand}

        <div className="header__end">
          <nav className="nav" aria-label={labels.main}>
            <ul className="nav__list">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="nav__link" aria-current={current(link.href)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={appointmentHref} className="btn btn--outline-gold btn--sm">
              <CalendarCheck size={16} aria-hidden="true" /> {labels.appointment}
            </Link>
          </nav>

          <div className="header__tools">{tools}</div>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? labels.close : labels.open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" className="mobile-nav" data-open={open}>
        <nav className="container" aria-label={labels.mobile}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="mobile-nav__link" aria-current={current(link.href)}>
                  {link.label}
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href={appointmentHref} className="btn btn--gold">
            <CalendarCheck size={16} aria-hidden="true" /> {labels.appointment}
          </Link>
        </nav>
      </div>
    </header>
  )
}
