// The Rows and Columns spacing the layout view had last in this browser tab.
// The spacing is a view setting and is not saved with a layout; Apply layout
// starts on it (decision 0041, row 3).
import type { Spacing } from './layoutEditing.ts'

const KEY = 'bdo-combo:spacing'

const isPercent = (value: unknown) =>
  typeof value === 'number' && Number.isInteger(value / 5) && value >= 0 && value <= 100

/** 0% for both when the tab has shown no layout yet. */
export function lastSpacing(): Spacing {
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Partial<Spacing> | null
    if (kept && isPercent(kept.rows) && isPercent(kept.columns)) {
      return { rows: kept.rows!, columns: kept.columns! }
    }
  } catch {
    // Storage turned off, or not what the app wrote: as if there were none.
  }
  return { rows: 0, columns: 0 }
}

export function keepSpacing(spacing: Spacing) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(spacing))
  } catch {
    // Storage turned off: Apply layout starts on 0%.
  }
}
