import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'

type Props = {
  data: SerializedEditorState | null | undefined | Record<string, unknown>
  className?: string
}

export function RichText({ data, className = 'prose' }: Props) {
  if (!data) return null
  return <LexicalRichText data={data as SerializedEditorState} className={className} />
}
