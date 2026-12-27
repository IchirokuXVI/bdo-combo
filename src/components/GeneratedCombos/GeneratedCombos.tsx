import { useId, useLayoutEffect, useRef, useState, type Ref } from 'react'
import { counted, type GeneratedItem } from '../../data/generatorView.ts'
import { Button } from '../Button/Button.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './GeneratedCombos.module.scss'

export type GeneratedCombosProps = {
  /** They are loops, or will be when there are none yet. */
  loop?: boolean
  /** The combos found, best first. None before the first search. */
  items?: readonly GeneratedItem[]
  /** What they were made with: "Most damage, ends after 10 s, Magaia Temple, 2,220 AP". */
  line?: string
  /** A new search runs: these are of the one before, and cannot be used now. */
  stale?: boolean
  /** Called with the place of a combo, from 0. */
  onDetails: (at: number) => void
  onUse: (at: number) => void
  /** The heading, to go to on a phone. */
  headingRef?: Ref<HTMLHeadingElement>
}

const places = (one: string) => [
  `The best ${one} appears here.`,
  `A second ${one} that differs from it.`,
  'A third one.',
]
const LINES = {
  combo:
    'Up to 3 appear here, best first. Using one replaces the skills in the builder, and Undo brings them back.',
  loop: 'Up to 3 appear here, best first. Using one replaces the skills in the builder and turns its Loop switch on. Undo brings both back.',
}

/**
 * Up to 3 generated combos, each with its figures, its skills and "Use this
 * combo" (mocks 147 to 151, 153 and 169 to 173). Three places of one size are there from
 * the start, so nothing moves when they are found.
 */
export function GeneratedCombos({
  loop = false,
  items,
  line = LINES[loop ? 'loop' : 'combo'],
  stale = false,
  onDetails,
  onUse,
  headingRef,
}: GeneratedCombosProps) {
  const titleId = useId()
  const count = items?.length ?? 0
  const all = places(loop ? 'loop' : 'combo')
  const empty = (at: number) =>
    !items
      ? all[at]
      : at === count
        ? `Only ${counted(count, loop)} ${count === 1 ? 'was' : 'were'} found for these settings.`
        : ''
  return (
    <section aria-labelledby={titleId}>
      <div className={styles.heading}>
        <h2 id={titleId} ref={headingRef} tabIndex={-1} className={styles.title}>
          {items ? counted(count, loop) : loop ? 'Loops' : 'Combos'}
        </h2>
        <p className={styles.line}>{line}</p>
      </div>
      <ol className={styles.list} aria-busy={stale}>
        {all.map((_, at) => {
          const item = items?.[at]
          return (
            <li
              key={at}
              className={item ? `${styles.combo} ${item.loop ? styles.loop : ''} ${stale ? styles.stale : ''}` : styles.place}
              tabIndex={item ? -1 : undefined}
              inert={stale && item !== undefined}
            >
              {item ? (
                <Combo item={item} at={at} onDetails={onDetails} onUse={onUse} />
              ) : (
                empty(at)
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Combo({
  item,
  at,
  onDetails,
  onUse,
}: {
  item: GeneratedItem
  at: number
} & Pick<GeneratedCombosProps, 'onDetails' | 'onUse'>) {
  const name = `${item.loop ? 'loop' : 'combo'} ${at + 1}`
  return (
    <>
      <dl className={styles.figures}>
        {item.figures.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.buttons}>
        <Button kind="other" aria-label={`Details of ${name}`} onClick={() => onDetails(at)}>
          Details
        </Button>
        {item.used ? (
          <Button kind="unavailable">In the builder</Button>
        ) : (
          <Button kind="other" aria-label={`Use this combo: ${name}`} onClick={(event) => {
              // It becomes "In the builder", which cannot have the focus.
              event.currentTarget.closest('li')?.focus({ preventScroll: true })
              onUse(at)
            }}>
            Use this combo
          </Button>
        )}
      </div>
      <Icons skills={item.skills} />
      <p className={styles.about}>{item.about}</p>
    </>
  )
}

/** The icons that fit in the rows there is room for, then how many more there are. */
function Icons({ skills }: Pick<GeneratedItem, 'skills'>) {
  const ref = useRef<HTMLOListElement>(null)
  const [room, setRoom] = useState(skills.length)
  useLayoutEffect(() => {
    const list = ref.current!
    const measure = () => {
      const style = getComputedStyle(list)
      const size = parseFloat(style.getPropertyValue('--icon-list'))
      const gap = parseFloat(style.columnGap)
      const rows = Number(style.getPropertyValue('--rows'))
      setRoom(Math.floor((list.clientWidth + gap) / (size + gap)) * rows)
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(list)
    return () => watch.disconnect()
  }, [])
  const shown = skills.length > room ? Math.max(0, room - 1) : skills.length
  return (
    <ol ref={ref} className={styles.icons} aria-label="Skills, in order">
      {skills.slice(0, shown).map((skill, i) => (
        // A skill can be in the combo twice: its place is its key.
        <li key={i}>
          <SkillIcon code={skill.code} src={skill.src} size="list" />
          <span className={styles.readerOnly}>{skill.name}</span>
        </li>
      ))}
      {shown < skills.length && (
        <li className={styles.more}>
          +{skills.length - shown}
          <span className={styles.readerOnly}> more, in Details</span>
        </li>
      )}
    </ol>
  )
}
