import { damagePercent, seconds, wholeNumber } from '../../data/format.ts'
import styles from './ComboFigures.module.scss'

/** A combo's figures from the DPS method; a figure is missing when its data is. */
export type Figures = {
  /** `%/s`. */
  dps?: number
  /** Seconds. */
  duration?: number
  /** Total damage, `%`. */
  damage?: number
  /** Whether the damage counts the buffs, which needs every step's time. */
  timed: boolean
  /** Steps of the combo. */
  skills: number
  /**
   * Steps counted for the figures, when the combo breaks before its end:
   * the grey steps of the combo builder are not counted (mock 21).
   */
  counted?: number
  /** Damage a second, in hit points: only when the user gave both AP and monster (decision 0058, point 11). */
  damagePerSecond?: number
  /** Damage of one pass, in hit points, with `damagePerSecond`. */
  passDamage?: number
  /** "Attack speed needed", as shown: "42% to 72%", "Up to 50%" or "Any". */
  attackSpeed?: string
  /** For a loop: `%/s` of the first pass, shown after the repeating one. */
  firstPassDps?: number
}

export type ComboFiguresProps = {
  figures: Figures
  /** The line under the figures: "Hermesia Castle, 2,213 AP" or "Monster with 1,900 DP, 2,213 AP". */
  line?: string
  /**
   * The user's attack speed does not fit (mock 112): "Too fast for this
   * combo." and the sentence after it.
   */
  speed?: { what: string; detail: string }
}

/**
 * A combo's figures in one row: DPS as the main number, then duration, total
 * damage and skills, or "3 of 10" skills counted when the combo breaks.
 * A missing figure is left out, and the first one there is the main number (dps-method.md, "What is shown when data is missing").
 * Damage with no times is the plain sum of the skills and says so. Cards
 * show their figures with `Card`'s numbers.
 */
export function ComboFigures({ figures }: ComboFiguresProps) {
  const shown: { value: string; label: string }[] = []
  if (figures.dps !== undefined) {
    shown.push({ value: wholeNumber(figures.dps), label: 'DPS, in skill damage % per second' })
  }
  if (figures.duration !== undefined) {
    shown.push({ value: seconds(figures.duration), label: 'Duration' })
  }
  if (figures.damage !== undefined) {
    shown.push({
      value: damagePercent(figures.damage),
      label: figures.timed ? 'Total damage' : 'Total damage, without buffs',
    })
  }
  if (figures.counted !== undefined && figures.counted < figures.skills) {
    shown.push({ value: `${figures.counted} of ${figures.skills}`, label: 'Skills counted' })
  } else {
    shown.push({ value: String(figures.skills), label: 'Skills' })
  }

  return (
    <dl className={styles.figures}>
      {shown.map((figure, i) => (
        <div key={figure.label} className={styles.figure}>
          <dt className={styles.label}>{figure.label}</dt>
          <dd className={i === 0 ? styles.main : styles.value}>{figure.value}</dd>
        </div>
      ))}
    </dl>
  )
}
