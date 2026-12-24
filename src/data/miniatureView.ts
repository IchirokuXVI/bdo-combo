// Which part of the screen a card's layout miniature shows. The rule and a
// worked example: specs/app-screens.md, "The layout miniature on a card".
import type {
  MiniatureLayout,
  MiniatureSlot,
  MiniatureView,
} from '../components/LayoutMiniature/LayoutMiniature.tsx'

/** A slot's icon: its top-left corner from the screen centre, px at UI scale 1.00. */
export type IconPosition = { dx: number; dy: number }

/** An icon is 50 px at UI scale 1.00 (app-screens.md, "Spacing and the grid"). */
const ICON = 50
/** The view is never smaller than the middle half of a 1920 x 1080 screen. */
const MIN_WIDTH = 960
export const RATIO = 16 / 9
/** Room left around the icons: half an icon. */
const MARGIN = ICON / 2
/** At most this share of the icons may be left out in all... */
const MAX_LEFT_OUT = 0.15
/** ...and each step must leave at most this share of the area before it. */
const MAX_AREA_SHARE = 0.5

/**
 * Width of the smallest box of a shape (16:9 is `RATIO`) that holds at least `count` icons whole,
 * found by trying every icon's left edge with every icon's top edge as the
 * box's corner: the smallest box can always be moved until it touches both.
 */
function smallestBox(icons: readonly IconPosition[], count: number, ratio: number) {
  let best: { x: number; y: number; width: number } | undefined
  for (const left of icons) {
    for (const top of icons) {
      const widths = icons
        .filter((icon) => icon.dx >= left.dx && icon.dy >= top.dy)
        .map((icon) =>
          Math.max(icon.dx + ICON - left.dx, (icon.dy + ICON - top.dy) * ratio),
        )
        .sort((a, b) => a - b)
      if (widths.length < count) continue
      const width = widths[count - 1]
      if (!best || width < best.width) best = { x: left.dx, y: top.dy, width }
    }
  }
  return best!
}

export type ViewOptions = {
  /**
   * Leave no icon out (step 2 skipped): the view of the combo and layout
   * page and the full screen, which show every slot (decision 0030).
   */
  every?: boolean
  /** Width by height of the view. Default 16:9; the full screen has its window's (decision 0051). */
  ratio?: number
}

/**
 * The view of a layout: the smallest 16:9 box around all icons; then icons
 * are left out, the fewest that halve the box's area each time, while that
 * is possible with at most 15% left out in all (unless `every`); then
 * half an icon of margin, and never smaller than 960 x 540, keeping its
 * centre. A view of another shape holds at least as much, both ways. With no
 * icon, the middle of the screen.
 */
export function miniatureView(
  icons: readonly IconPosition[],
  options: ViewOptions = {},
): MiniatureView {
  const { ratio = RATIO } = options
  // For a wider shape than 16:9 the height is what limits it.
  const wider = Math.max(1, ratio / RATIO)
  const minWidth = MIN_WIDTH * wider
  if (icons.length === 0) {
    const height = minWidth / ratio
    return { x: -minWidth / 2, y: -height / 2, width: minWidth, height }
  }
  // Leave out the fewest icons that halve the area, and again from there,
  // while each step halves it and at most 15% are left out in all.
  let box = smallestBox(icons, icons.length, ratio)
  let count = icons.length
  const fewest = Math.ceil(icons.length * (1 - MAX_LEFT_OUT))
  for (let halved = !options.every; halved; ) {
    halved = false
    for (let fewer = count - 1; fewer >= fewest; fewer--) {
      const smaller = smallestBox(icons, fewer, ratio)
      if (smaller.width ** 2 <= box.width ** 2 * MAX_AREA_SHARE) {
        box = smaller
        count = fewer
        halved = true
        break
      }
    }
  }

  // The box found is anchored at its corner; centre it on what it holds.
  const inside = icons.filter(
    (icon) =>
      icon.dx >= box.x &&
      icon.dy >= box.y &&
      icon.dx + ICON <= box.x + box.width &&
      icon.dy + ICON <= box.y + box.width / ratio,
  )
  const left = Math.min(...inside.map((icon) => icon.dx))
  const right = Math.max(...inside.map((icon) => icon.dx + ICON))
  const top = Math.min(...inside.map((icon) => icon.dy))
  const bottom = Math.max(...inside.map((icon) => icon.dy + ICON))

  const width = Math.max(box.width + 2 * MARGIN * wider, minWidth)
  const height = width / ratio
  return {
    x: (left + right) / 2 - width / 2,
    y: (top + bottom) / 2 - height / 2,
    width,
    height,
  }
}

/** Whether an icon is whole inside the view. Icons that are not are not drawn. */
export function isInView(icon: IconPosition, view: MiniatureView): boolean {
  return (
    icon.dx >= view.x &&
    icon.dy >= view.y &&
    icon.dx + ICON <= view.x + view.width &&
    icon.dy + ICON <= view.y + view.height
  )
}

/** From the top of a slot to the bottom of the text under it, with room to spare. */
const TEXT_BOTTOM = 70

/**
 * What a miniature shows of these slots: its view, and the slots whole inside
 * it. With `texts` the view grows until it holds the texts of its slots too.
 */
export function picture(slots: readonly MiniatureSlot[], texts = false): MiniatureLayout {
  const view = miniatureView(slots)
  const shown = slots.filter((slot) => isInView(slot, view))
  const lowest = texts
    ? Math.max(...shown.filter(({ text }) => text).map(({ dy }) => dy + TEXT_BOTTOM))
    : -Infinity
  const over = lowest - (view.y + view.height)
  if (over <= 0) return { view, slots: shown }
  const wider = over * RATIO
  return {
    view: {
      x: view.x - wider / 2,
      y: view.y,
      width: view.width + wider,
      height: view.height + over,
    },
    slots: shown,
  }
}
