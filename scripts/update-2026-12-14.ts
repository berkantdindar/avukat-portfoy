/**
 * 14 Aralık 2026: çalışma saatleri Pazartesi – Cumartesi 09:00 – 19:00 oldu (avukatın isteği).
 * Yalnızca eski değer ("Hafta içi 09:00 – 18:00") duruyorsa değiştirir; panelde başka bir şey
 * yazılmışsa dokunmaz. Tekrar çalıştırmak bir şey değiştirmez.
 *
 * Çalıştırma: npx payload run scripts/update-2026-12-14.ts
 */
import { getPayload } from 'payload'

import config from '../src/payload.config'

const CHANGES = {
  tr: { from: 'Hafta içi 09:00 – 18:00', to: 'Pazartesi – Cumartesi 09:00 – 19:00' },
  en: { from: 'Weekdays 09:00 – 18:00', to: 'Monday – Saturday 09:00 – 19:00' },
} as const

const payload = await getPayload({ config })

for (const [locale, { from, to }] of Object.entries(CHANGES) as [keyof typeof CHANGES, { from: string; to: string }][]) {
  const settings = await payload.findGlobal({ slug: 'site-settings', locale, depth: 0 })
  if (settings.workingHours === from) {
    await payload.updateGlobal({ slug: 'site-settings', locale, data: { workingHours: to }, depth: 0 })
    payload.logger.info(`${locale}: çalışma saatleri "${to}" oldu.`)
  } else {
    payload.logger.info(`${locale}: değiştirilmedi (şu an "${settings.workingHours ?? ''}").`)
  }
}

const panelUrl = process.env.LIVE_PANEL_URL
const secret = process.env.REVALIDATE_SECRET
if (panelUrl && secret) {
  const res = await fetch(new URL('/api/revalidate-site', panelUrl), {
    method: 'POST',
    headers: { 'x-revalidate-secret': secret },
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null)
  payload.logger.info(res?.ok ? 'Canlı sitenin önbelleği temizlendi.' : 'Önbellek temizlenemedi; en geç bir saat içinde görünür.')
}

process.exit(0)
