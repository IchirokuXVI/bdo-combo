// The ticks of "Equipment and buffs" and of "Always on" in Parameters
// (decision 0058, points 5, 6 and 13; decision 0059, point 7; decision 0084;
// screen 183).
// A tick has an id of ours, which is kept in the user's browser, and points
// to item numbers: every value comes from parameters.json and buffs.json
// (research-data-files.md), none is typed here. No component.
import parametersFile from '../../docs/research/damage/parameters.json'
import type { AddOnKind } from './parameters.ts'
import { withOneSpeed } from './classPassives.ts'
import { BUFFS, type Gives } from './skillData.ts'

/** A zone of parameters.json. */
export type ParameterZone = {
  /** What saved stats name it by. Never renamed or used again (decision 0098, point 6). */
  id: string
  name: string
  /** `edania`, `human`, `demihuman`, `kamasylvia` or `none`. */
  monster_type: string
  /** What the monsters take off the player's AP: shown as "Monster DP". */
  reduction: number
  /** The AP Cap: above it AP counts for `over_cap` of its value. */
  cap: number
  over_cap: number
}

type Item = {
  no: number
  name: string
  group: string
  gives: Gives
  /** Levels, not shares. They change no figure (0058, point 4). */
  levels?: Gives
  /** Monster type → AP against it. */
  species_ap?: Gives
  /** What two of it give on top. */
  pair?: Gives
}

/** A piece of gear or a reforge stone: `count` of them are worn. */
type Gear = { name: string; group: string; count: number; gives: Gives; levels?: Gives }

type LightstoneSet = { name: string; gives: Gives; with_amplified: Gives }

/** docs/research/damage/parameters.json (research-data-files.md, "parameters.json"). */
export type ParametersFile = {
  zones: readonly ParameterZone[]
  items: readonly Item[]
  gear: readonly Gear[]
  lightstone_sets: readonly LightstoneSet[]
  /** `seconds` on a skill of tier 1, 2 and 3. */
  addons: readonly { gives: Gives; seconds: readonly number[] }[]
  /** The share that levels 0 to 5 give. */
  levels: { attack_speed: readonly number[]; crit_rate: readonly number[] }
}

export const PARAMETERS = parametersFile as unknown as ParametersFile

/**
 * Shares are added as whole hundredths of a percent, so that 0.2 + 0.05 +
 * 0.02 is 27% and not 0.27000000000000002: a combo can work up to exactly
 * the user's attack speed.
 */
export const UNITS = 10000

export const toUnits = (share: number) => Math.round(share * UNITS)

export type TickRule = 'any' | 'one'

export type Tick = {
  /** Ours, and kept in the user's browser: never renamed. */
  id: string
  name: string
  /**
   * Whether the game's stats window has it: gear, reforge stones, crystals and
   * lightstones. A typed stat then has it already (0084, point 6). The others
   * come on top of a typed stat.
   */
  inWindow: boolean
  /**
   * What it counts for, as parameters.json and buffs.json name it: AP in
   * points (`all_ap`, `monster_ap`), the others as shares. Two of a crystal
   * and the bonus of the pair are in it. Left out: what is not counted
   * (displayed AP, accuracy, casting speed), and the AP of gear, crystals,
   * alchemy stones and lightstones (0058, point 5).
   */
  gives: Gives
  /** A draught against one type of monster: monster type → AP (0058, point 6). */
  speciesAp?: Gives
  /** The levels it gives. Shown only: the level chosen counts (0058, point 4). */
  levels?: Gives
  /** The item numbers it stands for, one for each worn. None for gear, reforge stones, a lightstone set and the two buffs. */
  items: readonly number[]
}

export type TickGroup = {
  id: string
  name: string
  /** `one`: a tick takes the others of the group away. */
  rule: TickRule
  /** Said after the name, where the rule alone does not say it. */
  note?: string
  ticks: readonly Tick[]
}

/** What a consumable counts for. Gear counts for the same without the AP. */
const AP = ['all_ap', 'monster_ap']
const COUNTED = [
  ...AP,
  'crit_rate',
  'crit_damage',
  'attack_speed',
  'back_damage',
  'down_damage',
  'air_damage',
  'special_damage',
]
/** What no figure counts, of a buff too. */
const NOT_COUNTED = ['displayed_ap', 'accuracy', 'casting_speed']

function counted(gives: Gives, ap: boolean, times = 1, pair: Gives = {}): Gives {
  const result: Record<string, number> = {}
  for (const key of COUNTED) {
    if (!(key in gives) || (!ap && AP.includes(key))) continue
    result[key] = AP.includes(key)
      ? gives[key] * times
      : (toUnits(gives[key]) * times + toUnits(pair[key] ?? 0)) / UNITS
  }
  return result
}

