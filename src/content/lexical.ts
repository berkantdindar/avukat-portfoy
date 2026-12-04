/* Minimal Lexical rich-text builders for seed and content scripts. */

const FORMAT_BOLD = 1
const FORMAT_ITALIC = 2

export const text = (value: string, bold = false) => ({
  type: 'text',
  text: value,
  format: bold ? FORMAT_BOLD : 0,
  detail: 0,
  mode: 'normal',
  style: '',
  version: 1,
})
/** Italic text run. */
export const em = (value: string) => ({ ...text(value), format: FORMAT_ITALIC })
/** Bold text run. */
export const b = (value: string) => text(value, true)
/** Bold italic text run, used for quoted statute text. */
export const bem = (value: string) => ({ ...text(value), format: FORMAT_BOLD | FORMAT_ITALIC })
const block = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

/** External link opening in a new tab; the label defaults to the address. */
export const link = (url: string, label = url) => ({
  ...block,
  type: 'link',
  version: 3,
  fields: { linkType: 'custom', url, newTab: true },
  children: [text(label)],
})

export const p = (value: string) => ({ ...block, type: 'paragraph', textFormat: 0, children: [text(value)] })
/** Paragraph made of mixed runs (text, em, link). */
export const pr = (...children: object[]) => ({ ...block, type: 'paragraph', textFormat: 0, children })
export const h = (tag: 'h2' | 'h3' | 'h4', value: string) => ({ ...block, type: 'heading', tag, children: [text(value)] })

const list = (items: object[][], numbered = false) => ({
  ...block,
  type: 'list',
  listType: numbered ? 'number' : 'bullet',
  tag: numbered ? 'ol' : 'ul',
  start: 1,
  children: items.map((children, i) => ({ ...block, type: 'listitem', value: i + 1, children })),
})

/** Bullet list; an item given as [label, rest] renders the label in bold. */
export const ul = (items: (string | [string, string])[]) =>
  list(items.map((item) => (typeof item === 'string' ? [text(item)] : [text(item[0], true), text(item[1])])))

/** Bullet list whose items are made of mixed runs (text, em, link). */
export const ulRich = (items: object[][]) => list(items)

/** Numbered list of plain items. */
export const ol = (items: string[]) => list(items.map((item) => [text(item)]), true)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const doc = (...children: object[]) => ({ root: { ...block, type: 'root', children } }) as any
