// How combos are ordered, on Browse and in Change combo (app-screens.md,
// "Details that come from the approved mocks").

/** What combos are ordered by. */
export type ComboOrder = 'dps' | 'duration'

/** `down`: highest or longest first. `up`: turned round. */
export type ComboDirection = 'down' | 'up'

export type ComboFilterValues = {
  /** Show loops only. */
  loopsOnly: boolean
  /** Starts on DPS, highest first. */
  order: ComboOrder
  direction: ComboDirection
}

type Combo = { kind: string; dps?: number; duration?: number }

/**
 * The combos a filter leaves, in its order. A combo with no figure counts as
 * 0 (owner, 2026-12-18); equal figures keep the order they came in.
 */
export function filteredCombos<T extends Combo>(
  combos: readonly T[],
  { loopsOnly, order, direction }: ComboFilterValues,
): T[] {
  const sign = direction === 'down' ? -1 : 1
  return combos
    .filter((combo) => !loopsOnly || combo.kind === 'loop')
    .sort((a, b) => sign * ((a[order] ?? 0) - (b[order] ?? 0)))
}
