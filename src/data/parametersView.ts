// What the Parameters tab of the combo builder shows (app-screens.md,
// "Parameters"; mocks 98 to 103 and 183 to 185): from what the user set, the class and the
// combo, to the props of each part. The words are those of the mocks, the
// values those of the data files. It adds no formula: the figures are
// `scoreWith`'s. No component.
import type { ReactNode } from 'react'
import type {
  AddOnOption,
  AddOnRow,
  AddOnRowsProps,
  AddOnSkillOption,
} from '../components/AddOnRows/AddOnRows.tsx'
import type { BuffTickGroup } from '../components/BuffTicks/BuffTicks.tsx'
import type { MonsterFieldProps, MonsterZone } from '../components/MonsterField/MonsterField.tsx'
import type { StatGroup, StatRow as ShownStat } from '../components/StatRows/StatRows.tsx'
import { CLASS_PASSIVES, type ClassPassive } from './classPassives.ts'
import { ADD_ON_SKILLS, scoreWith, type BuilderOptions, type ScoredClass } from './comboFigures.ts'
import type { ComboInput, MethodData } from './dpsMethod.ts'
import { wholeNumber } from './format.ts'
import { skillsOfSeq } from './seq.ts'
import {
  ADD_ONS,
  CLASS_BUFF_TICK,
  isAddOnKind,
  PARAMETERS,
  RAGE_TICK,
  setTick,
  tickGroups,
  type Tick,
  type TickGroup,
} from './parameterTicks.ts'
import {
  ADD_ON_ROWS,
  addOnRows,
  allTyped,
  apAndMonster,
  lowAp,
  statRows,
  stepNames,
  TYPICAL_ZONE,
  zoneOf,
  ZONES,
  type AddOnKind,
  type AddOnSkill,
  type AddOnSlot,
  type Parameters,
  type TypedStats,
} from './parameters.ts'
import { BUFFS, type Gives, type ToggleBuff } from './skillData.ts'

/** The combo in the builder, as the tab is given it. */
export type ViewCombo = {
  input: ComboInput
  data: MethodData
  extra?: BuilderOptions
}

/** A share as a percent with no float error: 0.13 is 13, 0.065 is 6.5. */
const percentOf = (share: number) => Math.round(share * 1e6) / 1e4

/** "13", "6.5", "233.5": at most two decimals, none when whole. */
const plain = (value: number) => String(Math.round(value * 100) / 100)

// The monster.

/** How a type of monster is shown (mocks 99 and 100). */
const MONSTER_TYPES: Readonly<Record<string, string>> = {
  edania: 'Edania',
  human: 'Human',
  demihuman: 'Demihuman',
  kamasylvia: 'Kamasylvia',
  none: 'Normal',
}

/** The zones of the Monster field, in the order of parameters.json. */
export const MONSTER_ZONES: readonly MonsterZone[] = ZONES.map((zone) => ({
  name: zone.name,
  monsterType: MONSTER_TYPES[zone.monster_type] ?? zone.monster_type,
  dp: zone.reduction,
  cap: zone.cap,
}))

/** The empty field shows the zone that is used meanwhile: "Hermesia Castle, monster DP 1,975" (mock 101). */
export function monsterPlaceholder(): string {
  const typical = MONSTER_ZONES.find((zone) => zone.name === TYPICAL_ZONE)
  return typical ? `${typical.name}, monster DP ${wholeNumber(typical.dp)}` : ''
}

/** What the Monster field shows as chosen: a zone the files still have, a custom DP, or nothing. */
export function monsterValue(parameters: Parameters): MonsterFieldProps['value'] {
  const { monster } = parameters
  if (!monster) return undefined
  if ('dp' in monster) return { dp: monster.dp }
  return zoneOf(parameters) ? { zone: monster.zone } : undefined
}

