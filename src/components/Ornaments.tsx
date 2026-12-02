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

/**
 * Ornate balance scale (original engraving-style drawing) used as the footer watermark.
 * The left arm, chains and pan are drawn once and mirrored, so the two sides are identical.
 * Colour comes from `currentColor`. Rendered once per page, so the fixed <defs> id is safe.
 */
export function Scales({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="-34 0 468 460"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      <defs>
        {/* left arm, hanger, chains and pan; mirrored for the right side */}
        <g id="scales-side">
          {/* tapered arm */}
          <path d="M200 90 C164 89 130 81 91 82 C62 83 41 91 23 89 L26 101 C44 104 65 99 91 98 C130 97 164 106 200 106 Z" fill="currentColor" fillOpacity="0.22"/>
          <path d="M187 94 C156 93 125 88 91 89 C70 90 54 94 41 94" strokeWidth="0.9"/>
          {/* second, smaller leaf midway along the longer arm */}
          <path d="M116 86 C112 78 104 75 97 77 C104 79 109 83 111 87" fill="currentColor" fillOpacity="0.3"/>
          {/* leaf on top of the arm */}
          <path d="M174 89 C168 76 156 72 146 76 C156 78 164 84 168 90" fill="currentColor" fillOpacity="0.3"/>
          <path d="M160 86 C156 80 150 78 146 79" strokeWidth="0.8"/>
          {/* acanthus curl under the arm */}
          <path d="M186 106 C180 124 160 128 150 120 C142 113 147 102 156 105 C162 107 161 115 155 115" />
          <path d="M172 112 C168 118 162 120 156 119" strokeWidth="0.8"/>
          {/* volute at the arm tip */}
          <path d="M23 89 C9 85 -1 96 5 106 C10 114 23 111 23 102 C23 96 16 95 14 99 C13 102 16 104 18 103"/>
          <path d="M25 101 C21 106 17 107 13 106" strokeWidth="0.9"/>
          {/* hanger */}
          <path d="M17 110 V118"/>
          <circle cx="17" cy="122" r="4.5"/>
          {/* beaded chains */}
          <g strokeWidth="2.6" strokeDasharray="0.1 5.5">
            <path d="M15 127 L-23 290"/>
            <path d="M17 127 L17 286"/>
            <path d="M19 127 L57 290"/>
          </g>
          {/* pan */}
          <ellipse cx="17" cy="292" rx="46" ry="6" fill="currentColor" fillOpacity="0.18"/>
          <path d="M-29 292 C-25 313 -5 324 17 324 C39 324 59 313 63 292" fill="currentColor" fillOpacity="0.22"/>
          <path d="M-19 301 C-7 310 41 310 53 301" strokeWidth="0.9"/>
          <path d="M-11 311 C1 317 33 317 45 311" strokeWidth="0.8"/>
          <path d="M9 324 C9 330 25 330 25 324" />
        </g>
      </defs>

      {/* finial: flame, collar, orb, collar */}
      <path d="M200 8 C205 22 212 30 212 41 C212 48 206 54 200 54 C194 54 188 48 188 41 C188 30 195 22 200 8 Z" fill="currentColor" fillOpacity="0.28"/>
      <path d="M200 20 C202 30 205 35 205 41 C205 45 203 48 200 49" strokeWidth="0.8"/>
      <path d="M191 57 H209 M193 61 H207"/>
      <circle cx="200" cy="71" r="8.5" fill="currentColor" fillOpacity="0.22"/>
      <path d="M192 81 H208"/>

      <use href="#scales-side"/>
      <use href="#scales-side" transform="translate(400 0) scale(-1 1)"/>

      {/* central medallion */}
      <circle cx="200" cy="98" r="15" fill="currentColor" fillOpacity="0.3"/>
      <circle cx="200" cy="98" r="9"/>
      <path d="M200 92 L206 98 L200 104 L194 98 Z" fill="currentColor" fillOpacity="0.5"/>

      {/* capital */}
      <path d="M188 116 H212"/>
      <path d="M187 116 C187 124 213 124 213 116" fill="currentColor" fillOpacity="0.2"/>
      <path d="M191 126 H209"/>

      {/* fluted shaft */}
      <path d="M193 128 L191 214 M207 128 L209 214" />
      <path d="M193 128 L191 214 L209 214 L207 128 Z" fill="currentColor" fillOpacity="0.15" stroke="none"/>
      <path d="M197 132 L196.5 210 M200 132 V210 M203 132 L203.5 210" strokeWidth="0.7"/>

      {/* middle knop */}
      <path d="M189 216 H211"/>
      <path d="M187 222 C187 233 213 233 213 222" fill="currentColor" fillOpacity="0.25"/>
      <path d="M187 222 H213"/>
      <path d="M190 234 H210"/>

      {/* lower shaft */}
      <path d="M192 236 L190 318 M208 236 L210 318" />
      <path d="M192 236 L190 318 L210 318 L208 236 Z" fill="currentColor" fillOpacity="0.15" stroke="none"/>
      <path d="M197 240 L196.5 314 M200 240 V314 M203 240 L203.5 314" strokeWidth="0.7"/>

      {/* vase knop with leaves */}
      <path d="M188 320 H212"/>
      <path d="M190 324 C172 332 172 352 186 358 H214 C228 352 228 332 210 324 Z" fill="currentColor" fillOpacity="0.22"/>
      <path d="M200 326 V356" strokeWidth="0.8"/>
      <path d="M195 328 C188 336 189 348 194 356 M205 328 C212 336 211 348 206 356" strokeWidth="0.8"/>
      <path d="M190 332 C182 338 182 348 187 355 M210 332 C218 338 218 348 213 355" strokeWidth="0.7"/>

      {/* neck */}
      <path d="M190 358 H210 V366 H190 Z" fill="currentColor" fillOpacity="0.2"/>

      {/* domed base */}
      <path d="M188 366 C172 372 160 384 148 392 H252 C240 384 228 372 212 366 Z" fill="currentColor" fillOpacity="0.2"/>
      <path d="M180 374 C176 380 170 385 164 389 M220 374 C224 380 230 385 236 389" strokeWidth="0.8"/>

      {/* decorated band with scallops */}
      <path d="M138 392 H262 V404 H138 Z" fill="currentColor" fillOpacity="0.16"/>
      <path d="M144 398 q7 -5 14 0 q7 5 14 0 q7 -5 14 0 q7 5 14 0 q7 -5 14 0 q7 5 14 0 q7 -5 14 0 q7 5 14 0" strokeWidth="0.9"/>

      {/* rounded lower tier */}
      <path d="M126 404 C124 412 130 418 140 418 H260 C270 418 276 412 274 404 Z" fill="currentColor" fillOpacity="0.2"/>

      {/* plinth */}
      <path d="M114 418 H286 V428 H114 Z" fill="currentColor" fillOpacity="0.14"/>
      <path d="M106 428 H294 V436 H106 Z" fill="currentColor" fillOpacity="0.22"/>

      {/* scrolled feet */}
      <path d="M112 436 C104 436 100 444 106 448 C110 451 116 447 113 443"/>
      <path d="M288 436 C296 436 300 444 294 448 C290 451 284 447 287 443"/>
      <path d="M120 436 V444 H280 V436" strokeWidth="0.9"/>

    </svg>
  )
}

/** Thin line — diamond — line divider. */
export function Ornament({ center }: { center?: boolean }) {
  return (
    <span className={`ornament${center ? ' ornament--center' : ''}`} aria-hidden="true">
      <i />
    </span>
  )
}
