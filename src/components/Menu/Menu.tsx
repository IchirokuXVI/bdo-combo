import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Toggle } from '../Toggle/Toggle.tsx'
import styles from './Menu.module.scss'

export type MenuItem =
  /** An option that turns on and off, as a toggle switch. */
  | {
      kind: 'toggle'
      label: string
      checked: boolean
      onChange?: (checked: boolean) => void
      /** Shown, but cannot be used yet. */
      unavailable?: boolean
    }
  /** An option that does something once. */
  | { kind: 'action'; label: string; onSelect?: () => void; unavailable?: boolean }

export type MenuProps = {
  /** What the button opens, for screen readers, such as "Layout options". */
  label: string
  /** What the button shows, such as an icon. */
  button: ReactNode
  /**
   * `icon`: a square outlined button. `main`: the page's main button, with an
   * icon and the same text as `label`.
   */
  look?: 'icon' | 'main'
  items: readonly MenuItem[]
}

/**
 * A button that opens a raised box of options under it, such as the layout
 * options, or Create new in the Library. Escape, a press outside or the button again closes it. Options
 * that turn on and off are toggle switches (decision 0013). Use a
 * `SelectField` to pick one value from a list.
 */
export function Menu({ label, button, look = 'icon', items }: MenuProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  return (
    <div
      ref={root}
      className={styles.menu}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation()
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        className={`${styles.button} ${look === 'main' ? styles.main : ''}`}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
      >
        {button}
      </button>
      {open && (
        <ul id={id} className={`${styles.box} ${look === 'main' ? styles.underMain : ''}`} aria-label={label}>
          {items.map((item) => (
            <li key={item.label} className={styles.row}>
              {item.kind === 'toggle' ? (
                <Toggle
                  label={item.label}
                  checked={item.checked}
                  unavailable={item.unavailable}
                  onChange={(checked) => item.onChange?.(checked)}
                />
              ) : (
                <button
                  type="button"
                  className={styles.action}
                  disabled={item.unavailable}
                  onClick={() => {
                    item.onSelect?.()
                    setOpen(false)
                  }}
                >
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