function item(no: number): Item {
  const found = PARAMETERS.items.find((one) => one.no === no)
  if (!found) throw new Error(`parameters.json has no item ${no}`)
  return found
}

/** A consumable or a buff of a house: it gives all it has. */
function consumable(id: string, no: number, name?: string): Tick {
  const from = item(no)
  return {
    id,
    // "[Party] Harmony Draught - Edania" is shown without its mark.
    name: name ?? from.name.replace(/^\[[^\]]+\] /, ''),
    inWindow: false,
    gives: counted(from.gives, true),
    ...(from.species_ap && { speciesAp: from.species_ap }),
    ...(from.levels && { levels: from.levels }),
    items: [no],
  }
}

/** A crystal: `count` of one item, with the bonus of the pair when there are two. No AP. */
function crystal(id: string, no: number, count = 1, name?: string): Tick {
  const from = item(no)
  return {
    id,
    name: name ?? from.name,
    inWindow: true,
    gives: counted(from.gives, false, count, count === 2 ? from.pair : undefined),
    items: Array.from({ length: count }, () => no),
  }
}

/** An alchemy stone: a buff, so it comes on top of a typed stat. No AP. */
const alchemyStone = (id: string, no: number): Tick => ({ ...crystal(id, no), inWindow: false })

/** Gear or reforge stones: as many as are worn, of one entry of `gear`. No AP (0084, point 9). */
function gear(id: string, of: string, name: string = of): Tick {
  const found = PARAMETERS.gear.find((one) => one.name === of)
  if (!found) throw new Error(`parameters.json has no gear ${of}`)
  return {
    id,
    name,
    inWindow: true,
    gives: counted(found.gives, false, found.count),
    ...(found.levels && { levels: found.levels }),
    items: [],
  }
}

/** A lightstone set with its amplified stones, which is given without AP. */
function lightstones(id: string, name: string): Tick {
  const found = PARAMETERS.lightstone_sets.find((one) => one.name === name)
  if (!found) throw new Error(`parameters.json has no lightstone set ${name}`)
  return { id, name, inWindow: true, gives: counted(found.with_amplified, false), items: [] }
}

/** The ids of the two buffs of the first group (0058, point 13). */
export const RAGE_TICK = 'black-spirits-rage'
export const CLASS_BUFF_TICK = 'class-buff'
const BUFFS_GROUP = 'rage-and-class-buff'

