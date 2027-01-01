import { PlusIcon } from '@phosphor-icons/react'
import {
  Fragment,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { userScreen } from '../../data/appScreenshots.ts'
import {
  drawnAt,
  everySlotView,
  fitView,
  GRID,
  ICON,
  movedTogether,
  savedAt,
  type SlotMove,
  type Spacing,
  wholeScreenView,
} from '../../data/layoutEditing.ts'
import { isInView, RATIO, type IconPosition } from '../../data/miniatureView.ts'
import type { MiniatureView } from '../LayoutMiniature/LayoutMiniature.tsx'
import { Screenshot } from '../Screenshot/Screenshot.tsx'
import { Popover } from '../Popover/Popover.tsx'
import { ScreenshotContext } from '../Screenshot/screenshotContext.ts'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './LayoutView.module.scss'

export type { Spacing }

export type ViewSlot = {
  /** C1 to C20 for a cooldown slot, Q1 to Q20 for a quickslot. */
  name: string
  /** The skill's code, shown when there is no icon. None: no skill yet. */
  skill?: string
  skillName?: string
  icon?: string
  /** For a slot from the game with no skill to show: drawn as a tile with this. */
  tile?: SlotTile
  /** In how many cooldown slots the skill is, when in more than one. */
  times?: number
  /** What to press for the skill of a cooldown slot, or the user's note. */
  text?: string
  /** The key of a quick slot, "ALT + 8". */
  hotkey?: string
  /** The icon's top-left corner from the screen centre, px at UI scale 1.00, touching spacing. */
  dx: number
  dy: number
}

/** What a slot shows in place of a skill: "C1", "Item", or nothing on an empty tile. */
export type SlotTile = {
  text: string
  /** What it says of the slot, such as "Empty". */
  label: string
}

/** What a slot's icon shows while a combo plays. The skill being pressed is on cooldown too. */
export type SlotPlay = {
  /** The skill being pressed now: an amber ring. */
  current?: boolean
  /** Its cooldown's seconds left, rounded up. */
  seconds?: number
  /** The share of its cooldown left, 0 to 1: the dark part of the sweep. */
  left?: number
}

/** What a drag over an empty part of an unlocked layout does: moves the view, or draws a rectangle. */
export type Dragging = 'view' | 'select'

/** What changing the layout in the picture needs (decisions 0015, 0020, 0035 and 0095). */
export type ViewEditing = {
  /** Put moved and new slots on the grid. */
  snap: boolean
  dragging: Dragging
  /** The names of the selected slots. */
  selected: readonly string[]
  onSelect: (names: readonly string[]) => void
  /** Slots were dragged, or moved with an arrow key; each `to` is a saved position. */
  onMove: (moves: readonly SlotMove[]) => void
  /** The name of the slot being dragged in from its button, from the press on. */
  adding?: string
  /** It was dropped there, or nowhere: outside the picture, or with Escape. */
  onAdd: (at: IconPosition | undefined) => void
  /** A `SlotBox` for the selected slot. Shown with exactly one selected. */
  box?: ReactNode
}

/** What a layout view shows: a part of the screen, every slot (`null`) or the whole screen. */
export type LayoutViewView = MiniatureView | 'whole screen' | null

export type LayoutViewProps = {
  /** The layout's name, for screen readers. */
  label: string
  slots: readonly ViewSlot[]
  /** Default 0% and 0%. */
  spacing?: Spacing
  /** The grid of decision 0018 over the layout. */
  grid?: boolean
  /** The text of each skill under its icon, at the size the game gives it. */
  texts?: boolean
  /** Pointing at a slot shows its skill, its slot and its key. */
  details?: boolean
  /** Slot name → what its icon shows while playing. */
  play?: Readonly<Record<string, SlotPlay>>
  /** The part of the screen shown, `null` for every slot, or the whole screen (decision 0046). */
  view: LayoutViewView
  /** Takes the size of the box it is in, whatever its shape, in place of 16:9: on the full screen. */
  fill?: boolean
  /** Called while the user zooms or moves the view. */
  onViewChange: (view: MiniatureView) => void
  /** While the layout is unlocked. Give it a `view` then: with `null` it follows the slots. */
  editing?: ViewEditing
}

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

/** A press that moves less than this is not a drag (app-screens.md). Pixels on the screen. */
const DRAG_PX = 4
/** The slot box: its width (design standard), its height with a skill, and the room around it. */
const BOX = { width: 264, height: 184, gap: 12, edge: 8 }
/** A key is 14 px on an icon this big on the screen or bigger, and shrinks with a smaller one (decision 0046). */
const KEY_ICON_PX = 44
const KEY_TEXT_PX = 14
/** The game's text size under a slot, px at UI scale 1.00 (format.md, "Input guide"). */
const TEXT = 14
/** The size of a slot's name, px at UI scale 1.00: it keeps its share of the icon at every zoom. */
const NAME = 12

const ARROWS: Readonly<Record<string, readonly [x: number, y: number]>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

type Point = { x: number; y: number }

/** A slot held by the pointer, and every slot that moves with it. */
type Grab = {
  pointerId: number
  name: string
  /** What is selected once it is dragged: these move. */
  dragged: readonly string[]
  /** What is selected when it is lifted without a drag. */
  pressed: readonly string[]
  start: Point
  /** From the icon's corner to the pointer, in the layout's px. */
  offset: Point
  /** Where they would be saved; none until the pointer moved. */
  moves?: readonly SlotMove[]
  /** Escape put them back: the rest of this press does nothing. */
  over?: boolean
}

/** A press beside every slot, until it moves the view. */
type Press = {
  pointerId: number
  start: Point
  /** Lifted without a drag, it takes the selection away. */
  clears: boolean
  /** It draws a rectangle: where that started, in the layout's px. */
  rectangle?: Point
  /** The rectangle adds to the selection. */
  adds: boolean
  /** It was dragged far enough to draw the rectangle. */
  drawn?: boolean
}

/** A rectangle being drawn, by two of its corners in the layout's px: the wheel can zoom meanwhile. */
type Rectangle = { from: Point; to: Point; adds: boolean }

/** Ctrl, Shift or Cmd: adds to the selection (decision 0095, rows 2 to 4). */
const isHeld = (event: { ctrlKey: boolean; shiftKey: boolean; metaKey: boolean }) =>
  event.ctrlKey || event.shiftKey || event.metaKey

/** The names with one more, or without it when it is there. */
const toggled = (names: readonly string[], name: string) =>
  names.includes(name) ? names.filter((one) => one !== name) : [...names, name]

const union = (names: readonly string[], more: readonly string[]) => [...new Set([...names, ...more])]

/** The slots a rectangle touches: any part of their 50 px square is enough. */
function touched({ from, to }: Rectangle, slots: readonly ({ name: string } & IconPosition)[]) {
  const [left, right] = [Math.min(from.x, to.x), Math.max(from.x, to.x)]
  const [top, bottom] = [Math.min(from.y, to.y), Math.max(from.y, to.y)]
  return slots
    .filter(
      ({ dx, dy }) => dx < right && dx + ICON > left && dy < bottom && dy + ICON > top,
    )
    .map(({ name }) => name)
}

/**
 * Where the box of a slot goes: beside it, on the side where it covers the
 * fewest slots, and whole inside the picture.
 */
function boxPlace(
  slot: IconPosition,
  slots: readonly IconPosition[],
  view: MiniatureView,
  scale: number,
): CSSProperties {
  const size = ICON * scale
  const px = (at: IconPosition) => ({
    left: (at.dx - view.x) * scale,
    top: (at.dy - view.y) * scale,
  })
  const inside = (wanted: number, room: number) =>
    Math.max(BOX.edge, Math.min(wanted, room - BOX.edge))
  const own = px(slot)
  const top = inside(own.top, view.height * scale - BOX.height)
  const [right, left] = [own.left + size + BOX.gap, own.left - BOX.gap - BOX.width].map(
    (wanted) => {
      const from = inside(wanted, view.width * scale - BOX.width)
      const covered = slots.map(px).filter(
        (at) =>
          at.left < from + BOX.width &&
          at.left + size > from &&
          at.top < top + BOX.height &&
          at.top + size > top,
      ).length
      // A side with no room is the last choice: there it covers its own slot.
      return { left: from, covered: from === wanted ? covered : slots.length + covered }
    },
  )
  return { left: (left.covered < right.covered ? left : right).left, top }
}

/** Where the details of a slot go: beside it, toward the middle of the picture, which has room. */
function detailsPlace(slot: IconPosition, view: MiniatureView, scale: number): CSSProperties {
  const left = (slot.dx - view.x) * scale
  const top = Math.max(BOX.edge, (slot.dy - view.y) * scale)
  return left + (ICON * scale) / 2 < (view.width * scale) / 2
    ? { left: left + ICON * scale + BOX.gap, top }
    : { right: view.width * scale - left + BOX.gap, top }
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

function slotLabel(slot: ViewSlot, texts: boolean, play?: SlotPlay) {
  const text = texts && slot.text ? `, ${slot.text}` : ''
  const twice = slot.times ? `, in ${slot.times} cooldown slots` : ''
  const hotkey = slot.hotkey ? `, ${slot.hotkey}` : ''
  // A skill with no icon has its code or number drawn: the label says what
  // is drawn, right after the slot's name, as the two are read on the icon.
  const drawn = slot.skill && !slot.icon && slot.skill !== slot.skillName ? `, ${slot.skill}` : ''
  const holds = slot.skillName ?? slot.tile?.label ?? 'no skill yet'
  const name = `${slot.name}${drawn}, ${holds}${hotkey}${text}${twice}`
  const pressed = play?.current ? ', pressed now' : ''
  const cooldown = play?.seconds !== undefined ? `, ${play.seconds} s of cooldown left` : ''
  return `${name}${pressed}${cooldown}`
}

/** What pointing at a slot says: "Shadow Clone", then "Quick slot 3, key 3". */
function SlotDetails({ slot }: { slot: ViewSlot }) {
  const kind = slot.name.startsWith('Q') ? 'Quick slot' : 'Cooldown slot'
  const where = `${kind} ${slot.name.slice(1)}${slot.hotkey ? `, key ${slot.hotkey}` : ''}`
  return (
    <Popover title={slot.skillName ?? slot.tile?.label ?? 'No skill yet'} lines={[where]} />
  )
}

/**
 * A layout with every slot where it sits on the screen, on the app's
 * screenshot or a flat background. It opens showing
 * every slot (decision 0030); dragging moves the view, the scroll wheel or
 * two fingers zoom it, and it says how many slots are left outside. While a
 * combo plays, the current slot has an amber ring, and it and used slots
 * their cooldown. An icon is drawn at 40 px in the middle of its 50 px slot, as in
 * the game. With `texts`, each skill's text is one whole line under its icon,
 * as in the game, under the icons of the slots it reaches. A quick slot shows its key
 * at the top of its icon, over the texts. Texts and keys are drawn at every
 * zoom, however small (decision 0046). With `details`, pointing at a slot says
 * what it holds. It is 16:9, or with `fill` as large as
 * the box it is in. With `editing`, every slot with no
 * key to show has its name, and each can be dragged, selected with a press,
 * and moved with the arrow keys. Several are selected with a rectangle or
 * with Ctrl or Shift, and move together (decision 0095). Use
 * `LayoutMiniature` on a card.
 */
export function LayoutView({
  label,
  slots,
  spacing = { rows: 0, columns: 0 },
  grid = false,
  texts = false,
  details = false,
  play = {},
  view,
  fill = false,
  onViewChange,
  editing,
}: LayoutViewProps) {
  // The slots the pointer moves, and where they would be saved if dropped now.
  const [held, setHeld] = useState<readonly SlotMove[]>()
  const [rectangle, setRectangle] = useState<Rectangle>()
  const [pointed, setPointed] = useState<string>()
  const moving = new Map(held?.map(({ name, to }) => [name, to]))
  const placed: ViewSlot[] = slots.map((slot) => ({ ...slot, ...moving.get(slot.name) }))
  const newPlace = editing?.adding && moving.get(editing.adding)
  if (newPlace) placed.push({ name: editing.adding!, ...newPlace })
  const drawn = placed.map((slot) => ({ ...slot, ...drawnAt(slot, spacing) }))
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const { width } = size
  const picture = useContext(ScreenshotContext)
  const ratio = fill && size.height > 0 ? width / size.height : RATIO
  const shown =
    view === null
      ? everySlotView(slots, spacing, ratio)
      : view === 'whole screen'
        ? wholeScreenView(picture ?? userScreen(), ratio)
        : fill
          ? fitView(view, ratio)
          : view
  const selected = editing?.selected ?? []
  const inRectangle = rectangle && touched(rectangle, drawn)
  const marked = new Set(
    held
      ? moving.keys()
      : inRectangle
        ? union(rectangle.adds ? selected : [], inRectangle)
        : selected,
  )
  const outside = drawn.filter((slot) => !isInView(slot, shown)).length

  // The view as last sent, so moves between two renders add up.
  const current = useRef(shown)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const change = useRef(onViewChange)
  const grab = useRef<Grab>(undefined)
  const pressed = useRef<Press>(undefined)
  // Whether the press draws a rectangle now; Escape and a second finger drop it.
  const drawing = useRef(false)
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  // The slot that gets the focus once it is drawn.
  const wantsFocus = useRef<string>(undefined)
  // For the listeners on the window: always of the last render.
  const latest = useRef({ slots, spacing, editing })
  useLayoutEffect(() => {
    current.current = shown
    change.current = onViewChange
    latest.current = { slots, spacing, editing }
    const button = wantsFocus.current && buttons.current.get(wantsFocus.current)
    if (button) {
      button.focus({ preventScroll: true })
      wantsFocus.current = undefined
    }
  })

  function send(next: MiniatureView) {
    current.current = next
    change.current(next)
  }

  // Measured before it is first shown; the observer follows later changes.
  useLayoutEffect(() => {
    const rect = box.current!.getBoundingClientRect()
    setSize({ width: rect.width, height: rect.height })
  }, [])

  useEffect(() => {
    const element = box.current
    if (!element) return
    const observer = new ResizeObserver(([{ contentRect }]) =>
      setSize({ width: contentRect.width, height: contentRect.height }),
    )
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

  /** A point of the window in the layout's px. Outside the picture, the nearest one in it. */
  function layoutPoint(event: { clientX: number; clientY: number }): Point {
    const rect = box.current!.getBoundingClientRect()
    const v = current.current
    const share = (value: number) => Math.min(1, Math.max(0, value))
    return {
      x: v.x + share((event.clientX - rect.left) / rect.width) * v.width,
      y: v.y + share((event.clientY - rect.top) / rect.height) * v.height,
    }
  }

  /** The slot nearest to a point. Of two on top of each other, the upper one. */
  function nearestSlot(point: Point) {
    const beside = (at: number, from: number) => Math.max(from - at, 0, at - (from + ICON))
    let best: { slot: (typeof drawn)[number]; distance: number } | undefined
    for (const slot of drawn) {
      const distance = Math.hypot(beside(point.x, slot.dx), beside(point.y, slot.dy))
      // The selected slots are drawn over the others, then the later ones.
      const upper = distance === best?.distance && !marked.has(best.slot.name)
      if (!best || distance < best.distance || upper) best = { slot, distance }
    }
    return best?.slot
  }

  // A new slot dragged in from its button: the press started outside the
  // picture, so the window follows the pointer.
  const adding = editing?.adding
  useEffect(() => {
    if (!adding) return
    function placeAt(event: globalThis.PointerEvent): IconPosition | undefined {
      const rect = box.current!.getBoundingClientRect()
      const { clientX, clientY } = event
      if (clientX < rect.left || clientX > rect.right) return undefined
      if (clientY < rect.top || clientY > rect.bottom) return undefined
      const { x, y } = layoutPoint(event)
      const { spacing: space, editing: now } = latest.current
      return savedAt({ dx: x - ICON / 2, dy: y - ICON / 2 }, space, now?.snap ?? true)
    }
    function end(at: IconPosition | undefined) {
      setHeld(undefined)
      if (at) wantsFocus.current = adding
      latest.current.editing?.onAdd(at)
    }
    function onMove(event: globalThis.PointerEvent) {
      const at = placeAt(event)
      setHeld(at && [{ name: adding!, to: at }])
    }
    const onUp = (event: globalThis.PointerEvent) => end(placeAt(event))
    const onCancel = () => end(undefined)
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      end(undefined)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)
    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
      window.removeEventListener('keydown', onKeyDown, true)
    }
  }, [adding])

  // Escape puts dragged slots back or drops the rectangle, else takes the
  // selection away. The arrow keys move the selected slots. On the window,
  // because after a press on the page nothing has the focus.
  const unlocked = editing !== undefined
  useEffect(() => {
    if (!unlocked) return
    function onKeyDown(event: KeyboardEvent) {
      const { slots: all, editing: now } = latest.current
      if (!now) return
      if (event.key === 'Escape' && grab.current?.moves) {
        event.preventDefault()
        event.stopPropagation()
        grab.current = { ...grab.current, moves: undefined, over: true }
        setHeld(undefined)
        return
      }
      if (event.key === 'Escape' && drawing.current) {
        event.preventDefault()
        event.stopPropagation()
        drawing.current = false
        setRectangle(undefined)
        return
      }
      const here = event.target === document.body || box.current!.contains(event.target as Node)
      const chosen = all.filter(({ name }) => now.selected.includes(name))
      if (!here || chosen.length === 0) return
      const arrow = ARROWS[event.key]
      if (event.key === 'Escape') {
        event.preventDefault()
        // The slot with the focus keeps it; the box goes away with the focus in it.
        const focused = chosen.find(({ name }) => buttons.current.get(name) === event.target)
        wantsFocus.current = (focused ?? chosen[0]).name
        now.onSelect([])
      } else if (arrow && !event.altKey && !event.metaKey) {
        // The page does not scroll.
        event.preventDefault()
        if (grab.current || drawing.current) return
        now.onMove(
          chosen.map(({ name, dx, dy }) => ({
            name,
            to: { dx: dx + arrow[0] * GRID, dy: dy + arrow[1] * GRID },
          })),
        )
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [unlocked])

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    // The middle button only moves the view, also from a slot.
    const middle = event.pointerType === 'mouse' && event.button === 1
    if (event.pointerType === 'mouse' && event.button !== 0 && !middle) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = { x: event.clientX, y: event.clientY }
    pointers.current.set(event.pointerId, point)
    pressed.current = undefined
    if (pointers.current.size > 1) {
      // A second finger zooms: slots held by the first go back, and its rectangle goes away.
      grab.current = undefined
      setHeld(undefined)
      drawing.current = false
      setRectangle(undefined)
    } else if (editing && !middle) {
      const adds = isHeld(event)
      const at = layoutPoint(event)
      // The grips say where a slot is taken, as the pointer shows: the slot
      // that was pressed, or beside them all, where two overlap, the nearest.
      const target = event.target as Element
      const on = drawn.find(({ name }) => buttons.current.get(name)?.contains(target))
      const onGrip = target.closest(`.${styles.grip}`) !== null
      const slot = on ?? (onGrip ? nearestSlot(at) : undefined)
      if (slot) {
        const { name } = slot
        const only = !adds && !selected.includes(name)
        grab.current = {
          pointerId: event.pointerId,
          name,
          dragged: only ? [name] : union(selected, [name]),
          pressed: adds ? toggled(selected, name) : [name],
          start: point,
          offset: { x: at.x - slot.dx, y: at.y - slot.dy },
        }
      } else {
        pressed.current = {
          pointerId: event.pointerId,
          start: point,
          clears: !adds,
          rectangle: adds || editing.dragging === 'select' ? at : undefined,
          adds,
        }
      }
    }
  }

  /** Moves the slots held by this pointer, once it is really dragged. */
  function drag(slot: Grab, event: PointerEvent<HTMLDivElement>) {
    if (slot.over || !editing) return
    const moved = Math.hypot(event.clientX - slot.start.x, event.clientY - slot.start.y)
    if (!slot.moves && moved < DRAG_PX) return
    const { x, y } = layoutPoint(event)
    slot.moves = movedTogether(
      slots.filter(({ name }) => slot.dragged.includes(name)),
      slot.name,
      { dx: x - slot.offset.x, dy: y - slot.offset.y },
      spacing,
      editing.snap,
    )
    setHeld(slot.moves)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const before = pointers.current.get(event.pointerId)
    if (!before || !box.current) return
    if (grab.current?.pointerId === event.pointerId) {
      pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
      drag(grab.current, event)
      return
    }
    const press = pressed.current
    if (press?.pointerId === event.pointerId) {
      const { start, rectangle: from, adds } = press
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y) >= DRAG_PX
      if (from) {
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
        // Once only: a rectangle that Escape dropped does not start again.
        if (moved && !press.drawn) {
          press.drawn = true
          drawing.current = true
        }
        if (drawing.current) setRectangle({ from, to: layoutPoint(event), adds })
        return
      }
      if (moved) pressed.current = undefined
    }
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
    const lifted = event.type !== 'pointercancel'
    const press = pressed.current
    if (press?.pointerId === event.pointerId) {
      pressed.current = undefined
      if (drawing.current && press.rectangle) {
        drawing.current = false
        setRectangle(undefined)
        const to = layoutPoint(event)
        const names = touched({ from: press.rectangle, to, adds: press.adds }, drawn)
        if (lifted) editing?.onSelect(press.adds ? union(selected, names) : names)
      } else if (lifted && press.clears && !press.drawn) {
        // A press beside every slot takes the selection away.
        editing?.onSelect([])
      }
    }
    const slot = grab.current
    if (slot?.pointerId !== event.pointerId) return
    grab.current = undefined
    setHeld(undefined)
    if (slot.over || !lifted || !editing) return
    if (slot.moves) editing.onMove(slot.moves)
    wantsFocus.current = slot.name
    editing.onSelect(slot.moves ? slot.dragged : slot.pressed)
  }

  /** The keyboard's press of a slot; a pointer's has selected it already, when it was lifted. */
  function onSlotClick(event: MouseEvent, name: string) {
    if (event.detail === 0) editing?.onSelect(isHeld(event) ? toggled(selected, name) : [name])
  }

  const scale = width > 0 ? width / shown.width : 0
  const keySize = Math.min(KEY_TEXT_PX, (KEY_TEXT_PX * ICON * scale) / KEY_ICON_PX)
  const columnGap = GRID * (1 + spacing.columns / 100)
  const rowGap = GRID * (1 + spacing.rows / 100)

  const detailed = details ? drawn.find(({ name }) => name === pointed) : undefined
  // The box goes away while slots are dragged or a rectangle is drawn.
  const boxed =
    held || rectangle || selected.length !== 1
      ? undefined
      : drawn.find(({ name }) => name === selected[0])
  // Where the slots that move together were.
  const left = moving.size > 1 ? slots.filter(({ name }) => moving.has(name)) : []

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
      className={[
        styles.view,
        fill && styles.fill,
        editing && styles.editing,
        (editing?.dragging === 'select' || rectangle) && styles.selecting,
        marked.size > 1 && styles.several,
      ]
        .filter(Boolean)
        .join(' ')}
      // The browser's own scrolling with the middle button.
      onMouseDown={(event) => event.button === 1 && event.preventDefault()}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Screenshot view={shown} />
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
      {left.map((slot) => (
        <span
          key={`${slot.name}left`}
          aria-hidden="true"
          className={styles.left}
          style={place({ ...slot, ...drawnAt(slot, spacing) })}
        />
      ))}
      {/* Before every slot: an icon covers the text of another slot, as in the game. The labels say them. */}
      {texts &&
        scale > 0 &&
        drawn.map(
          (slot) =>
            slot.text &&
            (play[slot.name]?.current || play[slot.name]?.seconds === undefined) && (
              <span
                key={`${slot.name}text`}
                aria-hidden="true"
                className={styles.text}
                style={{ ...place({ ...slot, dy: slot.dy + ICON }), fontSize: TEXT * scale }}
              >
                {slot.text}
              </span>
            ),
        )}
      {drawn.map((slot) => {
        const state = play[slot.name]
        const shared = {
          'aria-label': slotLabel(slot, texts, state),
          className: [
            styles.slot,
            !slot.skill && !slot.tile && styles.empty,
            state?.current && styles.current,
            editing && marked.has(slot.name) && styles.selected,
          ]
            .filter(Boolean)
            .join(' '),
        }
        const content = (
          <>
            {/*
              Before the icon and apart from it, as in the label: "C1, 2124, …"
              for a skill with no icon. The space is not drawn.
            */}
            {editing && !slot.hotkey && (
              <>
                <span aria-hidden="true" className={styles.name} style={{ fontSize: NAME * scale }}>
                  {slot.name}
                </span>{' '}
              </>
            )}
            {slot.skill || slot.tile ? (
              // The game draws the icon at 40 px in the middle of its 50 px slot.
              <span className={styles.art}>
                <SkillIcon code={slot.skill ?? slot.tile!.text} src={slot.icon} size="fill" />
              </span>
            ) : (
              editing && <PlusIcon aria-hidden weight="bold" className={styles.plus} />
            )}
            {state?.seconds !== undefined && (
              <span
                aria-hidden="true"
                className={styles.cooldown}
                style={{ '--left': `${(state.left ?? 0) * 100}%` } as CSSProperties}
              >
                {state.seconds}
              </span>
            )}
            {/* The label says it in words. */}
            {slot.times && (
              <span
                className={styles.times}
                style={{ fontSize: NAME * scale }}
                data-times={slot.times}
              />
            )}
          </>
        )
        return editing ? (
          // A bit bigger than the icon: what a drag takes the slot by.
          <div key={slot.name} className={styles.grip} style={place(slot)}>
            <button
              {...shared}
              ref={(element) => {
                if (element) buttons.current.set(slot.name, element)
                else buttons.current.delete(slot.name)
              }}
              type="button"
              aria-pressed={marked.has(slot.name)}
              onClick={(event) => onSlotClick(event, slot.name)}
            >
              {content}
            </button>
          </div>
        ) : (
          <span
            key={slot.name}
            {...shared}
            style={place(slot)}
            role="img"
            onPointerEnter={() => setPointed(slot.name)}
            onPointerLeave={() => setPointed(undefined)}
          >
            {content}
          </span>
        )
      })}
      {/* Over the texts, so a key can always be read. */}
      {scale > 0 &&
        drawn.map(
          (slot) =>
            slot.hotkey && (
              <span
                key={`${slot.name}hotkey`}
                aria-hidden="true"
                className={styles.hotkey}
                style={place(slot)}
              >
                <span style={{ fontSize: keySize }}>
                  {/* Too wide for its icon, it breaks after the "+" only. */}
                  {slot.hotkey.split(/(?<=\+) /).map((part, i) => (
                    <Fragment key={part}>
                      {i > 0 && ' '}
                      <span className={styles.part}>{part}</span>
                    </Fragment>
                  ))}
                </span>
              </span>
            ),
        )}
      {rectangle && (
        <span
          aria-hidden="true"
          className={styles.rectangle}
          style={{
            left: (Math.min(rectangle.from.x, rectangle.to.x) - shown.x) * scale,
            top: (Math.min(rectangle.from.y, rectangle.to.y) - shown.y) * scale,
            width: Math.abs(rectangle.to.x - rectangle.from.x) * scale,
            height: Math.abs(rectangle.to.y - rectangle.from.y) * scale,
          }}
        />
      )}
      {detailed && scale > 0 && (
        <div className={styles.details} style={detailsPlace(detailed, shown, scale)}>
          <SlotDetails slot={detailed} />
        </div>
      )}
      {boxed && editing?.box && scale > 0 && (
        <div
          className={styles.box}
          style={boxPlace(boxed, drawn, shown, scale)}
          // Nothing pressed in it moves the view.
          onPointerDown={(event) => event.stopPropagation()}
        >
          {editing.box}
        </div>
      )}
      {outside > 0 && <span className={styles.outside}>+{outside} outside</span>}
    </div>
  )
}
