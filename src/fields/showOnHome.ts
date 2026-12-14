import type { CheckboxField } from 'payload'

/**
 * "Ana sayfada göster" tick box. Ticked items are shown on the home page first; when none (or too
 * few) are ticked, the home page fills the section by its own rules (see src/app/(frontend)/[locale]/page.tsx).
 */
export const showOnHome = (description: string): CheckboxField => ({
  name: 'showOnHome',
  type: 'checkbox',
  label: 'Ana sayfada göster',
  defaultValue: false,
  index: true,
  admin: {
    position: 'sidebar',
    description,
    // list column shows Evet / Hayır instead of true / false
    components: { Cell: '/components/admin/YesNoCell#YesNoCell' },
  },
})
