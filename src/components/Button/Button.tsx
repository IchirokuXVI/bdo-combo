import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.scss'

type Native = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className' | 'style' | 'disabled' | 'aria-pressed' | 'children'
>

type Common = Native & {
  /** What the button does, in sentence case: "Save combo", not "OK". */
  children: ReactNode
}

export type ButtonProps =
  /** `main`: amber fill, at most one per page or dialog. `minor`: underlined text. */
  | (Common & { kind: 'main' | 'minor' })
  /** Outline. With `pressed`, a button that stays on: light fill and `aria-pressed`. */
  | (Common & { kind: 'other'; pressed?: boolean })
  /** Dashed outline and quiet text. It cannot be pressed. */
  | (Omit<Common, 'onClick'> & { kind: 'unavailable'; onClick?: never })

/**
 * A button of the design standard. Use it for every action on a page or in
 * a dialog. Use a link instead to go to another page, and `Tabs` to switch
 * between views of one page.
 */
export function Button(props: ButtonProps) {
  const { kind, type = 'button', children, ...rest } = props
  const { pressed, ...native } = rest as typeof rest & { pressed?: boolean }

  return (
    <button
      {...native}
      type={type}
      className={`${styles.button} ${styles[kind]}`}
      disabled={kind === 'unavailable'}
      aria-pressed={pressed}
    >
      {children}
    </button>
  )
}
