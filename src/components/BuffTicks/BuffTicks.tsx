import { useId, type ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import styles from './BuffTicks.module.scss'

/** One tick of "Equipment and buffs" (mock 98). */
export type BuffTick = {
  id: string
  /** Such as "Simple Cron Meal". */
  label: string
  /** What it gives, such as "AP +30, Critical hit damage +5%". */
  gives: string
  ticked: boolean
  /** What it adds to the damage per second, such as "+16.5%". Left out: nothing is shown. */
  adds?: string
}

export type BuffTickGroup = {
  id: string
  /** Such as "Meal". */
  title: string
  /** After the title, such as "One at a time". The page takes the other ticks away, not this part. */
  rule?: string
  ticks: readonly BuffTick[]
}

export type BuffTicksProps = {
  groups: readonly BuffTickGroup[]
  /** Called for the tick the user changed. They are tick boxes, so one can always be cleared. */
  onTick: (id: string, ticked: boolean) => void
  /** "Untick all". */
  onUntickAll: () => void
  /** A line under the groups, such as why a consumable's levels change nothing. */
  note?: string
  /**
   * The page's heading, such as an `h2` "Equipment and buffs (10 on)".
   * "Untick all" is at the end of its line. With none the button is alone
   * on its line.
   */
  heading?: ReactNode
  /** The page's own text between the heading and the groups. */
  children?: ReactNode
}

export type BuffTickRowProps = {
  label: string
  /** A second line in quiet text. */
  gives?: string
  ticked: boolean
  /** The figure at the end of the row. "+0.0%" is in quiet text. */
  adds?: string
  onTick: (ticked: boolean) => void
}

/**
 * One outlined row with a tick box, its name, what it gives and the figure
 * it adds. Only `BuffTicks` and `AddOnRows` place it; use `TickRows` for a
 * plain list of ticks.
 */
export function BuffTickRow({ label, gives, ticked, adds, onTick }: BuffTickRowProps) {
  const id = useId()
  // Screen readers hear the name first, then what it gives and adds.
  const details = [gives !== undefined && `${id}gives`, adds !== undefined && `${id}adds`]
    .filter(Boolean)
    .join(' ')
  return (
    <label className={gives === undefined ? styles.row : `${styles.row} ${styles.twoLines}`}>
      <input
        type="checkbox"
        className={styles.box}
        checked={ticked}
        aria-labelledby={`${id}name`}
        aria-describedby={details || undefined}
        onChange={(event) => onTick(event.target.checked)}
      />
      <span className={styles.text}>
        <span id={`${id}name`} className={styles.name}>
          {label}
        </span>
        {gives !== undefined && (
          <span id={`${id}gives`} className={styles.gives}>
            {gives}
          </span>
        )}
      </span>
      {adds !== undefined && (
        <span
          id={`${id}adds`}
          className={Number.parseFloat(adds) === 0 ? `${styles.adds} ${styles.nothing}` : styles.adds}
        >
          {adds}
        </span>
      )}
    </label>
  )
}

/**
 * The tick groups of "Equipment and buffs" in the Parameters tab (mocks 98
 * and 103): each group with its title and rule, each tick with what it gives
 * and what it adds to the damage per second, then "Untick all" and a note.
 * It only reports a tick: taking the other tick of a "One at a time" group
 * away is the page's work. Use `TickRows` for ticks with a name only.
 */
export function BuffTicks({
  groups,
  onTick,
  onUntickAll,
  note,
  heading,
  children,
}: BuffTicksProps) {
  return (
    <div>
      <div className={styles.top}>
        {heading}
        <span className={styles.untick}>
          <Button kind="minor" onClick={onUntickAll}>
            Untick all
          </Button>
        </span>
      </div>
      {children}
      {groups.map((group) => (
        <fieldset key={group.id} className={styles.group}>
          <legend className={styles.legend}>
            <span className={styles.title}>{group.title}</span>
            {group.rule && <span className={styles.rule}> {group.rule}</span>}
          </legend>
          <div className={styles.rows}>
            {group.ticks.map((tick) => (
              <BuffTickRow
                key={tick.id}
                label={tick.label}
                gives={tick.gives}
                ticked={tick.ticked}
                adds={tick.adds}
                onTick={(ticked) => onTick(tick.id, ticked)}
              />
            ))}
          </div>
        </fieldset>
      ))}
      {note && <p className={styles.note}>{note}</p>}
    </div>
  )
}
