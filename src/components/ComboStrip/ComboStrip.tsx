import { ArrowCounterClockwiseIcon, XIcon } from '@phosphor-icons/react'
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './ComboStrip.module.scss'

/** One step of the combo being built, as the strip shows it. */
export type StripStep = {
  /** The skill's code, or its number for a class with no data. */
  code: string
  name: string
  icon?: string
  /** Seconds from the start of the combo; none for a step that has none. */
  start?: number
  /**
   * `counted`, `not-counted` (grey, from the break on) or `no-timings`
   * (no time of its own). None: the class has no timings; the place of the start stays empty.
   */
  state?: 'counted' | 'not-counted' | 'no-timings'
  /** Seconds waited before this step, when a wait stands before it. */
  wait?: number
}

/** What a drag is doing, for the bar's Remove (mock 20). */
export type StripDrag = 'none' | 'moving' | 'over-remove'

export type ComboStripProps = {
  steps: readonly StripStep[]
  /**
   * A loop: "Repeat" after the last step, and its wait back to the start
   * drawn there. That wait is the one of the first step with a time.
   */
  loop: boolean
  /** The selected step, from 0. */
  selected?: number
  onSelect: (index: number) => void
  /** Move a step from one place to another, as `moveSkill` counts them. */
  onMove: (from: number, to: number) => void
  /** A step dropped on `removeTarget`. */
  onRemove: (index: number) => void
  /** Remove the wait before a step. */
  onRemoveWait: (index: number) => void
  /** Where a dragged step can be dropped to remove it: the bar's Remove. */
  removeTarget?: RefObject<HTMLElement | null>
  /** What a drag is doing now, and the step that is dragged, from 0. */
  onDragChange?: (drag: StripDrag, from?: number) => void
}

/** A press that moves less than this selects; more starts a drag (plan 13, step 7). */
const DRAG_DISTANCE = 4

type Drag = {
  from: number
  pointerId: number
  startX: number
  startY: number
  moving: boolean
  /** Insert before this step, 0 to the number of steps. */
  before: number
  overRemove: boolean
  /** Where the mark and the dragged copy are drawn, in the strip. */
  mark?: { left: number; top: number; height: number }
  ghost?: { left: number; top: number }
}

const inside = (rect: DOMRect, x: number, y: number) =>
  x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom

/** The mark sits this far outside a step: half the narrowest gap, less half its width. */
const MARK_BEFORE = 6
const MARK_AFTER = 2

/**
 * The combo of the combo builder: a button for each skill with its start,
 * grey from the break on, the waits between them, and "Repeat" for a loop
 * (mocks 5, 20 to 22 and 60 to 68). Pressing a skill selects it; dragging it
 * moves it, and dropping it on the Remove of `SelectedSkillBar` removes it.
 * Escape puts it back. A finger drags only the selected skill, so a swipe
 * over the others scrolls the page. The left and right arrow keys move the
 * selected skill one place.
 */
