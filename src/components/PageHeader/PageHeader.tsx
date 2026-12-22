import type { ReactNode } from 'react'
import styles from './PageHeader.module.scss'

export type PageHeaderProps = {
  /** The page's name. Cut with dots when too long; on a phone it wraps. */
  title: string
  /** An `Emblem`: the combo's skills, or the page's own symbol. */
  emblem: ReactNode
  /** The page's buttons, right of the title. At most one main button. */
  actions?: ReactNode
  /** A minor button or link back to where the user came from. */
  back?: ReactNode
  /** One line of text under the title line, such as help or what the page holds. */
  details?: ReactNode
  /**
   * Fields under the title line, such as the combo builder's Class. On a
   * phone they share one panel with the actions: the fields, then the
   * actions in two columns, the last one across both (mock 68).
   */
  fields?: ReactNode
}

/**
 * The top of every page, under the `Navbar`: emblem, title and the title
 * line, the page's actions above the line, a way back and the details under
 * it. It knows no page; each page passes its own parts. The full screen view
 * has no header.
 */
export function PageHeader({
  title,
  emblem,
  actions,
  back,
  details,
  fields,
}: PageHeaderProps) {
  return (
    <div className={styles.band}>
      <div className={styles.header}>
        <div className={styles.emblem}>{emblem}</div>
        <h1 className={styles.title}>{title}</h1>
        {fields ? (
          <div className={styles.panel}>
            <div className={styles.fields}>{fields}</div>
            {actions && <div className={`${styles.actions} ${styles.panelActions}`}>{actions}</div>}
          </div>
        ) : (
          actions && <div className={styles.actions}>{actions}</div>
        )}
        <div aria-hidden="true" className={styles.line} />
        {(back || details) && (
          <div className={styles.under}>
            {back}
            {back && details && <span aria-hidden="true" className={styles.separator} />}
            {details && <span className={styles.details}>{details}</span>}
          </div>
        )}
      </div>
    </div>
  )
}
