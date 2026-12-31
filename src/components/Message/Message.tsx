import { InfoIcon, WarningIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import styles from './Message.module.scss'

export type MessageProps = {
  /** `problem`: something went wrong; screen readers say it at once. */
  kind: 'information' | 'problem'
  /** What happened, such as "Not saved". */
  title: ReactNode
  /** How to fix it, or what it means. */
  children?: ReactNode
  /** A `Button` that fixes it. */
  action?: ReactNode
  /**
   * How much it stands out. `quiet`: something to know, not a change.
   * `marked`: a view of the page that is on now. Default `plain`.
   */
  outline?: 'plain' | 'quiet' | 'marked'
}

/**
 * Says that something happened: what in bold, then how to fix it. Put it
 * where the user is looking, such as in the dialog that failed. An empty list
 * is not a message: the page says it in place of the list.
 */
export function Message({ kind, title, children, action, outline = 'plain' }: MessageProps) {
  const Icon = kind === 'problem' ? WarningIcon : InfoIcon
  return (
    <div className={`${styles.message} ${styles[outline]}`} role={kind === 'problem' ? 'alert' : 'status'}>
      <Icon className={styles.icon} weight="bold" aria-hidden />
      <div className={styles.text}>
        <strong className={styles.title}>{title}</strong>
        {children && <div>{children}</div>}
      </div>
      {action}
    </div>
  )
}
