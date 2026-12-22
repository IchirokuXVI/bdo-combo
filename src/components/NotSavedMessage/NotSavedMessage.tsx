import { Message } from '../Message/Message.tsx'

export type NotSavedReason = 'full' | 'off' | 'gone' | 'broken'

const HOW_TO_FIX: Record<NotSavedReason, string> = {
  full: 'The browser has no room left for this site. Remove a saved item, then try again.',
  off: 'The browser does not let this site keep data. Allow it in the browser settings, then try again.',
  gone: 'This item is no longer there. It may have been removed in another tab.',
  broken: 'This combo cannot be saved as it is now: it is empty, has skills that are not counted, or is a loop that cannot start again.',
}

export type NotSavedMessageProps = {
  /**
   * `full`: no room left. `off`: the browser keeps nothing. `gone`: the item
   * is not there any more. `broken`: a combo the combo builder cannot save.
   */
  reason: NotSavedReason
}

/** The `Message` in a dialog, or on a page, whose change was not saved, and why. */
export function NotSavedMessage({ reason }: NotSavedMessageProps) {
  return (
    <Message kind="problem" title="Not saved">
      {HOW_TO_FIX[reason]}
    </Message>
  )
}
