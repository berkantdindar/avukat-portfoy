import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import React from 'react'

import { A11Y_INIT_SCRIPT, AccessibilityMenu } from '@/components/AccessibilityMenu'
import { ActionBar } from '@/components/ActionBar'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LadyJustice } from '@/components/Ornaments'
import { ScrollReveal } from '@/components/ScrollReveal'
import { SiteJsonLd } from '@/components/StructuredData'
import { THEME_INIT_SCRIPT } from '@/components/ThemeToggle'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { HTML_LANG, LOCALES, OG_LOCALE } from '@/i18n/config'
import { getT, resolveLocale } from '@/i18n/server'
import { getPracticeAreas, getSiteSettings, lawyerTitle } from '@/lib/payload'
import { clipDescription, fillMeta, SITE_URL } from '@/lib/seo'

import '../styles.css'
import '../motion.css'

const display = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const sans = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> }

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }))

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const settings = await getSiteSettings()
  const name = lawyerTitle(settings)
  const t = getT()
  // "Av. Ad SOYAD | Bursa Avukat": the city is what people add to their search
  const role = settings.city ? fillMeta(t.meta.roleWithCity, { name, city: settings.city, locale }) : t.meta.roleSuffix
  return {
    title: { default: `${name} | ${role}`, template: `%s | ${name}` },
    description: clipDescription(settings.heroText || settings.aboutShort),
    openGraph: { type: 'website', locale: OG_LOCALE[locale], siteName: name },
    // large preview image when a link is shared (image from opengraph-image.tsx)
    twitter: { card: 'summary_large_image' },
    // generated from src/lib/favicon.ts (scripts/generate-icons.mjs)
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icon.png', type: 'image/png', sizes: '48x48' },
      ],
      apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    },
    // makes canonical, hreflang and share image addresses absolute (NEXT_PUBLIC_SITE_URL)
    metadataBase: new URL(SITE_URL),
  }
}

export default async function RootLayout({ children, params }: Props) {
  const locale = await resolveLocale(params)
  const t = getT()
  const [settings, practiceAreas] = await Promise.all([getSiteSettings(), getPracticeAreas()])

  return (
    // data-theme and the data-a11y-* settings are set by the inline scripts before React hydrates
    <html lang={HTML_LANG[locale]} className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: A11Y_INIT_SCRIPT }} />
      </head>
      <body>
        <SiteJsonLd settings={settings} practiceAreas={practiceAreas} />
        <a href="#main" className="skip-link">
          {t.common.skipToContent}
        </a>
        <Header settings={settings} />
        <main id="main">{children}</main>
        <Footer settings={settings} practiceAreas={practiceAreas} />
        <ActionBar settings={settings} />
        <WhatsAppButton settings={settings} />
        <AccessibilityMenu labels={t.a11y} />
        {/* site-wide Lady Justice watermark: fixed, very faint, only noticeable on light sections */}
        <LadyJustice className="site-watermark" />
        <ScrollReveal />
      </body>
    </html>
  )
}
