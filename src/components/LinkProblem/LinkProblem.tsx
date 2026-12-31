import type { ReadLink } from '../../data/shareLink.ts'
import { Button } from '../Button/Button.tsx'
import { Message } from '../Message/Message.tsx'

export type LinkProblemProps = {
  /** `newer`: a newer version of the app made the link. `damaged`: it cannot be read. */
  reason: Extract<ReadLink, { ok: false }>['reason']
  onBrowse: () => void
}

const TEXTS = {
  damaged: {
    title: 'This link is not complete',
    text: 'Part of it was lost when it was copied. Ask for it again.',
  },
  newer: {
    title: 'This link needs a newer version of the app',
    text: 'Reload the page, then open the link again.',
  },
} as const

/** In place of the page of a shared link that cannot be read (screen 190). */
export function LinkProblem({ reason, onBrowse }: LinkProblemProps) {
  const { title, text } = TEXTS[reason]
  return (
    <Message
      kind="problem"
      title={title}
      action={
        <Button kind="other" onClick={onBrowse}>
          Go to Browse
        </Button>
      }
    >
      {text}
    </Message>
  )
}
