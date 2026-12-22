import { seconds } from '../../data/format.ts'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './PickList.module.scss'

/** One string or single skill of the combo builder's lists. */
export type PickListRow = {
  /** The string's id, or the skill's code or number. */
  id: string
  name: string
  /** The icons of its skills, in order. */
  icons: readonly { code: string; src?: string }[]
  /**
   * The line under the name: why it cannot be added, the wait it would add,
   * "4 skills", or the input. None: no line.
   */
  line?: string
  /** Its time, seconds. None: "No timings". */
  seconds?: number
  /** Its usual time, when the last skill of the combo makes it faster: struck through. */
  usual?: number
  /** Whether it can be added now. */
  available: boolean
}

export type PickListProps = {
  /** What the list holds, for screen readers, such as "Strings". */
  label: string
  rows: readonly PickListRow[]
  /** Add a row's string or skill at the end of the combo. */
  onAdd: (id: string) => void
}

/**
 * The strings or the single skills the combo builder can add, one button a
 * row: icons, name, one line under it and the time (mocks 5 and 63). A row
 * that cannot be added stays in its place, quiet, and says why in words;
 * screen readers still reach it. Use `ChoiceRows` or `TickRows` to choose
 * an option, not to add one.
 */
export function PickList({ label, rows, onAdd }: PickListProps) {
  return (
    <ul className={styles.list} aria-label={label}>
      {rows.map((row) => {
        const many = row.icons.length > 1
        return (
          <li key={row.id} className={styles.item}>
            <button
              type="button"
              className={`${styles.row} ${many ? styles.many : ''}`}
              aria-disabled={!row.available}
              onClick={() => row.available && onAdd(row.id)}
            >
              <span className={styles.icons}>
                {row.icons.map((icon, i) => (
                  <SkillIcon key={i} code={icon.code} src={icon.src} size="list" />
                ))}
              </span>
              <span className={styles.text}>
                <span className={styles.name}>{row.name}</span>
                {row.line && <span className={styles.line}>{row.line}</span>}
              </span>
              <span className={`${styles.time} ${row.usual !== undefined ? styles.faster : ''}`}>
                {row.seconds === undefined ? (
                  <span className={styles.noTimings}>No timings</span>
                ) : (
                  <>
                    <strong className={styles.seconds}>{seconds(row.seconds)}</strong>
                    {row.usual !== undefined && (
                      <s className={styles.usual}>
                        <span className={styles.readerOnly}>usually </span>
                        {seconds(row.usual)}
                      </s>
                    )}
                  </>
                )}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
