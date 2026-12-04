import Link from 'next/link'

import { getT, href } from '@/i18n/server'
import type { ReactNode } from 'react'

import { LadyJustice, Ornament } from './Ornaments'
import { BreadcrumbJsonLd } from './StructuredData'

type Crumb = { href?: string; label: string }

type Props = {
  title: ReactNode
  label?: string
  description?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
}

export function PageHero({ title, label, description, crumbs = [], children }: Props) {
  const t = getT()
  const trail: Crumb[] = [{ href: href('/'), label: t.common.home }, ...crumbs]

  return (
    <section className="page-hero">
      <BreadcrumbJsonLd trail={trail} />
      <LadyJustice className="page-hero__watermark" />
      <div className="container page-hero__inner">
        <div className="page-hero__content">
          <nav aria-label={t.common.breadcrumb}>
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
        {/* gold arch with Lady Justice, standing on the hero's bottom rule (wide screens) */}
        <div className="page-hero__emblem" aria-hidden="true">
          <LadyJustice className="page-hero__figure" />
        </div>
      </div>
    </section>
  )
}
