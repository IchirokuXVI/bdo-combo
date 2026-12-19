import { useId, type ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import styles from '../Dialog/Dialog.module.scss'
import { Modal } from '../Dialog/Modal.tsx'

export type WideDialogProps = {
  /** What it lists, such as "Characters". */
  title: string
  children: ReactNode
  /** Called by Close and Escape. Take the dialog away then. */
  onClose: () => void
}

/**
 * A wide dialog to look through something, over the dimmed page: a title,
 * Close at the top right, then its content (design standard, rule 4). Render
 * it to open it. To ask one thing use a `Dialog`.
 */
export function WideDialog({ title, children, onClose }: WideDialogProps) {
  const titleId = useId()
  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <div className={`${styles.panel} ${styles.wide}`}>
        <div className={styles.heading}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <Button kind="other" onClick={onClose}>
            Close
          </Button>
        </div>
        {children}
      </div>
    </Modal>
  )
}
