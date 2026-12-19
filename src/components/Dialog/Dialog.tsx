import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import styles from './Dialog.module.scss'

export type DialogProps = {
  /** What it asks, such as "Save combo". */
  title: string
  /** One line under the title, such as the name of the item. */
  details?: ReactNode
  /** Fields and messages. */
  children?: ReactNode
  /** What the main button does: "Save to Library", not "OK". */
  action: string
  /** Called by the main button, and by Enter in a text field. */
  onAction: () => void
  /** Called by Cancel and Escape. Take the dialog away then. */
  onClose: () => void
}

/**
 * A small dialog that asks something, over the dimmed page: a title, its
 * fields, then Cancel and the action (design standard, rule 4). Render it to
 * open it. It keeps the focus inside, and gives it back to the button that
 * opened it. For the layout over the whole window use `FullScreen`.
 */
export function Dialog({ title, details, children, action, onAction, onClose }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  // A layout effect: its clean-up runs while the dialog is still in the page.
  useLayoutEffect(() => {
    const element = dialog.current!
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    element.showModal()
    return () => {
      document.body.style.overflow = overflow
      // Closing it, rather than only taking it away, gives the focus back.
      element.close()
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        // A part inside that used Escape, such as an open list, keeps it.
        if (event.key !== 'Escape' || event.defaultPrevented) return
        event.preventDefault()
        event.stopPropagation()
        onClose()
      }}
      // The browser closed it itself, such as with Back on a phone.
      onClose={() => {
        if (!dialog.current?.open) onClose()
      }}
    >
      <form
        className={styles.panel}
        onSubmit={(event) => {
          event.preventDefault()
          onAction()
        }}
      >
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {details && <p className={styles.details}>{details}</p>}
        {children && <div className={styles.content}>{children}</div>}
        <div className={styles.buttons}>
          <Button kind="other" onClick={onClose}>
            Cancel
          </Button>
          <Button kind="main" type="submit">
            {action}
          </Button>
        </div>
      </form>
    </dialog>
  )
}
