import type { Metadata } from 'next'

import { LegalPage, legalContext } from '@/components/LegalPage'
import { cookiePolicy } from '@/content/legal'
import { alternates, getT, resolveLocale } from '@/i18n/server'
import { getSiteSettings } from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT().legal.cookies
  return { title: t.metaTitle, description: t.metaDescription, alternates: alternates('/cerez-politikasi') }
}

export default async function CookiePolicyPage({ params }: Props) {
  const locale = await resolveLocale(params)
  const t = getT().legal.cookies
  const settings = await getSiteSettings()
  return (
    <LegalPage
      title={t.title}
      description={t.description}
      sections={cookiePolicy(locale, legalContext(settings))}
    />
  )
}
