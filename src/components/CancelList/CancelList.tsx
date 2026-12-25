import type { Cancel } from '../../data/skillPage.ts'
import { FactTable } from '../FactTable/FactTable.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './CancelList.module.scss'

export type CancelListProps = {
  /** `into`: what the skill can be cancelled into. `from`: the skills that can be cancelled into it. */
  direction: 'into' | 'from'
  cancels: readonly Cancel[]
  /** The address of a skill's icon. */
  iconOf: (no: string) => string | undefined
}

const COLUMNS = {
  into: [
    { id: 'skill', label: 'Skill', width: 36 },
    { id: 'frame', label: 'First frame', width: 12, look: 'end' },
    { id: 'landed', label: 'Hits landed', width: 12, look: 'end' },
    { id: 'after', label: 'After all hits', width: 13, look: 'end' },
    { id: 'start', label: 'Starts at', width: 12 },
    { id: 'condition', label: 'Condition', width: 15 },
  ],
  from: [
    { id: 'skill', label: 'Skill', width: 30 },
    { id: 'from', label: 'From its start', width: 12 },
    { id: 'frame', label: 'First frame', width: 11, look: 'end' },
    { id: 'landed', label: 'Hits landed', width: 11, look: 'end' },
    { id: 'after', label: 'After all hits', width: 12, look: 'end' },
    { id: 'start', label: 'Gives', width: 10 },
    { id: 'condition', label: 'Condition', width: 14 },
  ],
} as const

const ONLY = 'Its only start'

/** Under the name on a phone: the starts, the frame after every hit when hits are lost, the condition. */
function phoneLine(direction: 'into' | 'from', { from, start, loses, afterHits, condition }: Cancel) {
  const parts =
    direction === 'from'
      ? [from, `gives ${start === ONLY ? 'its only start' : start.toLowerCase()}`]
      : [start === ONLY ? undefined : start]
  const starts = parts.filter(Boolean).join(', ')
  return [starts, loses && afterHits !== undefined && `All hits land from ${afterHits}`, condition]
    .filter(Boolean)
    .join('. ')
}
/**
 * The cancels of a skill (mocks 88, 89 and 96): the first frame, the hits
 * landed by then, the frame after every hit, the start of the next skill and
 * the condition. A table, and rows on a phone. The `CancelTimeline` draws
 * the ones into other skills.
 */
export function CancelList({ direction, cancels, iconOf }: CancelListProps) {
  // Skills that lead to this one seldom have a condition: no empty column then.
  const conditions = direction === 'into' || cancels.some(({ condition }) => condition)
  return (
    <>
      <div className={styles.wide}>
        <FactTable
          label={direction === 'into' ? 'Cancels into' : 'Cancels from'}
          phone="table"
          columns={COLUMNS[direction].filter(({ id }) => conditions || id !== 'condition')}
          rows={cancels.map((cancel) => ({
            id: cancel.id,
            cells: {
              skill: (
                <span className={styles.skill}>
                  <SkillIcon code={cancel.no} src={iconOf(cancel.no)} size="list" />
                  <span>{cancel.name}</span>
                </span>
              ),
              from: cancel.from,
              frame: cancel.frame,
              landed: (
                <span className={cancel.loses ? styles.loses : undefined}>{cancel.landed}</span>
              ),
              after: cancel.afterHits ?? (
                <>
                  <span aria-hidden="true">–</span>
                  <span className={styles.readerOnly}>None</span>
                </>
              ),
              start: cancel.start,
              condition: <span className={styles.condition}>{cancel.condition}</span>,
            },
          }))}
        />
      </div>
      <ul className={styles.rows}>
        {cancels.map((cancel) => {
          const line = phoneLine(direction, cancel)
          return (
            <li key={cancel.id} className={styles.row}>
              <SkillIcon code={cancel.no} src={iconOf(cancel.no)} size="list" />
              <span className={styles.text}>
                <span className={styles.name}>{cancel.name}</span>
                {line && <span className={styles.quiet}>{line}</span>}
              </span>
              <span className={styles.numbers}>
                <span className={styles.frame}>{cancel.frame}</span>
                <span className={styles.quiet}>
                  {cancel.landed === 'No hits' ? cancel.landed : `${cancel.landed} hits`}
                </span>
              </span>
            </li>
          )
        })}
      </ul>
    </>
  )
}
