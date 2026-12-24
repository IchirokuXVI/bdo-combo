import type { SourceText } from '../../data/ourChanges.ts'

/** Where a correction comes from: patch notes are a link, a test is words. */
export function SourceLink({ source }: { source: SourceText }) {
  if (!source.href) return source.text
  return (
    <a href={source.href} target="_blank" rel="noreferrer">
      {source.text}
    </a>
  )
}
