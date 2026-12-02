/**
 * Decorative pieces of the visual identity.
 *
 * LadyJustice renders /public/images/lady-justice.png (white lines on transparency) as a CSS
 * mask, so its colour comes from `currentColor` and size from the parent class (see
 * `.lady-justice` in styles.css). It is meant to be shown large and faint as a watermark.
 */

export function LadyJustice({ className }: { className?: string }) {
  return <span className={`lady-justice${className ? ` ${className}` : ''}`} aria-hidden="true" />
}

/** Thin line — diamond — line divider. */
export function Ornament({ center }: { center?: boolean }) {
  return (
    <span className={`ornament${center ? ' ornament--center' : ''}`} aria-hidden="true">
      <i />
    </span>
  )
}