/**
 * The line under the Monster field, every state of mock 102. The AP is the
 * one used, with what is ticked; "Check your AP." names the AP as typed.
 *
 * | State | Line |
 * |---|---|
 * | typed AP under 700 | "Check your AP." |
 * | AP not above the monster's DP | "Too weak for this monster." |
 * | a custom DP | what gets through; it has no AP Cap |
 * | AP over the zone's AP Cap | how much is over |
 * | else, also with nothing chosen (the typical zone) | what gets through, and the AP left to the cap |
 */
export function monsterLine(parameters: Parameters): NonNullable<MonsterFieldProps['line']> {
  const low = lowAp(parameters)
  if (low !== undefined) {
    return {
      what: 'Check your AP.',
      detail: `${wholeNumber(low)} looks like the AP shown on your character. Type your total AP against monsters.`,
      problem: true,
    }
  }
  const { ap, monster } = apAndMonster(parameters)
  const { reduction, cap, over_cap: overCap } = monster
  if (ap <= reduction) {
    return {
      what: 'Too weak for this monster.',
      detail: `You need more than ${wholeNumber(reduction)} AP. Below it a hit does only about 5% of your AP.`,
      problem: true,
    }
  }
  const through = `${wholeNumber(ap - reduction)} AP gets through.`
  if (cap === undefined) {
    return { what: through, detail: 'A custom DP has no AP Cap, so all your AP counts.' }
  }
  if (ap > cap) {
    return {
      what: `${wholeNumber(ap - cap)} AP over the AP Cap.`,
      detail: "More AP adds little here. Your combo's DP debuffs still count in full.",
    }
  }
  return {
    what: through,
    detail: `The next ${wholeNumber(cap - ap)} AP count in full, then ${plain(percentOf(overCap ?? 0))}%.`,
  }
}

// Your stats.

/** "Adds 20%" under a level (0058, point 4). */
export function levelNote(of: 'attack_speed' | 'crit_rate', level: number): string {
  return `Adds ${plain(percentOf(PARAMETERS.levels[of][level] ?? 0))}%`
}

const STAT_LABELS: Readonly<Record<keyof TypedStats, string>> = {
  ap: 'Total AP',
  critRate: 'Critical hit rate',
  critDamage: 'Critical hit extra damage',
  attackSpeed: 'Attack speed',
  backDamage: 'Back attack extra damage',
  downDamage: 'Down attack extra damage',
  airDamage: 'Air attack extra damage',
  backShare: 'Back attack',
  downShare: 'Down attack',
  airShare: 'Air attack',
}

/** The groups of "Your stats" (mock 183): no title, "Special attacks", then the shares of hits. */
const STAT_GROUPS: readonly { title?: string; stats: readonly (keyof TypedStats)[] }[] = [
  { stats: ['ap', 'critRate', 'critDamage', 'attackSpeed'] },
  {
    title: 'Special attacks',
    stats: ['backDamage', 'downDamage', 'airDamage'],
  },
  {
    title: 'Share of hits that are special attacks',
    stats: ['backShare', 'downShare', 'airShare'],
  },
]

const STAT_NOTES: Partial<Record<keyof TypedStats, string>> = {
  ap: 'With your gear and crystals, before consumables',
  critRate: 'Without the level above',
  attackSpeed: 'Without the level above',
}

/** The rows of "Your stats" with "Yours", "Added" and "Used" (mock 183). */
export function statGroups(parameters: Parameters, folder: string): StatGroup[] {
  const rows = statRows(parameters, folder)
  return STAT_GROUPS.map(({ title, stats }, group) => ({
    title,
    rows: stats.flatMap((stat): ShownStat[] => {
      const row = rows.find((one) => one.stat === stat)
      if (!row) return []
      const { empty, added, used } = row
      const isAp = stat === 'ap'
      const number = isAp ? wholeNumber : plain
      return [
        {
          id: stat,
          label: STAT_LABELS[stat],
          note: STAT_NOTES[stat],
          unit: isAp ? undefined : '%',
          typed: parameters.typed[stat],
          empty: number(empty),
          // The shares of hits have no "Added".
          added: group === 2 ? undefined : added === 0 ? '0' : `+${number(added)}`,
          used: isAp ? number(used) : `${number(used)}%`,
        },
      ]
    }),
  }))
}

