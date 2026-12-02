import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import React from 'react'

import { ActionBar } from '@/components/ActionBar'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LadyJustice } from '@/components/Ornaments'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getPracticeAreas, getSiteSettings, lawyerTitle } from '@/lib/payload'

import './styles.css'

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

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const name = lawyerTitle(settings)
  return {
    title: { default: `${name} | Avukat`, template: `%s | ${name}` },
    description: settings.heroText || settings.aboutShort || undefined,
    ...(process.env.NEXT_PUBLIC_SITE_URL && {
      metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL),
    }),
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, practiceAreas] = await Promise.all([getSiteSettings(), getPracticeAreas()])

  return (
    <html lang="tr" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          İçeriğe geç
        </a>
        <Header settings={settings} />
        <main id="main">{children}</main>
        <Footer settings={settings} practiceAreas={practiceAreas} />
        <ActionBar settings={settings} />
        <WhatsAppButton settings={settings} />
        {/* site-wide Lady Justice watermark: fixed, very faint, only noticeable on light sections */}
        <LadyJustice className="site-watermark" />
      </body>
    </html>
  )
}
