import { useEffect, useRef, type ReactNode } from 'react'
import styles from './FullScreen.module.scss'

export type FullScreenProps = {
  /** What it shows, for screen readers, such as the layout's name. */
  label: string
  /** A `LayoutView`. It is kept 16:9 and as large as fits, with black bars around it. */
  view: ReactNode
  /** A `PlayBar` with `onClose`. */
  bar: ReactNode
  /** Called on Escape; the bar's Close calls it too. */
  onClose: () => void
}

/**
 * The layout over the whole window, inside the app (not the browser's full
 * screen mode): the layout with black bars, its controls under it (mocks 23
 * and 26). Escape closes it, and the focus goes back to what opened it. On a
 * phone it is the only way to see the layout (decision 0013, point 9).
 */
export function FullScreen({ label, view, bar, onClose }: FullScreenProps) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    box.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      opener?.focus()
    }
  }, [])

  return (
    <div
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      className={styles.fullScreen}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          onClose()
        }
      }}
    >
      <div className={styles.stage}>
        <div className={styles.fit}>{view}</div>
      </div>
      {bar}
    </div>
  )
}