// What a tick, an add-on or a passive gives, in the words of mock 98.

const points = (value: number) => (value < 0 ? `-${-value}` : `+${value}`)
const share = (value: number) => `+${plain(percentOf(value))}%`

/** In the order of the mock's lines: AP first, then what changes a skill's percent. */
const GIVES_WORDS: readonly (readonly [string, string, (value: number) => string])[] = [
  ['all_ap', 'AP', points],
  ['melee_ap', 'Melee AP', points],
  ['ranged_ap', 'Ranged AP', points],
  ['magic_ap', 'Magic AP', points],
  ['monster_ap', 'AP', points],
  ['monster_dp', 'Monster DP', points],
  ['special_damage', 'All special attack damage', share],
  ['attack_speed', 'Attack speed', share],
  ['casting_speed', 'Casting speed', share],
  ['crit_rate', 'Critical hit rate', share],
  ['crit_damage', 'Critical hit damage', share],
  ['back_damage', 'Back attack damage', share],
  ['down_damage', 'Down attack damage', share],
  ['air_damage', 'Air attack damage', share],
]

/** "AP +30, Critical hit damage +5%". `inOrderOf`: the fields in the order of that record. */
function givesWords(gives: Gives, inOrderOf?: Gives): string[] {
  const words = GIVES_WORDS.filter(([field]) => field in gives)
  const order = inOrderOf ? Object.keys(inOrderOf) : undefined
  const sorted = order
    ? words.toSorted(([a], [b]) => order.indexOf(a) - order.indexOf(b))
    : words
  return sorted.map(([field, name, text]) => `${name} ${text(gives[field])}`)
}

/** The levels a tick gives: "Critical hit level +2, Attack speed level +2". */
function levelWords(levels: Gives = {}): string[] {
  return [
    ...('crit_rate' in levels ? [`Critical hit level +${levels.crit_rate}`] : []),
    ...('attack_speed' in levels ? [`Attack speed level +${levels.attack_speed}`] : []),
  ]
}

/** A draught against one type of monster: "AP in Edania +17". */
const SPECIES_WORDS: Readonly<Record<string, string>> = {
  edania: 'AP in Edania',
  demihuman: 'AP against demihumans',
  human: 'AP against humans',
  kamasylvia: 'AP against Kamasylvians',
}

/**
 * A buff of the first group, from buffs.json: without what no figure counts.
 * One with attack and casting speed shows the attack speed, which is the one
 * counted; one with casting speed alone shows that (decision 0060, point 3).
 */
function buffWords(gives: Gives): string {
  const shown = Object.fromEntries(
    Object.entries(gives).filter(
      ([field]) => !(field === 'casting_speed' && 'attack_speed' in gives),
    ),
  )
  return givesWords(shown).join(', ')
}

/** What a tick gives, as mock 98 words it. Gear has no AP in `gives` (0058, point 5). */
function tickGives(tick: Tick, group: TickGroup, folder: string): string {
  if (tick.id === RAGE_TICK) return buffWords(BUFFS.rage.gives)
  if (tick.id === CLASS_BUFF_TICK) return buffWords(BUFFS.class_buffs[folder]?.gives ?? tick.gives)
  const species = Object.entries(tick.speciesAp ?? {})
  if (species.length > 0) {
    // The same draught without a type of monster: "As Harmony Draught, AP in Edania +17".
    const plainOne = group.ticks.find(
      (other) => other.speciesAp === undefined && tick.name.startsWith(other.name),
    )
    const extra = species.map(([type, ap]) => `${SPECIES_WORDS[type] ?? `AP, ${type}`} +${ap}`)
    if (plainOne) return [`As ${plainOne.name}`, ...extra].join(', ')
    return [...givesWords(tick.gives), ...extra, ...levelWords(tick.levels)].join(', ')
  }
  // A lightstone set keeps the order of parameters.json, as the mock has it.
  const set = PARAMETERS.lightstone_sets.find((one) => one.name === tick.name)
  const order = tick.items.length === 0 ? set?.with_amplified : undefined
  return [...givesWords(tick.gives, order), ...levelWords(tick.levels)].join(', ')
}

