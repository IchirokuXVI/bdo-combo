// The stats in a saved combo and in a shared link (decision 0098, points 4 and
// 6; saved-data.md, "The stats of a combo"): a shape of their own, so that a
// change of the browser's settings changes no saved item. They are kept as
// they were saved; what the app no longer has is left out where they are used.
import { specFolder } from './gameSkills.ts'
import type { ClassSpec } from './classes.ts'
import type { Parameters, TypedStats } from './parameters.ts'
import { parametersIn, savedMonster } from './parametersKept.ts'

export type SavedStats = {
  typed: Readonly<Record<keyof TypedStats, string>>
  attackSpeedLevel: number
  critRateLevel: number
  /** A zone by its `id` in parameters.json, or a custom DP. */
  monster?: { zone: string } | { dp: number }
  ticks: readonly string[]
  alwaysOn: readonly string[]
  /** The rows of the combo's own class and spec. */
  addOns: readonly { skill?: number; addOns: readonly string[] }[]
}

/** The user's stats as a combo of a class and spec keeps them. */
export function toSavedStats(parameters: Parameters, of: ClassSpec): SavedStats {
  const { monster, addOns, ...rest } = parameters
  return {
    ...rest,
    ...(monster && { monster: savedMonster(monster) }),
    addOns: addOns[specFolder(of)] ?? [],
  }
}

const inUse = new WeakMap<SavedStats, Parameters>()

/**
 * Saved stats as the figures use them: a zone, tick or add-on that is gone is
 * left out here, and only here. The same stats give the same object, because
 * figures are remembered by it.
 */
export function statsInUse(stats: SavedStats, of: ClassSpec): Parameters {
  const known = inUse.get(stats)
  if (known) return known
  const made = parametersIn({ ...stats, addOns: { [specFolder(of)]: stats.addOns } })
  inUse.set(stats, made)
  return made
}
