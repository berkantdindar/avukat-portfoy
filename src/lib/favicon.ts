/**
 * Brand icon: gold scales in a gold ring on navy. One source for the site and the panel.
 * The site serves files generated from it (public/icon.svg, icon.png, apple-touch-icon.png —
 * regenerate with `node scripts/generate-icons.mjs` after a change); the panel inlines it.
 */

const SCALES =
  '<g fill="none" stroke="#d4b984" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M12 3v18"/><path d="m19 8 3 8a5 5 0 0 1-6 0zV7"/>' +
  '<path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"/><path d="m5 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M7 21h10"/></g>'

/** Round icon for browser tabs. */
export const FAVICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
  '<circle cx="16" cy="16" r="15.5" fill="#0b1a2e"/>' +
  '<circle cx="16" cy="16" r="14" fill="none" stroke="#b8955a" stroke-width="1"/>' +
  `<g transform="translate(7 7) scale(0.75)">${SCALES}</g></svg>`

/** Square variant for home-screen icons (iOS rounds the corners itself). */
export const APP_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
  '<rect width="32" height="32" fill="#0b1a2e"/>' +
  '<circle cx="16" cy="16" r="11.5" fill="none" stroke="#b8955a" stroke-width="0.8"/>' +
  '<circle cx="16" cy="16" r="10.6" fill="none" stroke="#b8955a" stroke-opacity="0.45" stroke-width="0.5"/>' +
  `<g transform="translate(9.5 9.5) scale(0.5417)">${SCALES}</g></svg>`

export const svgDataUri = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`
