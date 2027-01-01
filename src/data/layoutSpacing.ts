// The spacing a layout remembers: finding it in its places, taking it out of
// them and putting it back. No storage and no component. The rules:
// specs/app-screens.md, "The spacing a saved layout remembers".
import { drawnAt, ICON, placedSlots, savedAt, type LayoutSlots, type Spacing } from './layoutEditing.ts'
import type { IconPosition } from './miniatureView.ts'
import type { LayoutSlot } from './researchData.ts'

/** Two slots are in one row, or one column, when they overlap by more than this, px. */
const OVERLAP = 2

/**
 * The spacing the places have, from the two nearest slots of a column (rows)
 * and of a row (columns): `D / 50 - 1`, to the nearest 5%, from 0 to 100%.
 */
export function findSpacing(slots: readonly IconPosition[]): Spacing {
  const percent = (along: 'dx' | 'dy', across: 'dx' | 'dy') => {
    let nearest: number | undefined
    slots.forEach((one, i) => {
      for (const other of slots.slice(i + 1)) {
        if (ICON - Math.abs(one[across] - other[across]) <= OVERLAP) continue
        const distance = Math.abs(one[along] - other[along])
        if (nearest === undefined || distance < nearest) nearest = distance
      }
    })
    if (nearest === undefined) return 0
    return Math.min(100, Math.max(0, Math.round((nearest / ICON - 1) * 20) * 5))
  }
  return { rows: percent('dy', 'dx'), columns: percent('dx', 'dy') }
}

/** Far below what a screen can show: it only takes the noise of the division away. */
const exact = (px: number) => Math.round(px * 1000) / 1000

const moved = <Slots extends LayoutSlots>(
  layout: Slots,
  to: (at: IconPosition) => IconPosition,
): Slots => {
  const move = (slot: LayoutSlot): LayoutSlot => {
    // Not shown on the layout: it has no place to move.
    if (slot.dx === undefined) return slot
    const { dx, dy } = to(slot)
    return { ...slot, dx: exact(dx), dy: exact(dy) }
  }
  return { ...layout, cd: layout.cd.map(move), qs: layout.qs.map(move) }
}

/**
 * The layout with its spacing beside its places: the one saved, else the one
 * its places have, taken out of them.
 */
export function withSpacing<Slots extends LayoutSlots>(layout: Slots): Slots & { spacing: Spacing } {
  const { spacing } = layout
  if (spacing) return { ...layout, spacing }
  const found = findSpacing(placedSlots([...layout.cd, ...layout.qs]))
  return { ...moved(layout, (at) => savedAt(at, found, false)), spacing: found }
}

/** The layout with each slot where it is drawn at its own spacing, for a picture with none. */
export function asDrawn<Slots extends LayoutSlots>(layout: Slots): Slots {
  const { spacing } = layout
  return spacing ? moved(layout, (at) => drawnAt(at, spacing)) : layout
}

/**
 * What Rows and Columns start on. None when nothing was saved and the places
 * have no spacing: then they start as they did before.
 */
export function ownSpacing(layout: LayoutSlots): Spacing | undefined {
  if (layout.spacing) return layout.spacing
  const found = findSpacing(placedSlots([...layout.cd, ...layout.qs]))
  return found.rows > 0 || found.columns > 0 ? found : undefined
}
