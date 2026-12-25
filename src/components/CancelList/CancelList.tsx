import { useRef } from 'react'
import { groupFirst, groupText, type Cancel, type TimelineRow } from '../../data/skillPage.ts'
import { Button } from '../Button/Button.tsx'
import { FactTable } from '../FactTable/FactTable.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './CancelList.module.scss'

export type CancelListProps = {
  /** `into`: what the skill can be cancelled into. `from`: the skills that can be cancelled into it. */
  direction: 'into' | 'from'
  cancels: readonly Cancel[]
  /** The address of a skill's icon. */
  iconOf: (no: string) => string | undefined
  /** The row pressed in the `CancelTimeline` over the list: its skills come first, highlighted. */
  group?: TimelineRow
  /** Called to go back to the usual order. With it, a line over the list says what comes first. */
  onUsualOrder?: () => void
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

/** Under the name on a phone: the starts, the frame after every hit when hits are lost, the condition. */
function phoneLine(direction: 'into' | 'from', { from, start, loses, afterHits, condition }: Cancel) {
  const starts = direction === 'from' ? `${from}, gives ${start.toLowerCase()}` : start
  return [starts, loses && afterHits !== undefined && `All hits land from ${afterHits}`, condition]
    .filter(Boolean)
    .join('. ')
}

/**
 * The cancels of a skill (mocks 88, 89 and 96): the first frame, the hits
 * landed by then, the frame after every hit, the start of the next skill and
 * the condition. A table, and rows on a phone. The `CancelTimeline` draws
 * the ones into other skills, and pressing one of its rows gives the `group`
 * that comes first here (mocks 140 to 143).
 */
export function CancelList({ direction, cancels, iconOf, group, onUsualOrder }: CancelListProps) {
  const { first, others } = group ? groupFirst(cancels, group) : { first: [], others: cancels }
  const ordered = [
    ...first.map((cancel) => ({ cancel, marked: true })),
    ...others.map((cancel) => ({ cancel, marked: false })),
  ]
  // Skills that lead to this one seldom have a condition: no empty column then.
  const conditions = direction === 'into' || cancels.some(({ condition }) => condition)
  return (
    <>
      {onUsualOrder && <GroupLine group={group} onUsualOrder={onUsualOrder} />}
      <div className={styles.wide}>
        <FactTable
          label={direction === 'into' ? 'Cancels into' : 'Cancels from'}
          phone="table"
          columns={COLUMNS[direction].filter(({ id }) => conditions || id !== 'condition')}
          rows={ordered.map(({ cancel, marked }) => ({
            id: cancel.id,
            marked,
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
        {ordered.map(({ cancel, marked }) => {
          const line = phoneLine(direction, cancel)
          return (
            <li key={cancel.id} className={styles.row} data-marked={marked || undefined}>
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

/** Which skills come first. Its room is always there, so the list never moves. */
function GroupLine({
  group,
  onUsualOrder,
}: {
  group?: TimelineRow
  onUsualOrder: () => void
}) {
  const text = useRef<HTMLParagraphElement>(null)
  return (
    <div className={styles.group}>
      <p ref={text} role="status" tabIndex={-1} className={styles.groupText}>
        {group ? groupText(group) : 'Press a frame in the timeline to put its skills first.'}
      </p>
      {group && (
        <Button
          kind="other"
          onClick={() => {
            // The button goes away: the focus stays at its place.
            text.current?.focus({ preventScroll: true })
            onUsualOrder()
          }}
        >
          Usual order
        </Button>
      )}
    </div>
  )
}
