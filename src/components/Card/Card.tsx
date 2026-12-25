import type { ReactNode } from 'react'
import { InfoPoint } from '../InfoPoint/InfoPoint.tsx'
import styles from './Card.module.scss'

export type CardNumber = {
  /** The number as shown, such as "108,286" or "9.34 s". */
  value: string
  /** What it counts, such as "DPS (%/s)" or "Skills". */
  label: string
  /** The label in full for screen readers, when `label` is cut short: "Attack speed needed". */
  fullLabel?: string
  /** A problem with it: a warning icon beside it, named `label`, with these details. */
  warning?: { label: string; title: string; lines: readonly string[] }
}

export type CardProps = {
  /** The combo's or layout's name. Cut with dots when too long. */
  name: string
  /** The line under the name, such as "Ninja, Succession. Combo with 1 layout". */
  details: string
  /** A `LayoutMiniature`. */
  picture: ReactNode
  /** Who uses a saved item: "For Sample Ninja A" or "No character". */
  characters?: string
  /** Why something cannot be done with it, then how to fix it (mock 32). */
  problem?: { what: string; fix: string }
  /** The numbers at the bottom, in order. */
  numbers?: readonly CardNumber[]
  /** The card's buttons, such as Save. */
  actions?: ReactNode
  /**
   * `beside`: right of the numbers, for one or two short buttons. Nothing on
   * the card wraps, so every card in a grid has the same size (mock 137).
   * `under`: on a line of their own, for more or longer ones.
   */
  buttons?: 'beside' | 'under'
  /** The page the card opens, from its picture ("Open <name>") and its name. */
  href?: string
  /**
   * `tile`: the picture on top, for a grid of cards. `row`: the picture at the
   * left and the buttons at the right, as in the Library; on a phone, a tile.
   */
  arrangement?: 'tile' | 'row'
  /** The one on the page now, in a list to change it: an amber outline. */
  current?: boolean
}

/**
 * One combo or layout in a list, as on Browse and in the Library: its layout
 * miniature, name, class line, characters, numbers and buttons. The numbers come from outside, so combo
 * and layout cards use the same part. Its picture and its name are links to
 * the item's page, so it opens with the keys and in a new tab too.
 */
export function Card({
  name,
  details,
  picture,
  characters,
  problem,
  numbers = [],
  actions,
  buttons = 'under',
  href,
  arrangement = 'tile',
  current = false,
}: CardProps) {
  return (
    <article
      className={[
        styles.card,
        styles[buttons],
        arrangement === 'row' && styles.row,
        current && styles.current,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {href ? (
        <a className={styles.open} href={href}>
          <span className={styles.readerOnly}>Open {name}</span>
          <span aria-hidden="true">{picture}</span>
        </a>
      ) : (
        picture
      )}
      <div className={styles.body}>
        <div className={styles.text}>
          <h2 className={styles.name}>
            {href ? (
              <a className={styles.nameLink} href={href}>
                {name}
              </a>
            ) : (
              name
            )}
          </h2>
          <p className={styles.details}>{details}</p>
          {characters && <p className={styles.characters}>{characters}</p>}
          {problem && (
            <p className={styles.problem}>
              <strong>{problem.what}</strong> {problem.fix}
            </p>
          )}
        </div>
        <div className={styles.bottom}>
          {numbers.length > 0 && (
            <dl className={styles.numbers}>
              {numbers.map((number) => (
                <div key={number.label} className={styles.number}>
                  <dt className={styles.numberLabel}>
                    {number.fullLabel ? (
                      <>
                        <span className={styles.readerOnly}>{number.fullLabel}</span>
                        <span aria-hidden="true">{number.label}</span>
                      </>
                    ) : (
                      number.label
                    )}
                  </dt>
                  <dd className={styles.numberValue}>
                    {number.warning ? (
                      <InfoPoint kind="warning" {...number.warning}>
                        {number.value}
                      </InfoPoint>
                    ) : (
                      number.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>
    </article>
  )
}
