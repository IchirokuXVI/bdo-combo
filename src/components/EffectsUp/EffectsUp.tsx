import styles from './EffectsUp.module.scss'

/** One effect of the class's skills.json, and whether it is up at the start. */
export type EffectUp = {
  /** The effect's code in skills.json, such as `AP`. */
  code: string
  /** "Melee AP +20". */
  name: string
  /** What it gives, when the name does not say it: "Monster DP −20". */
  gives?: string
  up: boolean
  /** Seconds left at the start, as typed. */
  seconds: string
}

export type EffectsUpProps = {
  effects: readonly EffectUp[]
  /** Called with the effect's code and its new state. */
  onChange: (code: string, up: boolean, seconds: string) => void
  /** While Loop is on: each pass starts with what the pass before left up. */
  unavailable?: boolean
}

/**
 * "Already up when the combo starts" in the combo builder: a tick box for
 * each effect, and the seconds it has left beside a ticked one (mock 5).
 * "Not available" while Loop is on (decision 0039). Use `TickRows` to pick
 * from a list with nothing beside each option.
 */
export function EffectsUp({ effects, onChange, unavailable = false }: EffectsUpProps) {
  return (
    <fieldset className={styles.group} disabled={unavailable}>
      <legend className={styles.legend}>Already up when the combo starts</legend>
      {unavailable && (
        <p className={styles.note}>
          Not available while Loop is on: each pass starts with what the pass before left up.
        </p>
      )}
      {effects.map((effect) => (
        <div key={effect.code} className={styles.row}>
          <label className={styles.tick}>
            <input
              type="checkbox"
              className={styles.box}
              checked={effect.up && !unavailable}
              onChange={(event) => onChange(effect.code, event.target.checked, effect.seconds)}
            />
            <span className={styles.label}>
              {effect.name}
              {effect.gives && <span className={styles.gives}>{effect.gives}</span>}
            </span>
          </label>
          {effect.up && !unavailable && (
            <label className={styles.seconds}>
              <input
                type="text"
                inputMode="decimal"
                className={styles.field}
                aria-label={`${effect.name}: seconds left`}
                value={effect.seconds}
                onChange={(event) => onChange(effect.code, true, event.target.value)}
              />
              <span aria-hidden>s left</span>
            </label>
          )}
        </div>
      ))}
    </fieldset>
  )
}
