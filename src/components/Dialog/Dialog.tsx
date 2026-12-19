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
 * opened it. To browse a list use a `WideDialog`; for the layout over the whole
 * window, `FullScreen`.
 */
export function Dialog({ title, details, children, action, onAction, onClose }: DialogProps) {
  const titleId = useId()

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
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
    </Modal>
  )
}
