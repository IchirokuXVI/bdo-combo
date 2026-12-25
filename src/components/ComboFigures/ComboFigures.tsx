import { damagePercent, seconds, wholeNumber } from '../../data/format.ts'
import { Message } from '../Message/Message.tsx'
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

type Shown = { value: string; label: string }

// Today's row, for a caller that gives nothing of the parameters.
function plainFigures(figures: Figures): Shown[] {
  const shown: Shown[] = []
  if (figures.dps !== undefined) {
    shown.push({ value: wholeNumber(figures.dps), label: 'DPS, in skill damage % per second' })
  }
  if (figures.duration !== undefined) {
    shown.push({ value: seconds(figures.duration), label: 'Duration' })
  }
  if (figures.damage !== undefined) {
    shown.push(totalDamage(figures.damage, figures.timed))
  }
  shown.push(skills(figures) ?? { value: String(figures.skills), label: 'Skills' })
  return shown
}

// The row of mocks 98 and 112. A loop is one with a first pass.
function parameterFigures(figures: Figures): Shown[] {
  const loop = figures.firstPassDps !== undefined
  const shown: Shown[] = []
  if (figures.dps !== undefined) {
    shown.push({
      value: wholeNumber(figures.dps),
      label: loop ? 'DPS (%/s), repeating' : 'DPS (%/s)',
    })
  }
  if (figures.firstPassDps !== undefined) {
    shown.push({ value: wholeNumber(figures.firstPassDps), label: 'DPS (%/s), first pass' })
  }
  if (figures.damagePerSecond !== undefined) {
    shown.push({ value: wholeNumber(figures.damagePerSecond), label: 'Damage per second' })
  }
  if (figures.passDamage !== undefined) {
    shown.push({ value: wholeNumber(figures.passDamage), label: 'Damage of one pass' })
  }
  if (figures.duration !== undefined) {
    shown.push({
      value: seconds(figures.duration),
      label: loop ? 'Duration, repeating' : 'Duration',
    })
  }
  if (figures.attackSpeed !== undefined) {
    shown.push({ value: figures.attackSpeed, label: 'Attack speed needed' })
  }
  // With no DPS the total is all there is to show (dps-method.md, "What is shown when data is missing").
  if (figures.dps === undefined && figures.damage !== undefined) {
    shown.push(totalDamage(figures.damage, figures.timed))
  }
  const counted = skills(figures)
  if (counted) shown.push(counted)
  return shown
}

function totalDamage(damage: number, timed: boolean): Shown {
  return {
    value: damagePercent(damage),
    label: timed ? 'Total damage' : 'Total damage, without buffs',
  }
}

// "3 of 10", when the combo breaks before its end.
function skills(figures: Figures): Shown | undefined {
  if (figures.counted === undefined || figures.counted >= figures.skills) return undefined
  return { value: `${figures.counted} of ${figures.skills}`, label: 'Skills counted' }
}

/**
 * A combo's figures in one row, the main number first. A missing figure is
 * left out (dps-method.md, "What is shown when data is missing"). Cards show
 * their figures with `Card`'s numbers.
 *
 * Given nothing of the parameters, it shows DPS, duration, total damage and
 * skills. Given `line`, `speed`, or one of `attackSpeed`, `damagePerSecond`,
 * `passDamage` and `firstPassDps`, it shows the row of mocks 98 and 112:
 * "DPS (%/s)", the damage when there is one, duration and the attack speed
 * needed; for a loop the repeating pass, then the first. Under the row come
 * the line and, when the user's attack speed does not fit, the message.
 */
export function ComboFigures({ figures, line, speed }: ComboFiguresProps) {
  const withParameters =
    line !== undefined ||
    speed !== undefined ||
    figures.attackSpeed !== undefined ||
    figures.damagePerSecond !== undefined ||
    figures.passDamage !== undefined ||
    figures.firstPassDps !== undefined
  const shown = withParameters ? parameterFigures(figures) : plainFigures(figures)

  const row = (
    <dl className={withParameters ? `${styles.figures} ${styles.close}` : styles.figures}>
      {shown.map((figure, i) => (
        <div key={figure.label} className={styles.figure}>
          <dt className={styles.label}>{figure.label}</dt>
          <dd className={i === 0 ? styles.main : styles.value}>{figure.value}</dd>
        </div>
      ))}
    </dl>
  )
  if (!line && !speed) return row

  return (
    <div>
      {row}
      {line && <p className={styles.line}>{line}</p>}
      {speed && (
        <div className={styles.speed}>
          <Message kind="information" title={speed.what}>
            {speed.detail}
          </Message>
        </div>
      )}
    </div>
  )
}
