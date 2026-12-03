/* Minimal Lexical rich-text builders for seed and content scripts. */

const FORMAT_BOLD = 1

export const text = (value: string, bold = false) => ({
  type: 'text',
  text: value,
  format: bold ? FORMAT_BOLD : 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
const block = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

export const p = (value: string) => ({ ...block, type: 'paragraph', textFormat: 0, children: [text(value)] })
export const h = (tag: 'h2' | 'h3', value: string) => ({ ...block, type: 'heading', tag, children: [text(value)] })

/** Bullet list; an item given as [label, rest] renders the label in bold. */
export const ul = (items: (string | [string, string])[]) => ({
  ...block,
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  children: items.map((item, i) => ({
    ...block,
    type: 'listitem',
    value: i + 1,
    children: typeof item === 'string' ? [text(item)] : [text(item[0], true), text(item[1])],
  })),
})
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const doc = (...children: object[]) => ({ root: { ...block, type: 'root', children } }) as any
