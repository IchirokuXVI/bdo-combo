import { Button } from '../Button/Button.tsx'
import { Message } from '../Message/Message.tsx'

export type Difference = { fromFolder: number; toFolder: number; replaced: number }

export type DifferenceMessageProps = {
  /** How many items came from the folder, went to it, and were replaced. */
  difference: Difference
  onOpenBackups: () => void
  onClose: () => void
}

/**
 * The `Message` after the game's folder and the browser differed and were made
 * the same (mock 41). It stays until the user closes it.
 */
export function DifferenceMessage({ difference, onOpenBackups, onClose }: DifferenceMessageProps) {
  const { fromFolder, toFolder, replaced } = difference
  const one = replaced === 1
  return (
    <Message
      kind="information"
      title="The folder and this browser differed. Now they match."
      action={
        <>
          <Button kind="minor" onClick={onOpenBackups}>
            Open Backups
          </Button>
          <Button kind="minor" onClick={onClose}>
            Close
          </Button>
        </>
      }
    >
      {fromFolder} {fromFolder === 1 ? 'item' : 'items'} came from the folder and {toFolder} went to
      it.
      {replaced > 0 &&
        ` ${replaced} older ${one ? 'version was' : 'versions were'} replaced and ${one ? 'is' : 'are'} kept in Backups.`}
    </Message>
  )
}