/** The rule after a group's title (mock 98). */
function ruleOf(group: TickGroup, folder: string): string | undefined {
  if (group.ticks.some((tick) => tick.id === RAGE_TICK || tick.id === CLASS_BUFF_TICK)) {
    // buffs.json has the two times; the type of a toggle buff does not name them.
    const classBuff = BUFFS.class_buffs[folder] as
      | (ToggleBuff & { seconds?: number; cooldown?: number })
      | undefined
    const all = 'Counted all the time'
    return classBuff?.seconds === undefined || classBuff.cooldown === undefined
      ? all
      : `${all}. The class buff is up ${classBuff.seconds} s of every ${classBuff.cooldown} s`
  }
  if (group.note) return group.note
  if (group.rule !== 'one') return undefined
  if (group.id === 'damage-crystals') return 'One pair at a time'
  if (group.id === 'lightstone-set') {
    return 'One at a time. The set and its amplified lightstones together'
  }
  return 'One at a time'
}

// What each tick and add-on adds to the damage a second.

/** The figure that is compared: damage a second, and `%/s` beside it for when there is no damage. */
type Figure = { damage?: number; dps?: number }

function figureOf(parameters: Parameters, of: ScoredClass, combo: ViewCombo): Figure {
  const { result } = scoreWith(combo.input, combo.data, parameters, of, combo.extra)
  return { damage: result.damagePerSecond, dps: result.dps }
}

/**
 * "+16.5%": `withIt` over `without`. Damage a second when both have it;
 * `%/s` when one is too weak for the monster and has none. Nothing when a
 * side has no figure at all.
 */
function addsText(withIt: Figure, without: Figure): string | undefined {
  const both = (a?: number, b?: number) =>
    a !== undefined && b !== undefined && b > 0 ? a / b - 1 : undefined
  const gain = both(withIt.damage, without.damage) ?? both(withIt.dps, without.dps)
  if (gain === undefined) return undefined
  const tenths = Math.round(gain * 1000) / 10
  // Never "-0.0%".
  return `${tenths < 0 ? '-' : '+'}${Math.abs(tenths).toFixed(1)}%`
}

/** At the end of the row of a tick that a typed stat already has (mock 184). */
const IN_YOURS = 'In yours'

/** Whether the stats the user typed already have all a tick gives (0084, point 6). */
const inYours = (parameters: Parameters, tick: Tick) =>
  tick.inWindow && allTyped(parameters, tick.gives)

/** What each thing adds, as text; a thing with no text shows none. */
export type Adds = {
  /** By tick id. */
  ticks: Readonly<Record<string, string>>
  /** By add-on kind, for "Always on". */
  alwaysOn: Readonly<Record<string, string>>
  /** By the place of the row of "Skill add-ons". */
  rows: readonly (string | undefined)[]
}

export const NO_ADDS: Adds = { ticks: {}, alwaysOn: {}, rows: [] }

const withRow = (
  parameters: Parameters,
  folder: string,
  index: number,
  row: AddOnSlot,
): Parameters => ({
  ...parameters,
  addOns: {
    ...parameters.addOns,
    [folder]: addOnRows(parameters, folder).map((one, at) => (at === index ? row : one)),
  },
})

