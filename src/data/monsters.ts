// The HP of the monsters of a zone, for combos that end when one dies
// (decisions 0064, point 3, and 0077). Measured from videos: research-data-files.md,
// "monster-hp.json". No component.
import hpFile from '../../docs/research/damage/monster-hp.json'

export type Monster = {
  /** Its zone, as in parameters.json. */
  zone: string
  /** As listed: "Whole pack", "Titan". */
  name: string
  /** It, in a sentence: "the whole pack", "Titan". */
  one: string
  /** As measured: a combo needs `damageNeeded`. */
  hp: number
  /** The monster of a pack the HP is of. */
  toughest?: string
  /** What the HP is the average of: "the pack". */
  average?: string
  less_sure?: boolean
  /** The videos the HP was read from, or our own test. */
  sources: readonly string[]
}

/** Monsters that always come together count as one: the pack is dead when its toughest one is. */
const PACK = { name: 'Whole pack', one: 'the whole pack' }
export const MONSTERS: readonly Monster[] = hpFile.monsters.map((entry) =>
  entry.name === undefined ? { ...entry, ...PACK } : entry,
)

/** Added to a measured HP, in %: it is an estimate, and attacks can miss (decision 0077, point 2). */
export const EXTRA = 10
/** The damage each monster must take for all of them to die. */
export const damageNeeded = ({ hp }: Monster) => Math.round((hp * (100 + EXTRA)) / 100)

/** The monsters of a zone whose HP is known, its pack first. */
export const monstersOf = (zone: string): readonly Monster[] =>
  MONSTERS.filter((monster) => monster.zone === zone)

/** Whether a zone needs a blessing, which no figure counts. */
export const needsBlessing = (zone: string) => hpFile.blessing.includes(zone)
