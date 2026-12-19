import { useLayoutEffect, useRef, type ReactNode } from 'react'
import styles from './Dialog.module.scss'

/**
 * What `Dialog` and `WideDialog` share: the browser's own dialog over the
 * dimmed page. It opens when it is rendered, keeps the focus inside, closes
 * with Escape, and gives the focus back to the button that opened it. Pages
 * use those two, never this.
 */
export function Modal({
  labelledBy,
  onClose,
  children,
}: {
  /** The id of the title. */
  labelledBy: string
  onClose: () => void
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)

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
      aria-labelledby={labelledBy}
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
      {children}
    </dialog>
  )
}
