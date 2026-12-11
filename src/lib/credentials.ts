import type { SiteSetting } from '@/payload-types'

type Labels = { registrationNo: string; tbbRegistrationNo: string }

/**
 * "Bursa Barosu Sicil No: 6077", "Türkiye Barolar Birliği Sicil No: 183307" — whatever of it is
 * filled in. Shown in the footer and on the about page.
 */
export const credentialParts = (
  s: Pick<SiteSetting, 'bar' | 'registrationNo' | 'tbbRegistrationNo'>,
  labels: Labels,
): string[] => {
  const bar = s.registrationNo
    ? [s.bar, `${labels.registrationNo}: ${s.registrationNo}`].filter(Boolean).join(' ')
    : s.bar
  const tbb = s.tbbRegistrationNo ? `${labels.tbbRegistrationNo}: ${s.tbbRegistrationNo}` : null
  return [bar, tbb].filter((part): part is string => Boolean(part))
}
