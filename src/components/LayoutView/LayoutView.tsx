import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react'
import { isInView, miniatureView } from '../../data/miniatureView.ts'
import type { MiniatureView } from '../LayoutMiniature/LayoutMiniature.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './LayoutView.module.scss'

export type ViewSlot = {
  /** C1 to C20 for a cooldown slot, Q1 to Q20 for a quickslot. */
  name: string
  /** The skill's code. Shown when there is no icon. */
  skill: string
  skillName: string
  icon?: string
  /** The icon's top-left corner from the screen centre, px at UI scale 1.00, touching spacing. */
  dx: number
  dy: number
}

/** What a slot's icon shows while a combo plays. */
export type SlotPlay = {
  /** The skill being pressed now: an amber ring. */
  current?: boolean
  /** Its cooldown's seconds left, rounded up. */
  seconds?: number
  /** The share of its cooldown left, 0 to 1: the dark part of the sweep. */
  left?: number
}

/** Space between rows and between columns, % of an icon (decision 0018). */
export type Spacing = { rows: number; columns: number }

export type LayoutViewProps = {
  /** The layout's name, for screen readers. */
  label: string
  slots: readonly ViewSlot[]
  /** Default 0% and 0%. */
  spacing?: Spacing
  /** The grid of decision 0018 over the layout. */
  grid?: boolean
  /** Slot name → what its icon shows while playing. */
  play?: Readonly<Record<string, SlotPlay>>
  /** The part of the screen shown, or `null` for the view that shows every slot. */
  view: MiniatureView | null
  /** Called while the user zooms or moves the view. */
  onViewChange: (view: MiniatureView) => void
}

/** An icon is 50 px at UI scale 1.00 (app-screens.md, "Spacing and the grid"). */
const ICON = 50
/** Distance between grid lines at 0% spacing. */
const GRID = 12.5
/** Every fourth grid line is stronger. */
const STRONG_EVERY = 4
/** Minor lines closer than this on the screen are left out. */
const MIN_LINE_GAP_PX = 4
/** The narrowest and widest part of the screen a view may show. */
const MIN_WIDTH = 240
const MAX_WIDTH = 7680
/** How much one wheel step zooms. */
const WHEEL_ZOOM = 0.0015
/** Pixels in a wheel step given in lines. */
const LINE_PX = 16

/** Where an icon is drawn with spacing (app-screens.md, "Spacing and the grid"). */
function spaced(slot: ViewSlot, spacing: Spacing) {
  const columns = spacing.columns / 100
  const rows = spacing.rows / 100
  return {
    ...slot,
    dx: slot.dx * (1 + columns) + (ICON / 2) * columns,
    dy: slot.dy * (1 + rows) + (ICON / 2) * rows,
  }
}

/** A view `factor` times as wide, keeping the point at `(fx, fy)` (0 to 1 of the view) still. */
function zoom(view: MiniatureView, factor: number, fx: number, fy: number): MiniatureView {
  const width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, view.width * factor))
  const height = (width * view.height) / view.width
  return {
    x: view.x + fx * view.width - fx * width,
    y: view.y + fy * view.height - fy * height,
    width,
    height,
  }
}

/** The grid lines inside `from` to `to`, `gap` apart, counted from the screen centre. */
function lines(from: number, to: number, gap: number, minor: boolean) {
  const result: { at: number; strong: boolean }[] = []
  for (let i = Math.ceil(from / gap); i * gap <= to; i++) {
    const strong = i % STRONG_EVERY === 0
    if (strong || minor) result.push({ at: i * gap, strong })
  }
  return result
}

function slotLabel(slot: ViewSlot, play?: SlotPlay) {
  const name = `${slot.name}, ${slot.skillName}`
  if (play?.current) return `${name}, pressed now`
  if (play?.seconds !== undefined) return `${name}, ${play.seconds} s of cooldown left`
  return name
}

/**
 * A layout with every slot where it sits on the screen, on a flat
 * background until a screenshot with no game UI exists. It opens showing
 * every slot (decision 0030); dragging moves the view, the scroll wheel or
 * two fingers zoom it, and it says how many slots are left outside. While a
 * combo plays, the current slot has an amber ring and used slots their
 * cooldown. Quickslots show their name. Use `LayoutMiniature` on a card.
 */