/**
 * What each tick, each row of add-ons and each always-on add-on adds to the
 * damage a second of the combo: the figures with it over the figures without
 * it (plan 20, C1).
 *
 * | Thing | With | Without |
 * |---|---|---|
 * | ticked | now | now, with it unticked |
 * | not ticked | now, with it ticked | now |
 * | not ticked, in a "One at a time" group with another ticked | now, with it in place of the other | now, with the other unticked |
 * | a row of add-ons | now | now, with the row's add-ons taken away |
 *
 * The third row is how mock 98 counts: Exquisite Cron Meal shows what it
 * would add, +7.4%, beside the ticked Simple Cron Meal's +16.5%. Nothing for
 * a tick that is in the stats the user typed (`buffGroups` says so), for no combo, and for a combo with no figures (plan 20, default 8).
 */
export function comboAdds(parameters: Parameters, of: ScoredClass, combo?: ViewCombo): Adds {
  if (!combo) return NO_ADDS
  const now = figureOf(parameters, of, combo)
  if (now.dps === undefined) return NO_ADDS
  const figure = (changed: Parameters) => figureOf(changed, of, combo)
  const withTicks = (ticks: readonly string[]) => figure({ ...parameters, ticks })

  const ticks: Record<string, string | undefined> = {}
  for (const group of tickGroups(of.folder)) {
    const others = (id: string) =>
      group.rule === 'one'
        ? group.ticks.filter((tick) => tick.id !== id && parameters.ticks.includes(tick.id))
        : []
    // The same for every unticked tick of the group: worked out once.
    let withoutGroup: Figure | undefined
    for (const tick of group.ticks) {
      if (inYours(parameters, tick)) continue
      const { id } = tick
      if (parameters.ticks.includes(id)) {
        ticks[id] = addsText(now, withTicks(setTick(parameters.ticks, id, false)))
      } else if (others(id).length === 0) {
        ticks[id] = addsText(withTicks(setTick(parameters.ticks, id, true)), now)
      } else {
        const taken = others(id).map((tick) => tick.id)
        withoutGroup ??= withTicks(parameters.ticks.filter((one) => !taken.includes(one)))
        ticks[id] = addsText(withTicks(setTick(parameters.ticks, id, true)), withoutGroup)
      }
    }
  }

  const alwaysOn: Record<string, string | undefined> = {}
  for (const { kind } of ADD_ONS) {
    const on = parameters.alwaysOn.includes(kind)
    const other = figure({
      ...parameters,
      alwaysOn: on
        ? parameters.alwaysOn.filter((one) => one !== kind)
        : [...parameters.alwaysOn, kind],
    })
    alwaysOn[kind] = on ? addsText(now, other) : addsText(other, now)
  }

  const rows = addOnRows(parameters, of.folder).map((row, index) =>
    row.skill === undefined || row.addOns.length === 0
      ? undefined
      : addsText(now, figure(withRow(parameters, of.folder, index, { ...row, addOns: [] }))),
  )

  const texts = (record: Record<string, string | undefined>) =>
    Object.fromEntries(Object.entries(record).filter(([, text]) => text !== undefined)) as Record<
      string,
      string
    >
  return { ticks: texts(ticks), alwaysOn: texts(alwaysOn), rows }
}

// Equipment and buffs.

/** The groups of "Equipment and buffs" for a class and spec, with what is ticked and what each adds. */
export function buffGroups(parameters: Parameters, folder: string, adds: Adds): BuffTickGroup[] {
  return tickGroups(folder)
    .filter((group) => group.ticks.length > 0)
    .map((group) => ({
      id: group.id,
      title: group.name,
      rule: ruleOf(group, folder),
      ticks: group.ticks.map((tick) => ({
        id: tick.id,
        label: tick.name,
        gives: tickGives(tick, group, folder),
        ticked: parameters.ticks.includes(tick.id),
        // From the parameters as they are: the figures follow a moment later.
        adds: inYours(parameters, tick) ? IN_YOURS : adds.ticks[tick.id],
      })),
    }))
}