export function ComboStrip({
  steps,
  loop,
  selected,
  onSelect,
  onMove,
  onRemove,
  onRemoveWait,
  removeTarget,
  onDragChange,
}: ComboStripProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const stepRefs = useRef(new Map<number, HTMLButtonElement>())
  const [drag, setDrag] = useState<Drag>()
  const dragRef = useRef<Drag>(undefined)
  // The click that ends a drag does not select. Only that click: the flag
  // goes with the next press and right after the drop.
  const dragged = useRef(false)
  // Takes the window's listeners of a drag away.
  const detach = useRef<() => void>(undefined)
  useEffect(() => () => detach.current?.(), [])

  const update = (next: Drag | undefined) => {
    const before = dragRef.current
    dragRef.current = next
    setDrag(next)
    const state = (d?: Drag): StripDrag =>
      !d?.moving ? 'none' : d.overRemove ? 'over-remove' : 'moving'
    if (state(before) !== state(next)) onDragChange?.(state(next), next?.moving ? next.from : undefined)
  }

  // Where a step lands: before the first step on the pointer's row whose
  // middle is right of the pointer, or after the row's last step.
  const insertAt = (rects: DOMRect[], x: number, y: number): number => {
    let row = rects.filter((rect) => y >= rect.top && y <= rect.bottom)
    if (row.length === 0) {
      const middle = (rect: DOMRect) => Math.abs((rect.top + rect.bottom) / 2 - y)
      const nearest = rects.reduce((best, rect) => (middle(rect) < middle(best) ? rect : best))
      row = rects.filter((rect) => rect.top === nearest.top)
    }
    const after = row.find((rect) => (rect.left + rect.right) / 2 > x)
    return after ? rects.indexOf(after) : rects.indexOf(row[row.length - 1]) + 1
  }

  const moveTo = (d: Drag, x: number, y: number): Drag => {
    const list = listRef.current!.getBoundingClientRect()
    const rects = steps.map((_, i) => stepRefs.current.get(i)!.getBoundingClientRect())
    const before = insertAt(rects, x, y)
    const target = removeTarget?.current?.getBoundingClientRect()
    const overRemove = target !== undefined && inside(target, x, y)
    const at = rects[Math.min(before, rects.length - 1)]
    const half = at.width / 2
    return {
      ...d,
      moving: true,
      before,
      overRemove,
      mark: overRemove
        ? undefined
        : {
            left:
              before < rects.length
                ? at.left - list.left - MARK_BEFORE
                : at.right - list.left + MARK_AFTER,
            top: at.top - list.top,
            height: at.height,
          },
      ghost: { left: x - list.left - half, top: y - list.top - half },
    }
  }

  const end = (d: Drag, drop: boolean, released = true) => {
    detach.current?.()
    detach.current = undefined
    update(undefined)
    if (!d.moving) return
    dragged.current = true
    // The click of this release comes before the timer; a later one selects.
    if (released) setTimeout(() => (dragged.current = false))
    if (!drop) return
    if (d.overRemove) onRemove(d.from)
    else {
      const to = d.before > d.from ? d.before - 1 : d.before
      if (to !== d.from) onMove(d.from, to)
    }
  }

  const press = (index: number) => (event: ReactPointerEvent<HTMLButtonElement>) => {
    dragged.current = false
    if (event.button !== 0) return
    // A swipe scrolls the page, but over the selected skill (decision 0075, point 4).
    if (event.pointerType === 'touch' && index !== selected) return
    detach.current?.()
    const pointerId = event.pointerId
    update({
      from: index,
      pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moving: false,
      before: index,
      overRemove: false,
    })
    const move = (moved: PointerEvent) => {
      const d = dragRef.current
      if (!d || moved.pointerId !== pointerId) return
      const far = Math.hypot(moved.clientX - d.startX, moved.clientY - d.startY) >= DRAG_DISTANCE
      if (d.moving || far) update(moveTo(d, moved.clientX, moved.clientY))
    }
    const up = (released: PointerEvent) => {
      const d = dragRef.current
      if (d && released.pointerId === pointerId) end(d, released.type === 'pointerup')
    }
    const key = (pressed: KeyboardEvent) => {
      const d = dragRef.current
      if (pressed.key !== 'Escape' || !d?.moving) return
      pressed.preventDefault()
      // The button is still down: the click of its release must not select.
      end(d, false, false)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('keydown', key)
    detach.current = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('keydown', key)
    }
  }

  const select = (index: number) => (event: ReactMouseEvent) => {
    // A click from the keyboard (`detail` 0) never ends a drag.
    const endsDrag = dragged.current && event.detail !== 0
    dragged.current = false
    if (!endsDrag) onSelect(index)
  }

  /** The left and right arrow keys: the selected skill one place earlier or later, with the focus on it. */
  const moveByKey = (index: number) => (event: ReactKeyboardEvent) => {
    const by = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
    // With Alt or another key they are the browser's, such as Back.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (by === 0 || index !== selected || dragRef.current?.moving) return
    event.preventDefault()
    const to = index + by
    if (to < 0 || to >= steps.length) return
    onMove(index, to)
    stepRefs.current.get(to)?.focus()
  }

  if (steps.length === 0) {
    return (
      <div className={styles.empty}>
        <strong className={styles.emptyTitle}>No skills yet</strong>
        <span className={styles.quiet}>Press a string or a skill below to add it at the end.</span>
      </div>
    )
  }

  const moving = drag?.moving ? drag : undefined
  // A loop's wait back to the start stands on its first step with a time
  // and is drawn after the last skill (decision 0040, point 8).
  const restartAt = loop ? steps.findIndex((step) => step.state !== 'no-timings') : -1
  const restartWait = restartAt >= 0 ? steps[restartAt].wait : undefined

  return (
    <ol ref={listRef} className={styles.strip}>
      {steps.map((step, i) => {
        const grey = step.state === 'not-counted'
        const untimed = step.state === 'no-timings'
        const startText =
          step.start !== undefined && !grey && !untimed ? `${step.start.toFixed(1)} s` : undefined
        // The name holds what the step shows: its start, or why it has none.
        // Read first, then the start shown under the icon.
        const label = `${i + 1}. ${step.name}${grey ? ', not counted' : ''}${
          untimed ? ', no timings' : ''
        }`
        const showWait = step.wait !== undefined && i !== restartAt
        return [
          showWait && (
            <li key={`wait-${i}`} className={styles.wait}>
              <span className={styles.waitText}>
                Wait <strong className={styles.waitSeconds}>{step.wait!.toFixed(1)} s</strong>
              </span>
              <button
                type="button"
                className={styles.waitRemove}
                aria-label={`Remove the wait before step ${i + 1}`}
                onClick={() => onRemoveWait(i)}
              >
                <XIcon weight="bold" aria-hidden />
              </button>
            </li>
          ),
          <li key={`step-${i}`} className={`${styles.item} ${grey ? styles.grey : ''}`}>
            <button
              type="button"
              ref={(element) => {
                if (element) stepRefs.current.set(i, element)
                else stepRefs.current.delete(i)
              }}
              aria-pressed={selected === i}
              className={`${styles.step} ${untimed ? styles.untimed : ''} ${
                moving?.from === i ? styles.lifted : ''
              }`}
              onPointerDown={press(i)}
              onKeyDown={moveByKey(i)}
              onClick={select(i)}
            >
              <span className={styles.readerOnly}>{label}</span>
              <SkillIcon code={step.code} src={step.icon} size="strip" />
              {startText ? (
                <span className={styles.start}>{startText}</span>
              ) : (
                <span className={untimed ? styles.noTime : styles.start} aria-hidden>
                  {untimed ? 'No time' : ' '}
                </span>
              )}
            </button>
          </li>,
        ]
      })}
      {restartWait !== undefined && (
        <li className={styles.wait}>
          <span className={styles.waitText}>
            Wait <strong className={styles.waitSeconds}>{restartWait.toFixed(1)} s</strong>
          </span>
          <button
            type="button"
            className={styles.waitRemove}
            aria-label="Remove the wait before the loop starts again"
            onClick={() => onRemoveWait(restartAt)}
          >
            <XIcon weight="bold" aria-hidden />
          </button>
        </li>
      )}
      {loop && (
        <li className={styles.back}>
          <ArrowCounterClockwiseIcon weight="bold" aria-hidden />
          Repeat
        </li>
      )}
      {moving?.mark && <li aria-hidden className={styles.mark} style={moving.mark} />}
      {moving?.ghost && (
        <li aria-hidden className={styles.ghost} style={moving.ghost}>
          <SkillIcon code={steps[moving.from].code} src={steps[moving.from].icon} size="strip" />
        </li>
      )}
    </ol>
  )
}