export function LayoutView({
  label,
  slots,
  spacing = { rows: 0, columns: 0 },
  grid = false,
  play = {},
  view,
  onViewChange,
}: LayoutViewProps) {
  const drawn = slots.map((slot) => spaced(slot, spacing))
  const shown = view ?? miniatureView(drawn, { every: true })
  const outside = drawn.filter((slot) => !isInView(slot, shown)).length

  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  // The view as last sent, so moves between two renders add up.
  const current = useRef(shown)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const change = useRef(onViewChange)
  useLayoutEffect(() => {
    current.current = shown
    change.current = onViewChange
  })

  function send(next: MiniatureView) {
    current.current = next
    change.current(next)
  }

  useEffect(() => {
    const element = box.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(element)
    // The wheel zooms the layout, not the page: the listener must not be passive.
    function onWheel(event: WheelEvent) {
      event.preventDefault()
      const rect = element!.getBoundingClientRect()
      const delta = event.deltaY * (event.deltaMode === 1 ? LINE_PX : 1)
      send(
        zoom(
          current.current,
          Math.exp(delta * WHEEL_ZOOM),
          (event.clientX - rect.left) / rect.width,
          (event.clientY - rect.top) / rect.height,
        ),
      )
    }
    element.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      observer.disconnect()
      element.removeEventListener('wheel', onWheel)
    }
  }, [])

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const before = pointers.current.get(event.pointerId)
    if (!before || !box.current) return
    const rect = box.current.getBoundingClientRect()
    const scale = rect.width / current.current.width
    const others = [...pointers.current.entries()].filter(([id]) => id !== event.pointerId)
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (others.length === 0) {
      // One pointer drags the view.
      const v = current.current
      send({
        ...v,
        x: v.x - (event.clientX - before.x) / scale,
        y: v.y - (event.clientY - before.y) / scale,
      })
    } else if (others.length === 1) {
      // Two fingers zoom around the point between them, and move with it.
      const other = others[0][1]
      const was = Math.hypot(before.x - other.x, before.y - other.y)
      const now = Math.hypot(event.clientX - other.x, event.clientY - other.y)
      if (was === 0 || now === 0) return
      const middleX = (event.clientX + other.x) / 2
      const middleY = (event.clientY + other.y) / 2
      const zoomed = zoom(
        current.current,
        was / now,
        (middleX - rect.left) / rect.width,
        (middleY - rect.top) / rect.height,
      )
      send({
        ...zoomed,
        x: zoomed.x - (event.clientX - before.x) / 2 / (rect.width / zoomed.width),
        y: zoomed.y - (event.clientY - before.y) / 2 / (rect.width / zoomed.width),
      })
    }
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId)
  }

  const scale = width > 0 ? width / shown.width : 0
  const columnGap = GRID * (1 + spacing.columns / 100)
  const rowGap = GRID * (1 + spacing.rows / 100)

  const place = (slot: ViewSlot): CSSProperties => ({
    left: `${((slot.dx - shown.x) / shown.width) * 100}%`,
    top: `${((slot.dy - shown.y) / shown.height) * 100}%`,
    width: `${(ICON / shown.width) * 100}%`,
  })

  return (
    <div
      ref={box}
      role="group"
      aria-label={label}
      className={styles.view}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {grid && scale > 0 && (
        <svg
          aria-hidden="true"
          className={styles.grid}
          viewBox={`${shown.x} ${shown.y} ${shown.width} ${shown.height}`}
          preserveAspectRatio="none"
        >
          {lines(shown.x, shown.x + shown.width, columnGap, columnGap * scale >= MIN_LINE_GAP_PX).map(
            (line) => (
              <line
                key={`x${line.at}`}
                className={line.strong ? styles.strong : styles.minor}
                x1={line.at}
                x2={line.at}
                y1={shown.y}
                y2={shown.y + shown.height}
                vectorEffect="non-scaling-stroke"
              />
            ),
          )}
          {lines(shown.y, shown.y + shown.height, rowGap, rowGap * scale >= MIN_LINE_GAP_PX).map(
            (line) => (
              <line
                key={`y${line.at}`}
                className={line.strong ? styles.strong : styles.minor}
                x1={shown.x}
                x2={shown.x + shown.width}
                y1={line.at}
                y2={line.at}
                vectorEffect="non-scaling-stroke"
              />
            ),
          )}
        </svg>
      )}
      {drawn.map((slot) => {
        const state = play[slot.name]
        return (
          <span
            key={slot.name}
            role="img"
            aria-label={slotLabel(slot, state)}
            className={`${styles.slot} ${state?.current ? styles.current : ''}`}
            style={place(slot)}
          >
            <SkillIcon code={slot.skill} src={slot.icon} size="fill" />
            {state?.seconds !== undefined && (
              <span
                aria-hidden="true"
                className={styles.cooldown}
                style={{ '--left': `${(state.left ?? 0) * 100}%` } as CSSProperties}
              >
                {state.seconds}
              </span>
            )}
            {slot.name.startsWith('Q') && (
              <span aria-hidden="true" className={styles.name}>
                {slot.name}
              </span>
            )}
          </span>
        )
      })}
      {outside > 0 && <span className={styles.outside}>+{outside} outside</span>}
    </div>
  )
}
