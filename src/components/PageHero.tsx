import Link from 'next/link'
import type { ReactNode } from 'react'

import { LadyJustice, Ornament } from './Ornaments'

type Crumb = { href?: string; label: string }

type Props = {
  title: ReactNode
  label?: string
  description?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
}

export function PageHero({ title, label, description, crumbs = [], children }: Props) {
  const trail: Crumb[] = [{ href: '/', label: 'Ana sayfa' }, ...crumbs]

  return (
    <section className="page-hero">
      <LadyJustice className="page-hero__watermark" />
      <div className="container">
        <nav aria-label="Konum">
          <ol className="breadcrumb">
            {trail.map((c, i) => (
              <li key={i}>
                {c.href && i < trail.length - 1 ? (
                  <Link href={c.href}>{c.label}</Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {label && <span className="overline">{label}</span>}
        <h1>{title}</h1>
        <Ornament />
        {description && <p className="page-hero__desc">{description}</p>}
        {children}
      </div>
    </section>
  )
}
