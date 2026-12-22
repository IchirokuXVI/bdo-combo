import { useId, type ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import styles from './Dialog.module.scss'
import { Modal } from './Modal.tsx'

export type DialogProps = {
  /** What it asks, such as "Save combo". */
  title: string
  /** One line under the title, such as the name of the item. */
  details?: ReactNode
  /** Fields and messages. */
  children?: ReactNode
  /**
   * What the main button does: "Save to Library", not "OK". None for a dialog
   * whose work is done and that can only be closed: then give `cancel`.
   */
  action?: string
  /** There is nothing to do yet: the main button cannot be pressed. */
  actionUnavailable?: boolean
  /** A `Button` at the left of the bottom row, such as "Not set". */
  otherAction?: ReactNode
  /** What the other button says, when "Cancel" would be wrong: "Close" once the action is done. */
  cancel?: string
  /** As wide as a `WideDialog`, for a question that needs the room, such as a keyboard. */
  wide?: boolean
  /** Called by the main button, and by Enter in a text field. */
  onAction?: () => void
  /** Called by Cancel and Escape. Take the dialog away then. */
  onClose: () => void
}

/**
 * A small dialog that asks something, over the dimmed page: a title, its
 * fields, then Cancel and the action (design standard, rule 4). `wide` is for
 * a question that needs the room. Render it to open it. It keeps the focus
 * inside, and gives it back to the button that opened it. To browse a list use
 * a `WideDialog`; for the layout over the whole window, `FullScreen`.
 */
export function Dialog({
  title,
  details,
  children,
  action,
  actionUnavailable,
  otherAction,
  cancel = 'Cancel',
  wide,
  onAction,
  onClose,
}: DialogProps) {
  const titleId = useId()

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <form
        className={wide ? `${styles.panel} ${styles.wide}` : styles.panel}
        onSubmit={(event) => {
          event.preventDefault()
          if (action && !actionUnavailable) onAction?.()
        }}
      >
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {details && <p className={styles.details}>{details}</p>}
        {children && <div className={styles.content}>{children}</div>}
        <div className={styles.buttons}>
          {otherAction && <span className={styles.otherAction}>{otherAction}</span>}
          <Button kind="other" onClick={onClose}>
            {cancel}
          </Button>
          {action &&
            (actionUnavailable ? (
              <span className={styles.unavailableAction}>
                <Button kind="unavailable">{action}</Button>
              </span>
            ) : (
              <Button kind="main" type="submit">
                {action}
              </Button>
            ))}
        </div>
      </form>
    </Modal>
  )
}
