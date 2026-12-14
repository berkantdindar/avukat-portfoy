/**
 * List column for tick boxes ("Ana sayfada göster"): "Evet" or "Hayır" instead of Payload's
 * plain true / false.
 */
export function YesNoCell({ cellData }: { cellData?: unknown }) {
  const yes = cellData === true
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: 999,
        fontSize: 12.5,
        fontWeight: 600,
        background: yes ? 'var(--theme-success-100)' : 'var(--theme-elevation-100)',
        color: yes ? 'var(--theme-success-800)' : 'var(--theme-elevation-600)',
      }}
    >
      {yes ? 'Evet' : 'Hayır'}
    </span>
  )
}