/** "(17 on)": how many ticks of the class's groups are ticked. */
export function ticksOn(parameters: Parameters, folder: string): number {
  return tickGroups(folder)
    .flatMap((group) => group.ticks)
    .filter((tick) => parameters.ticks.includes(tick.id)).length
}

/** The note under the groups (mock 98). */
export const LEVELS_NOTE =
  "Attack speed and critical hit levels come from the choice under Your stats, so a consumable's levels do not change the figure at the end of its row."

// Skill add-ons.

/** The add-on lists show them in this order (mock 98); "Always on" has the order of parameters.json. */
const ADD_ON_LIST: readonly AddOnKind[] = [
  'crit_damage',
  'crit_rate',
  'back_damage',
  'down_damage',
  'air_damage',
  'attack_speed',
  'monster_dp',
]

const addOnLabel = (kind: AddOnKind): string => {
  const addOn = ADD_ONS.find((one) => one.kind === kind)
  return addOn ? givesWords(addOn.gives).join(', ') : kind
}

/** The add-ons a row can pick, with their seconds by tier (0059, point 3). */
export const ADD_ON_OPTIONS: readonly AddOnOption[] = ADD_ON_LIST.flatMap((kind) => {
  const addOn = ADD_ONS.find((one) => one.kind === kind)
  if (!addOn) return []
  const [one, two, three] = addOn.seconds
  return [{ kind, label: addOnLabel(kind), seconds: [one, two, three] }]
})

/**
 * The skills of the class and spec that take add-ons: those of the combo in
 * the order the combo first uses them, then the others by name (mock 98). A
 * skill has the name of its step in the combos.json, where there is one:
 * the planner calls some "Absolute: ...".
 */
export function addOnSkills(
  of: ScoredClass,
  combo?: ViewCombo,
  icon?: (no: number) => ReactNode,
): AddOnSkillOption[] {
  const stepsOf = stepNames(of.skills)
  const used = combo ? skillsOfSeq(combo.input.seq) : []
  const known: readonly AddOnSkill[] = ADD_ON_SKILLS.classes[of.folder] ?? []
  const options = known.map((skill) => {
    const steps = stepsOf(skill)
    const first = used.findIndex((step) => steps.includes(step))
    return {
      option: {
        no: skill.no,
        name: of.skills[steps[0]]?.name ?? skill.name,
        tier: skill.tier,
        icon: icon?.(skill.no),
        inCombo: first >= 0,
      },
      first,
    }
  })
  return [
    ...options.filter(({ first }) => first >= 0).toSorted((a, b) => a.first - b.first),
    ...options
      .filter(({ first }) => first < 0)
      .toSorted((a, b) => a.option.name.localeCompare(b.option.name)),
  ].map(({ option }) => option)
}

/** The six rows, each with what it adds. */
export function addOnRowsShown(parameters: Parameters, folder: string, adds: Adds): AddOnRow[] {
  return addOnRows(parameters, folder).map((row, index) => ({
    skill: row.skill,
    addOns: row.addOns,
    adds: adds.rows[index],
  }))
}

/** "(5 of 6 skills)". */
export function addOnsHeading(parameters: Parameters, folder: string): string {
  const picked = addOnRows(parameters, folder).filter((row) => row.skill !== undefined).length
  return `(${picked} of ${ADD_ON_ROWS} skills)`
}

/** The ticks of "Always on", in the order of parameters.json (mock 98). */
export function alwaysOnTicks(parameters: Parameters, adds: Adds): AddOnRowsProps['alwaysOn'] {
  return ADD_ONS.map(({ kind }) => ({
    kind,
    label: addOnLabel(kind),
    ticked: parameters.alwaysOn.includes(kind),
    adds: adds.alwaysOn[kind],
  }))
}

// The changes: each gives the whole parameters as they are after it.

export const withTyped = (parameters: Parameters, stat: string, text: string): Parameters =>
  stat in parameters.typed
    ? { ...parameters, typed: { ...parameters.typed, [stat]: text } }
    : parameters