/** The groups of items, in the order of screen 183. The first group depends on the class: `tickGroups`. */
export const ITEM_GROUPS: readonly TickGroup[] = [
  {
    id: 'meal',
    name: 'Meal',
    rule: 'one',
    ticks: [consumable('simple-cron-meal', 9692), consumable('exquisite-cron-meal', 9693)],
  },
  {
    id: 'draught',
    name: 'Draught',
    rule: 'one',
    ticks: [
      consumable('harmony-draught', 1399),
      consumable('harmony-draught-edania', 1407),
      consumable('harmony-draught-demihuman', 1403),
      consumable('harmony-draught-human', 1401),
      consumable('harmony-draught-kamasylvia', 1405),
      consumable('frenzy-draught', 795),
      consumable('frenzy-draught-of-corruption', 1051),
    ],
  },
  {
    id: 'perfume',
    name: 'Perfume',
    rule: 'one',
    ticks: [
      consumable('perfume-of-envy', 1411),
      consumable('perfume-of-courage', 734),
      consumable('perfume-of-tenacity', 1413),
      consumable('perfume-of-deep-sea', 771),
    ],
  },
  {
    id: 'villa-church-furniture',
    name: 'Villa, church and furniture',
    rule: 'any',
    ticks: [
      consumable('villa-buff', 43706, 'Villa buff'),
      consumable('church-buff', 761879, 'Church buff'),
      // The other pieces of AP furniture give the same.
      consumable('ap-furniture', 3013, 'AP furniture'),
    ],
  },
  {
    id: 'alchemy-stone',
    name: 'Alchemy stone',
    rule: 'one',
    ticks: [
      alchemyStone('vells-heart', 45332),
      alchemyStone('resplendent-vells-heart', 761839),
      alchemyStone('splendid-vells-heart', 761840),
      alchemyStone('shining-vells-heart', 761841),
    ],
  },
  {
    id: 'weapons-and-rings',
    name: 'Weapons and rings',
    rule: 'any',
    ticks: [
      gear('sovereign-main-weapon', 'Sovereign main weapon'),
      gear('sovereign-sub-weapon', 'Sovereign sub-weapon'),
      gear('fiery-awakening-weapon', 'Fiery awakening weapon'),
      gear('ekleta-rings', 'Sunstarved Ekleta Ring', '2 Sunstarved Ekleta Rings'),
    ],
  },
  {
    id: 'reforge-stones',
    name: 'Reforge stones',
    rule: 'any',
    note: 'Three of a kind, one in each weapon',
    ticks: [
      gear('stones-crit-damage', 'Reforge stone, critical hit damage', '3 stones of critical hit damage'),
      gear('stones-back-damage', 'Reforge stone, back attack damage', '3 stones of back attack damage'),
      gear('stones-crit-rate', 'Reforge stone, critical hit rate', '3 stones of critical hit rate'),
    ],
  },
  {
    id: 'damage-crystals',
    name: 'Damage crystals',
    rule: 'one',
    ticks: [
      crystal('corrupted-magic-crystals', 15672, 2, '2 Corrupted Magic Crystals'),
      crystal('covert-dark-crystals', 15254, 2, '2 Covert Dark Crystals'),
    ],
  },
  {
    id: 'other-crystals',
    name: 'Other crystals',
    rule: 'any',
    ticks: [
      crystal('ahkrad-crystals', 15279, 2, "2 Crystals of Void - Ah'krad"),
      crystal('olucas-crystals', 15691, 2, '2 Glorious Crystals of Gallantry - Olucas'),
      crystal('decimation-crystals', 15298, 2, '2 Fused Crystals of Decimation'),
      crystal('girins-tear', 15736),
    ],
  },
  {
    id: 'lightstone-set',
    name: 'Lightstone set',
    rule: 'one',
    ticks: [
      lightstones('vicious-shadows', 'Vicious Shadows'),
      lightstones('all-out-attack', 'All-Out-Attack'),
      lightstones('deathblow', 'Deathblow'),
      lightstones('target-openings', 'Target Openings'),
      lightstones('crocodiles-tooth', 'Crocodiles Tooth'),
    ],
  },
]

const shown = (gives: Gives): Gives =>
  Object.fromEntries(Object.entries(gives).filter(([key]) => !NOT_COUNTED.includes(key)))

/** Whether a class and spec folder (`ninja-succession`) has Black Spirit's Rage. */
export const hasRage = (folder: string) => !BUFFS.rage.except?.includes(folder)

/**
 * Every group of "Equipment and buffs" for a class and spec folder. The
 * first has Black Spirit's Rage, unless the class has none, and the class
 * buff under the name of its skill, unless none is known.
 */
export function tickGroups(folder: string): readonly TickGroup[] {
  const classBuff = BUFFS.class_buffs[folder]
  const buffs: Tick[] = []
  if (hasRage(folder)) {
    buffs.push({
      id: RAGE_TICK,
      name: BUFFS.rage.name,
      inWindow: false,
      gives: shown(BUFFS.rage.gives),
      items: [],
    })
  }
  if (classBuff) {
    buffs.push({
      id: CLASS_BUFF_TICK,
      name: classBuff.name,
      inWindow: false,
      gives: shown(classBuff.gives),
      items: [],
    })
  }
  return [
    {
      id: BUFFS_GROUP,
      name: "Black Spirit's Rage and class buff",
      rule: 'any',
      ticks: buffs,
    },
    ...ITEM_GROUPS,
  ]
}

const ITEM_TICKS = new Map(
  ITEM_GROUPS.flatMap((group) => group.ticks.map((tick) => [tick.id, { tick, group }] as const)),
)

/** Whether an id is a tick of some class: an item, Black Spirit's Rage or the class buff. */
export const isTick = (id: string) =>
  id === RAGE_TICK || id === CLASS_BUFF_TICK || ITEM_TICKS.has(id)

/**
 * The ticked ids after one is ticked or unticked. In a group that is "One
 * at a time" or "One pair at a time" a tick takes the others away.
 */
export function setTick(ticks: readonly string[], id: string, on: boolean): string[] {
  if (!isTick(id)) return [...ticks]
  const group = ITEM_TICKS.get(id)?.group
  const others =
    on && group?.rule === 'one' ? group.ticks.map((tick) => tick.id) : []
  const rest = ticks.filter((one) => one !== id && !others.includes(one))
  return on ? [...rest, id] : rest
}

