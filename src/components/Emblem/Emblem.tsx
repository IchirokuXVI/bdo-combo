import styles from './Emblem.module.scss'

/** Drawn on a 28 by 28 grid, as in the approved screens. */
const SYMBOLS = {
  browse: 'M3 3H12V12H3ZM16 3H25V12H16ZM3 16H12V25H3ZM16 16H25V25H16Z',
  library: 'M3 4H9V24H3ZM11 7H17V24H11ZM19 8L24 7L27 23L22 24Z',
  builder: 'M2 7H10V21H2ZM18 7H26V21H18ZM10 14H18',
  skills: 'M3 5H14V10H3ZM9 12H21V17H9ZM15 19H25V24H15Z',
  designStandard: 'M4 4H24V10H4ZM4 14H13V24H4ZM17 14H24V24H17Z',
  layout: 'M2 5H26V23H2ZM6 9H11V14H6ZM17 9H22V14H17Z',
} as const

export type EmblemSymbol = keyof typeof SYMBOLS

export type EmblemProps =
  /**
   * A combo: the addresses of its first three different skills' icons, in
   * the order they are used. The first one goes in the middle.
   */
  | { skills: readonly [string, string, string]; symbol?: never }
  /** A page, or a layout with no combo: its symbol, with an ornament on each side. */
  | { symbol: EmblemSymbol; skills?: never }

/**
 * The three diamonds left of a page title. Only `PageHeader` places it. It
 * is decoration: the title says what the page is. To show a skill elsewhere,
 * use its icon, not an emblem.
 */
export function Emblem(props: EmblemProps) {
  const [first, second, third] = props.skills ?? []

  const side = (position: 'left' | 'right', icon?: string) => (
    <span className={`${styles.diamond} ${styles.side} ${styles[position]}`}>
      {icon ? (
        <img className={styles.icon} src={icon} alt="" />
      ) : (
        <span className={styles.ornament} />
      )}
    </span>
  )

  return (
    <span aria-hidden="true" className={styles.emblem}>
      {side('left', second)}
      {side('right', third)}
      <span className={`${styles.diamond} ${styles.middle}`}>
        {props.symbol ? (
          <svg className={styles.symbol} viewBox="0 0 28 28">
            <path d={SYMBOLS[props.symbol]} />
          </svg>
        ) : (
          <img className={styles.icon} src={first} alt="" />
        )}
      </span>
    </span>
  )
}
