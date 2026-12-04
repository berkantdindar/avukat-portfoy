'use client'

import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import type { ReactNode } from 'react'

/* The site's typefaces in the panel, self-hosted by next/font (no request to Google). */
const display = Cormorant_Garamond({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], style: ['normal', 'italic'], display: 'swap' })
const sans = Montserrat({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], display: 'swap' })

const FONT_VARS = `:root{--font-body:${sans.style.fontFamily},system-ui,sans-serif;--font-display:${display.style.fontFamily},Georgia,serif}`

export function PanelFonts({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{FONT_VARS}</style>
      {children}
    </>
  )
}