export const withMonster = (
  parameters: Parameters,
  monster: MonsterFieldProps['value'],
): Parameters => {
  const { monster: _before, ...rest } = parameters
  return monster ? { ...rest, monster } : rest
}

export const withTick = (parameters: Parameters, id: string, on: boolean): Parameters => ({
  ...parameters,
  ticks: setTick(parameters.ticks, id, on),
})

export const withAlwaysOn = (parameters: Parameters, kind: string, on: boolean): Parameters => {
  if (!isAddOnKind(kind)) return parameters
  const rest = parameters.alwaysOn.filter((one) => one !== kind)
  return { ...parameters, alwaysOn: on ? [...rest, kind] : rest }
}

/** A row of add-ons as the part reports it, into the six rows of the class and spec. */
export const withAddOnRow = (
  parameters: Parameters,
  folder: string,
  index: number,
  row: Pick<AddOnRow, 'skill' | 'addOns'>,
): Parameters =>
  withRow(parameters, folder, index, {
    ...(row.skill !== undefined && { skill: row.skill }),
    addOns: row.addOns.filter(isAddOnKind),
  })

// Class passives (decision 0060, point 5).

/** A passive of the class and spec, as the tab lists it. */
export type PassiveRow = { id: string; name: string; gives: string; when: string }

/** "3, 6, 10 and 20". */
const listed = (values: readonly number[]) =>
  values.length < 2
    ? values.join('')
    : `${values.slice(0, -1).join(', ')} and ${values[values.length - 1]}`

/** More levels than this are written as a range: "+5% to +50%, in 10 levels". */
const LEVELS_LISTED = 4

/** What a passive gives; for a stacking one, each level in short. */
function passiveGives(passive: ClassPassive): string {
  const { levels } = passive
  if (!levels || levels.length < 2) return givesWords(passive.gives).join(', ')
  return GIVES_WORDS.filter(([field]) => field in passive.gives)
    .map(([field, name, text]) => {
      const values = levels.map((level) => text(level.gives[field] ?? 0))
      if (values.every((one) => one === values[0])) return `${name} ${values[0]}`
      return levels.length > LEVELS_LISTED
        ? `${name} ${values[0]} to ${values[values.length - 1]}, in ${levels.length} levels`
        : `${name} ${values.join(', ')}`
    })
    .join(', ')
}

/**
 * "Always", or "For 10 s, using certain skills"; one that is not counted says
 * so, and why. An always-on one that is in the stats the user typed says that.
 */
function passiveWhen(passive: ClassPassive, parameters: Parameters): string {
  const parts: string[] = []
  if (passive.always) {
    const typed = passive.counted !== false && allTyped(parameters, passive.gives)
    parts.push(typed ? 'In the number you typed' : 'Always')
  } else {
    const seconds = passive.levels?.map((level) => level.seconds) ?? []
    const lasts = seconds.some((one) => one !== seconds[0])
      ? listed(seconds)
      : String(passive.seconds ?? seconds[0] ?? '')
    // The data lists the skills; the tab does not.
    const when = passive.when?.replace('the listed skills', 'certain skills')
    parts.push([lasts && `For ${lasts} s`, when].filter(Boolean).join(', '))
  }
  if (passive.counted === false) {
    parts.push(passive.note ? `Not counted: ${passive.note}` : 'Not counted')
  }
  return parts.filter(Boolean).join('. ')
}

/** Every passive the data has for the class and spec, counted or not. */
export function passiveRows(parameters: Parameters, folder: string): PassiveRow[] {
  return (CLASS_PASSIVES.specs[folder] ?? []).map((passive, n) => ({
    // Dosa's Elements: Generate is there twice: only one of the two counts.
    id: `${passive.skill}:${n}`,
    name: passive.name,
    gives: passiveGives(passive),
    when: passiveWhen(passive, parameters),
  }))
}
