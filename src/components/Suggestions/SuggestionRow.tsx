import { CaretDownIcon, CaretRightIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { seconds, wholeNumber } from '../../data/format.ts'
import { Button } from '../Button/Button.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './Suggestions.module.scss'

type Icon = { code: string; src?: string }

/** A skill or string to add next, and what can follow it. */
export type SuggestionItem = {
  /** The skill's code or number, or the string's id. */
  id: string
  name: string
  /** The icons of its skills, in order. */
  icons: readonly Icon[]
  /** Why it is in the list, in bold, such as "Best right now". */
  label?: string
  /** A fact in quiet text, such as "Renews the DP debuff", or its input. */
  reason?: string
  /** Its skills, then those that follow. `count`: how many are its own. */
  sequence: readonly (Icon & { name: string; input?: string; seconds?: number })[]
  count: number
  /** The DPS of the combo at the end of the look ahead, `%/s`. */
  dps: number
  /** What the whole sequence adds to the combo, and the DPS the combo then has. */
  adds: { seconds: number; damage: number; dps: number }
}

export type SuggestionRowProps = {
  item: SuggestionItem
  /** Whether its details are open. One row of a list at a time. */
  open: boolean
  onOpen: (open: boolean) => void
  /** Adds the skill or string only. */
  onAdd: () => void
  /** Adds the whole sequence. */
  onAddAll: () => void
  /** "Do not suggest again". */
  onExclude: () => void
}

/** How long the pointer rests on a row before its details open, and is away before they close. */
const OPEN_AFTER_MS = 300
const CLOSE_AFTER_MS = 150

/**
 * One row of `Suggestions`: a press adds the skill or string. Its details,
 * with the whole sequence and what it adds, open beside it when the pointer
 * rests on it but not on the button at its end, or with a press of that button; where there is no room beside,
 * as on a phone, only the button opens them, under the row. Escape, a press
 * outside, or the pointer or the focus leaving closes them.
 */
export function SuggestionRow({
  item,
  open,
  onOpen,
  onAdd,
  onAddAll,
  onExclude,
}: SuggestionRowProps) {
  const [beside, setBeside] = useState(true)
  const rowRef = useRef<HTMLLIElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const moreRef = useRef<HTMLButtonElement>(null)
  const timer = useRef(0)
  // Opened with the button: the pointer leaving does not close it.
  const pinned = useRef(false)
  const { name, count, sequence } = item
  const then = sequence.slice(count)
  const Caret = open && !beside ? CaretDownIcon : CaretRightIcon

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) {
      pinned.current = false
      return
    }
    const onPress = (event: PointerEvent) => {
      if (!rowRef.current?.contains(event.target as Node)) onOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      if (detailsRef.current?.contains(document.activeElement)) moreRef.current?.focus()
      onOpen(false)
    }
    document.addEventListener('pointerdown', onPress)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPress)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onOpen])

  /** Whether the details fit between the row and the edge of the window. */
  function hasRoom(): boolean {
    const row = rowRef.current
    if (!row) return false
    const width = parseFloat(getComputedStyle(row).getPropertyValue('--width-suggestion-details'))
    const gap = parseFloat(getComputedStyle(row).getPropertyValue('--space-16'))
    return row.getBoundingClientRect().right + gap + width <= document.documentElement.clientWidth
  }

  function show() {
    setBeside(hasRoom())
    onOpen(true)
  }

  function after(ms: number, act: () => void) {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(act, ms)
  }

  return (
    <li
      ref={rowRef}
      className={`${styles.item} ${open ? styles.open : ''} ${open && !beside ? styles.under : ''}`}
      // Open already, they stay while the pointer crosses the button to reach them.
      onPointerEnter={() => window.clearTimeout(timer.current)}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return
        after(CLOSE_AFTER_MS, () => {
          if (!pinned.current && open) onOpen(false)
        })
      }}
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          onOpen(false)
        }
      }}
    >
      <button
        type="button"
        className={`${styles.add} ${item.icons.length > 1 ? styles.many : ''}`}
        onClick={onAdd}
        onPointerEnter={(event) => {
          if (event.pointerType !== 'mouse') return
          after(OPEN_AFTER_MS, () => {
            // Under the row it would push the others away from the pointer.
            if (!open && hasRoom()) show()
          })
        }}
        onPointerLeave={() => {
          if (!open) window.clearTimeout(timer.current)
        }}
      >
        <span className={styles.icons}>
          {item.icons.map((icon, i) => (
            <SkillIcon key={i} code={icon.code} src={icon.src} size="list" />
          ))}
        </span>
        <span className={styles.text}>
          <span className={styles.name}>
            <span className={styles.readerOnly}>Add </span>
            {name}
          </span>{' '}
          <span className={styles.why}>
            {item.label && <strong>{item.label}</strong>}
            {item.label && item.reason && '. '}
            {item.reason}
          </span>
        </span>
        <span className={styles.then}>
          {then.length > 0 && (
            <>
              <span className={styles.thenWord}>then</span>
              {then.map((icon, i) => (
                <span key={i} className={styles.thenIcon}>
                  <SkillIcon code={icon.code} src={icon.src} size="fill" />
                </span>
              ))}
            </>
          )}
        </span>
        <span className={styles.length}>
          <span className={styles.readerOnly}>Sequence </span>
          {seconds(item.adds.seconds)}
        </span>
        <span className={styles.dps}>
          <span className={styles.readerOnly}>DPS </span>
          {wholeNumber(item.dps)}
        </span>
      </button>
      <button
        ref={moreRef}
        type="button"
        className={styles.more}
        aria-expanded={open}
        aria-label={then.length > 0 ? `Show what follows ${name}` : `Show the skills of ${name}`}
        onClick={() => {
          window.clearTimeout(timer.current)
          if (open && pinned.current) {
            onOpen(false)
            return
          }
          if (!open) show()
          pinned.current = true
        }}
      >
        <Caret className={styles.caret} weight="bold" aria-hidden />
      </button>
      {open && (
        <div ref={detailsRef} className={styles.details}>
          <div className={styles.box} role="group" aria-label={`Details of ${name}`}>
            <strong className={styles.title}>
              {then.length > 0 ? `${name}, then ${then.length} more` : name}
            </strong>
            <ol className={styles.sequence}>
              {sequence.map((skill, i) => (
                <li key={i}>
                  <SkillIcon code={skill.code} src={skill.src} size="list" />
                  <span className={styles.skill}>
                    {skill.name}
                    {skill.input && <span className={styles.input}>{skill.input}</span>}
                  </span>
                  {skill.seconds !== undefined && (
                    <span className={styles.takes}>{seconds(skill.seconds)}</span>
                  )}
                </li>
              ))}
            </ol>
            <dl className={styles.adds}>
              <dt>Adds to the combo</dt>
              <dd>{seconds(item.adds.seconds)}</dd>
              <dt>Adds damage</dt>
              <dd>{wholeNumber(item.adds.damage)}</dd>
              <dt>Combo DPS (%/s) goes to</dt>
              <dd>{wholeNumber(item.adds.dps)}</dd>
            </dl>
            <div className={styles.actions}>
              <Button kind="other" onClick={onAdd}>
                Add {name}
              </Button>
              {then.length > 0 && (
                <Button kind="other" onClick={onAddAll}>
                  Add all {sequence.length}
                </Button>
              )}
            </div>
            <Button kind="minor" onClick={onExclude}>
              Do not suggest again
            </Button>
          </div>
        </div>
      )}
    </li>
  )
}
