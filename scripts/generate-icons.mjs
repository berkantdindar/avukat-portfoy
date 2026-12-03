// Writes the site's icon files from src/lib/favicon.ts: node scripts/generate-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const source = readFileSync(new URL('../src/lib/favicon.ts', import.meta.url), 'utf8')
// evaluate the string constants without a TypeScript toolchain
const body = source
  .replace(/^\s*\/\*\*[\s\S]*?\*\/\s*$/gm, '')
  .replace(/export const svgDataUri[\s\S]*$/, '')
  .replace(/export const /g, 'const ')
const { FAVICON_SVG, APP_ICON_SVG } = new Function(`${body}; return { FAVICON_SVG, APP_ICON_SVG }`)()

const out = (name) => new URL(`../public/${name}`, import.meta.url)
writeFileSync(out('icon.svg'), FAVICON_SVG)
await sharp(Buffer.from(FAVICON_SVG), { density: 400 }).resize(48, 48).png().toFile(out('icon.png').pathname.slice(1))
await sharp(Buffer.from(APP_ICON_SVG), { density: 600 }).resize(180, 180).png().toFile(out('apple-touch-icon.png').pathname.slice(1))
console.log('public/icon.svg, icon.png, apple-touch-icon.png')
