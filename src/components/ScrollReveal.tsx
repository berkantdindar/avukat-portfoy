'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Fades blocks in as they scroll into view (styles: "scroll reveal" in motion.css).
 *
 * Progressive enhancement: nothing is hidden by the server HTML. After hydration, only
 * elements that are still below the fold get `data-reveal` (hidden); a frame-throttled scroll
 * check reveals each one once its top passes the lower part of the screen. Elements that were
 * skipped past (fast scroll, anchor jump) are revealed too, so nothing can stay hidden.
 * Siblings in a row get a small stagger through `--reveal-delay`.
 */

// single blocks
const BLOCKS = [
  '.section-head',
  '.about > *',
  '.approach > div:first-of-type',
  '.location > *',
  '.appt',
  '.ask-card',
  '.cta .overline',
  '.cta h2',
  '.cta .ornament',
  '.cta .container > p',
  '.cta__actions',
  '.steps__actions',
  '.empty',
]
// items revealed one after another
const GROUPS = [
  '.areas > *',
  '.grid > *',
  '.principles > *',
  '.faq > *',
  '.press-list > *',
  '.press-headlines > *',
  '.contact-cards > *',
  '.steps > li',
  '.cta__items > *',
  '.timeline > li',
  '.career-table > li',
]

const STAGGER_MS = 75
const MAX_STAGGER_STEPS = 5
/** reveal once the element's top is above this share of the viewport height */
const TRIGGER = 0.9

export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const main = document.getElementById('main')
    if (!main) return

    const pending = new Set<HTMLElement>()
    const fold = window.innerHeight

    const prepare = (el: HTMLElement, delay = 0) => {
      if (el.classList.contains('is-revealed')) return
      // marked by an earlier run of this effect (e.g. React strict mode): keep tracking it
      if (el.dataset.reveal !== undefined) {
        pending.add(el)
        return
      }
      // already on screen: leave it alone so it never blinks
      if (el.getBoundingClientRect().top < fold) return
      el.dataset.reveal = ''
      if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)
      pending.add(el)
    }

    main.querySelectorAll<HTMLElement>(BLOCKS.join(',')).forEach((el) => prepare(el))
    main.querySelectorAll<HTMLElement>(GROUPS.join(',')).forEach((el) => {
      const siblings = Array.from(el.parentElement?.children ?? []) as HTMLElement[]
      // stagger within a row only: rows further down enter the screen later anyway
      const firstTop = siblings[0]?.offsetTop
      const columns = Math.max(1, siblings.filter((s) => s.offsetTop === firstTop).length)
      const index = siblings.indexOf(el)
      const step = columns === 1 ? index : index % columns
      prepare(el, Math.min(step, MAX_STAGGER_STEPS) * STAGGER_MS)
    })

    let frame = 0
    const check = () => {
      frame = 0
      const limit = window.innerHeight * TRIGGER
      for (const el of pending) {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add('is-revealed')
          pending.delete(el)
        }
      }
      if (pending.size === 0) stop()
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    const stop = () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()

    return () => {
      stop()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])

  return null
}
