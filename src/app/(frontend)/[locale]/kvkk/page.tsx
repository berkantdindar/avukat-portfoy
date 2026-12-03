import type { Metadata } from 'next'

import { LegalPage, legalContext } from '@/components/LegalPage'
import { privacyNotice } from '@/content/legal'
import { alternates, getT, resolveLocale } from '@/i18n/server'
import { getSiteSettings } from '@/lib/payload'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await resolveLocale(params)
  const t = getT().legal.privacy
  return { title: t.metaTitle, description: t.metaDescription, alternates: alternates('/kvkk') }
}

export default async function PrivacyNoticePage({ params }: Props) {
  const locale = await resolveLocale(params)
  const t = getT().legal.privacy
  const settings = await getSiteSettings()
  return (
    <LegalPage
      title={t.title}
      description={t.description}
      sections={privacyNotice(locale, legalContext(settings))}
    />
  )
}
