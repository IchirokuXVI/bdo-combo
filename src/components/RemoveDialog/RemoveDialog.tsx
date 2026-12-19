import { useState } from 'react'
import { Dialog } from '../Dialog/Dialog.tsx'
import { NotSavedMessage, type NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'

export type RemoveDialogProps = {
  /** The name of the item to remove. */
  name: string
  /** What stays, such as "Its layouts stay in the Library." */
  stays: string
  /** Removes it, and returns why it could not. It closes when it could. */
  onRemove: () => NotSavedReason | undefined
  onClose: () => void
}

/** Asks before a saved item is removed, and says what stays. */
export function RemoveDialog({ name, stays, onRemove, onClose }: RemoveDialogProps) {
  const [reason, setReason] = useState<NotSavedReason>()
  return (
    <Dialog
      title={`Remove ${name}?`}
      details={stays}
      action="Remove"
      onAction={() => {
        const refused = onRemove()
        setReason(refused)
        if (!refused) onClose()
      }}
      onClose={onClose}
    >
      {reason && <NotSavedMessage reason={reason} />}
    </Dialog>
  )
}
