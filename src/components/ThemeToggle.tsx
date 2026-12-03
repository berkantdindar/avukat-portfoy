'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

/**
 * Runs in <head> before first paint so the page never flashes the wrong theme:
 * the visitor's saved choice wins, otherwise the operating system preference.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`

const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'

type Props = { labels: { toDark: string; toLight: string } }

/** Sun / moon sliding switch that changes the theme and remembers the choice. */
export function ThemeToggle({ labels }: Props) {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    setTheme(currentTheme())

    // follow the OS setting until the visitor picks a theme themselves
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return
      } catch {
        /* storage unavailable: keep following the OS */
      }
      const next: Theme = e.matches ? 'dark' : 'light'
      document.documentElement.dataset.theme = next
      setTheme(next)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* private mode: the choice lasts for this page only */
    }
    setTheme(next)
  }

  const isDark = theme === 'dark'
  const label = isDark ? labels.toLight : labels.toDark

  return (
    <button type="button" className="theme-switch" onClick={toggle} aria-label={label} title={label}>
      {/* track icons; the knob slides over the active one. Position comes from html[data-theme]
          in CSS, so it is right before hydration too */}
      <Sun size={12} strokeWidth={1.8} aria-hidden="true" className="theme-switch__icon" />
      <Moon size={12} strokeWidth={1.8} aria-hidden="true" className="theme-switch__icon" />
      <span className="theme-switch__knob" aria-hidden="true">
        <Sun size={12} strokeWidth={2} className="theme-switch__sun" />
        <Moon size={12} strokeWidth={2} className="theme-switch__moon" />
      </span>
    </button>
  )
}