/** Ticked at the start (0084, points 2 and 3). Black Spirit's Rage and the class buff are off (point 13). */
export const DEFAULT_TICKS: readonly string[] = [
  'simple-cron-meal',
  'harmony-draught-edania',
  'perfume-of-envy',
  'villa-buff',
  'church-buff',
  'vells-heart',
  'sovereign-main-weapon',
  'sovereign-sub-weapon',
  'fiery-awakening-weapon',
  'ekleta-rings',
  'stones-crit-damage',
  'stones-back-damage',
  'corrupted-magic-crystals',
  'ahkrad-crystals',
  'girins-tear',
  'decimation-crystals',
  'vicious-shadows',
]

/** The stats that passives, gear and buffs add to, with the name each has in the data files. */
const MADE = {
  critRate: 'crit_rate',
  critDamage: 'crit_damage',
  attackSpeed: 'attack_speed',
  backDamage: 'back_damage',
  downDamage: 'down_damage',
  airDamage: 'air_damage',
} as const

export type MadeStat = keyof typeof MADE

export const MADE_STATS = Object.keys(MADE) as MadeStat[]

/** All special attack damage is in these four, as in the game's window (0084, point 7). */
const SPECIAL: readonly MadeStat[] = ['critDamage', 'backDamage', 'downDamage', 'airDamage']

/** What something gives to each stat, in `UNITS` of a share. Casting speed counts as attack speed. */
export function statUnits(gives: Gives): Record<MadeStat, number> {
  const one = withOneSpeed(gives)
  const special = toUnits(one.special_damage ?? 0)
  const units = {} as Record<MadeStat, number>
  for (const stat of MADE_STATS) {
    units[stat] = toUnits(one[MADE[stat]] ?? 0) + (SPECIAL.includes(stat) ? special : 0)
  }
  return units
}

/** The sum of what several things give to each stat, in `UNITS` of a share. */
export function sumUnits(all: readonly Gives[]): Record<MadeStat, number> {
  const sum = statUnits({})
  for (const gives of all) {
    const units = statUnits(gives)
    for (const stat of MADE_STATS) sum[stat] += units[stat]
  }
  return sum
}

/** What the ticked items add. */
export type TicksGive = {
  /** In points. No item in the window shows AP. */
  ap: number
  /** Of what is in the game's stats window: only an empty stat gets it. */
  inWindow: Record<MadeStat, number>
  /** Of what comes on top of a typed stat too. */
  onTop: Record<MadeStat, number>
}

/**
 * The sums of the ticked items. `monsterType` is that of the zone; none is a
 * custom DP, where a draught against one type of monster always adds its
 * AP (0058, point 6). Black Spirit's Rage and the class buff are not in it:
 * the method counts them as buffs.
 */
export function ticksGive(ticks: readonly string[], monsterType: string | undefined): TicksGive {
  const ticked = [...new Set(ticks)].flatMap((id) => ITEM_TICKS.get(id)?.tick ?? [])
  let ap = 0
  for (const { gives, speciesAp = {} } of ticked) {
    ap += (gives.all_ap ?? 0) + (gives.monster_ap ?? 0)
    for (const [type, extra] of Object.entries(speciesAp)) {
      if (monsterType === undefined || monsterType === type) ap += extra
    }
  }
  const sumOf = (inWindow: boolean) =>
    sumUnits(ticked.filter((tick) => tick.inWindow === inWindow).map(({ gives }) => gives))
  return { ap, inWindow: sumOf(true), onTop: sumOf(false) }
}

const KINDS: readonly AddOnKind[] = [
  'monster_dp',
  'attack_speed',
  'crit_rate',
  'crit_damage',
  'back_damage',
  'down_damage',
  'air_damage',
]

export const isAddOnKind = (value: unknown): value is AddOnKind =>
  KINDS.includes(value as AddOnKind)

/** An add-on of parameters.json, in the order of "Always on" on screen 98. */
export type AddOn = {
  kind: AddOnKind
  /** The one value that changes damage; `monster_dp` is negative. */
  gives: Gives
  /** How long it is up on a skill of tier 1, 2 and 3. */
  seconds: readonly number[]
}

/** The seven add-ons that change damage (0059, point 3). */
export const ADD_ONS: readonly AddOn[] = PARAMETERS.addons.flatMap(({ gives, seconds }) => {
  const kind = KINDS.find((one) => one in gives)
  return kind ? [{ kind, gives: { [kind]: gives[kind] }, seconds }] : []
})

/** Always on at the start (0084, point 3). */
export const DEFAULT_ALWAYS_ON: readonly AddOnKind[] = ['attack_speed', 'crit_rate']
