import { Message } from '../Message/Message.tsx'

export type NotSavedReason = 'full' | 'off' | 'gone'

const HOW_TO_FIX: Record<NotSavedReason, string> = {
  full: 'The browser has no room left for this site. Remove a saved item, then try again.',
  off: 'The browser does not let this site keep data. Allow it in the browser settings, then try again.',
  gone: 'This item is no longer there. It may have been removed in another tab.',
}

export type NotSavedMessageProps = {
  /** `full`: no room left. `off`: the browser keeps nothing. `gone`: the item is not there any more. */
  reason: NotSavedReason
}

/** The `Message` in a dialog whose change the browser did not keep, and why. */
export function NotSavedMessage({ reason }: NotSavedMessageProps) {
  return (
    <Message kind="problem" title="Not saved">
      {HOW_TO_FIX[reason]}
    </Message>
  )
}
