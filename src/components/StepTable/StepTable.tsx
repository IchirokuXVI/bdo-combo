import type { CooldownChange } from '../../data/dpsMethod.ts'
import { change, damagePercent, seconds, share, wholeNumber } from '../../data/format.ts'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './StepTable.module.scss'

/** One step of a combo, with what the page shows of it. Figures from the DPS method. */
export type ComboStep = {
  /** From 1. */
  number: number
  /** The skill's code. */
  skill: string
  name: string
  icon?: string
  /** What it is pressed with, such as "Shift + E" or "Quick slot". */
  press?: string
  /** The slot it lights in the layout, such as C16; none when the layout has no such slot. */
  slot?: string
  /** Every slot of the layout that holds its skill: all show its cooldown. */
  slots?: readonly string[]
  /** Its cooldown, seconds. */
  cooldown?: number
  /** The skill its cooldown is kept for: the whole one, for a part. */
  whole?: string
  /** What it does to cooldowns, its own and those of other skills. */
  cooldowns?: readonly CooldownChange[]
  /** Seconds from the combo's start. */
  start?: number
  /** Seconds it takes. */
  seconds?: number
  /** `%`. */
  damage?: number
  /** Of the combo's damage, 0 to 1. */
  share?: number
  /** Combo `%/s` so far, up to the end of this step. */
  comboDps?: number
  /** `comboDps` against the step before: 0.264 is +26.4%. None on step 1. */
  change?: number
}

export type StepTableProps = {
  steps: readonly ComboStep[]
  /** Index of the step being pressed, while playing. */
  current?: number
}

/**
 * The steps of a combo: the skill, what to press, when it starts, how long
 * it takes, its damage and the combo's DPS so far with its change from the
 * step before (mock 2). A column whose figures are missing is left out; with
 * damage and no DPS, each step's share is shown. On a phone: step, skill,
 * time and DPS so far (mock 16). It reads the figures given; it works out none.
 */
export function StepTable({ steps, current }: StepTableProps) {
  const timed = steps.every((step) => step.start !== undefined && step.seconds !== undefined)
  const damaged = steps.every((step) => step.damage !== undefined)
  const withDps = steps.every((step) => step.comboDps !== undefined)
  const withShare = damaged && !withDps

  return (
    <div className={styles.scroll}>
      <table className={`${styles.table} ${withDps ? styles.withDps : ''}`}>
        <thead>
          <tr>
            <th scope="col" className={styles.step}>
              Step
            </th>
            <th scope="col">Skill</th>
            <th scope="col" className={styles.press}>
              Press
            </th>
            {timed && (
              <th scope="col" className={`${styles.number} ${styles.starts}`}>
                Starts
              </th>
            )}
            {timed && (
              <th scope="col" className={styles.number}>
                Takes
              </th>
            )}
            {damaged && (
              <th scope="col" className={`${styles.number} ${styles.damage}`}>
                Damage
              </th>
            )}
            {withShare && (
              <th scope="col" className={styles.number}>
                Share
              </th>
            )}
            {withDps && (
              <th scope="col" className={styles.number}>
                <span className={styles.wide}>Combo DPS so far</span>
                <span className={styles.narrow}>DPS so far</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {steps.map((step, i) => (
            <tr key={step.number} aria-current={i === current ? 'step' : undefined}>
              <td className={styles.step}>{step.number}</td>
              <th scope="row" className={styles.skill}>
                <span className={styles.skillCell}>
                  <SkillIcon code={step.skill} src={step.icon} size="list" />
                  <span>
                    {step.name}
                    {step.press && <span className={styles.pressUnder}>{step.press}</span>}
                  </span>
                </span>
              </th>
              <td className={styles.press}>{step.press}</td>
              {timed && <td className={`${styles.number} ${styles.starts}`}>{seconds(step.start!)}</td>}
              {timed && <td className={styles.number}>{seconds(step.seconds!)}</td>}
              {damaged && (
                <td className={`${styles.number} ${styles.damage}`}>{damagePercent(step.damage!)}</td>
              )}
              {withShare && <td className={styles.number}>{share(step.share!)}</td>}
              {withDps && (
                <td className={styles.number}>
                  <span className={styles.dps}>
                    <span className={styles.change}>
                      {step.change !== undefined ? change(step.change) : ''}
                    </span>
                    <strong className={styles.dpsValue}>{wholeNumber(step.comboDps!)}</strong>
                  </span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
