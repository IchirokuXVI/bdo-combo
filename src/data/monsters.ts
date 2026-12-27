// The HP of the monsters of a zone, for combos that end when one dies
// (decision 0064, point 3). Measured from public videos: research-data-files.md,
// "monster-hp.json". No component.
import hpFile from '../../docs/research/damage/monster-hp.json'

export type Monster = {
  /** Its zone, as in parameters.json. */
  zone: string
  /** As listed: "Sinners". */
  name: string
  /** One of them, in a sentence: "a Sinner". */
  one: string
  hp: number
  /** What the HP is the average of: "a pack". */
  average?: string
  less_sure?: boolean
  /** The videos the HP was read from, or our own test. */
  sources: readonly string[]
}

export const MONSTERS: readonly Monster[] = hpFile.monsters

/** The monsters of a zone whose HP is known. */
export const monstersOf = (zone: string): readonly Monster[] =>
  MONSTERS.filter((monster) => monster.zone === zone)

/** Whether a zone needs a blessing, which no figure counts. */
export const needsBlessing = (zone: string) => hpFile.blessing.includes(zone)
