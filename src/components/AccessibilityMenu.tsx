'use client'

import {
  ALargeSmall,
  Check,
  Contrast,
  Minus,
  MousePointer2,
  Pause,
  PersonStanding,
  Plus,
  RotateCcw,
  Rows3,
  Type,
  Underline,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import type { Dictionary } from '@/i18n/dictionaries'

const STORAGE_KEY = 'a11y'

/** text size steps; index 0 is the normal size (styles: "Accessibility settings" in styles.css) */
const TEXT_STEPS = [100, 110, 120, 130]

const TOGGLES = ['contrast', 'links', 'font', 'spacing', 'motion', 'cursor'] as const
type Toggle = (typeof TOGGLES)[number]

type Settings = { text: number } & Record<Toggle, boolean>

const DEFAULTS: Settings = {
  text: 0,
  contrast: false,
  links: false,
  font: false,
  spacing: false,
  motion: false,
  cursor: false,
}

const ICONS: Record<Toggle, LucideIcon> = {
  contrast: Contrast,
  links: Underline,
  font: Type,
  spacing: Rows3,
  motion: Pause,
  cursor: MousePointer2,
}

/**
 * Runs in <head> before first paint so saved settings apply without a flash:
 * every active choice becomes an attribute on <html> (data-a11y-text="2", data-a11y-contrast, ...).
 */
export const A11Y_INIT_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem('${STORAGE_KEY}')||'{}'),d=document.documentElement;for(var k in s){if(k==='text'){if(s.text>0&&s.text<${TEXT_STEPS.length})d.setAttribute('data-a11y-text',String(s.text))}else if(s[k]===true&&/^[a-z]+$/.test(k))d.setAttribute('data-a11y-'+k,'')}}catch(e){}})()`

const read = (): Settings => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as Partial<Settings>
    const text = Number.isInteger(saved.text) && saved.text! > 0 && saved.text! < TEXT_STEPS.length ? saved.text! : 0
    const result: Settings = { ...DEFAULTS, text }
    for (const key of TOGGLES) result[key] = saved[key] === true
    return result
  } catch {
    return DEFAULTS
  }
}

const apply = (settings: Settings) => {
  const root = document.documentElement
  if (settings.text > 0) root.setAttribute('data-a11y-text', String(settings.text))
  else root.removeAttribute('data-a11y-text')
  for (const key of TOGGLES) root.toggleAttribute(`data-a11y-${key}`, settings[key])
}

const isDefault = (s: Settings) => s.text === 0 && TOGGLES.every((key) => !s[key])

type Props = { labels: Dictionary['a11y'] }

/** Floating accessibility button (bottom-left) with a small settings panel. */
export function AccessibilityMenu({ labels }: Props) {
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState<Settings>(DEFAULTS)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const panelId = useId()
  const titleId = useId()

  // the head script already applied the saved choices; show them in the panel
  useEffect(() => setSettings(read()), [])

  const update = (next: Settings) => {
    setSettings(next)
    apply(next)
    try {
      if (isDefault(next)) localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* private mode: the choice lasts for this page only */
    }
  }

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) buttonRef.current?.focus()
  }, [])

  // Escape closes; a click or focus outside the panel closes it too
  useEffect(() => {
    if (!open) return
    titleRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(true)
    }
    const onOutside = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [open, close])

  const step = (delta: number) =>
    update({ ...settings, text: Math.min(TEXT_STEPS.length - 1, Math.max(0, settings.text + delta)) })

  return (
    <div className="a11y" ref={rootRef}>
      <div
        id={panelId}
        className="a11y__panel"
        role="dialog"
        aria-labelledby={titleId}
        hidden={!open}
      >
        <div className="a11y__head">
          <h2 id={titleId} className="a11y__title" ref={titleRef} tabIndex={-1}>
            <PersonStanding size={18} aria-hidden="true" />
            {labels.title}
          </h2>
          <button type="button" className="a11y__close" onClick={() => close(true)} aria-label={labels.close}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="a11y__intro">{labels.intro}</p>

        <div className="a11y__size" role="group" aria-label={labels.textSize}>
          <span className="a11y__size-label">
            <ALargeSmall size={18} aria-hidden="true" />
            {labels.textSize}
          </span>
          <span className="a11y__stepper">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={settings.text === 0}
              aria-label={labels.smaller}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <output aria-live="polite">{labels.percent.replace('{n}', String(TEXT_STEPS[settings.text]))}</output>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={settings.text === TEXT_STEPS.length - 1}
              aria-label={labels.larger}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </span>
        </div>

        <ul className="a11y__options">
          {TOGGLES.map((key) => {
            const Icon = ICONS[key]
            return (
              <li key={key}>
                <button
                  type="button"
                  className="a11y__option"
                  aria-pressed={settings[key]}
                  onClick={() => update({ ...settings, [key]: !settings[key] })}
                >
                  <span className="a11y__option-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="a11y__option-label">{labels[key]}</span>
                  <span className="a11y__option-check" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <button type="button" className="a11y__reset" onClick={() => update(DEFAULTS)} disabled={isDefault(settings)}>
          <RotateCcw size={14} aria-hidden="true" />
          {labels.reset}
        </button>
        <p className="a11y__note">{labels.saved}</p>
      </div>

      <button
        ref={buttonRef}
        type="button"
        className="a11y__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.open}
        title={labels.title}
        onClick={() => (open ? close(false) : setOpen(true))}
      >
        <PersonStanding size={26} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  )
}
