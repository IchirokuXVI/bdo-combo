// The settings of the suggestions and the combo generator, kept in this
// browser (decision 0064, point 3; saved-data.md, "Where it is kept"). They
// are not a record: neither export nor the folder has them. No component.
import { skillNumber } from './skillCodes.ts'
import { DEFAULT_EXCLUSIONS, LONGEST_LOOP, STYLE_WORTH, type Exclusions, type Style } from './comboSearch.ts'

/** Local storage. One entry: with two tabs, the last change wins. */
const KEY = 'bdo-combo:generator'

/** Where a generated combo starts, and the ways it can end (decision 0064, points 2 and 3). */
export type StartFrom = 'nothing' | 'builder'
export type EndKind = 'time' | 'damage' | 'monster'

/** What was chosen for "End the combo". Each way keeps its own value, the numbers as typed. */
export type EndSetting = {
  kind: EndKind
  seconds: string
  /** The longest pass of a loop, seconds: apart from the time of a combo (decision 0074, point 1). */
  pass: string
  damage: string
  /** The name of a monster; one the zone does not have counts as its first, the pack where there is one. */
  monster: string
}

export type GeneratorSettings = {
  style: Style
  start: StartFrom
  end: EndSetting
  /** Loops are made: the generator's own switch, not that of the Combo tab (decision 0074). */
  loop: boolean
  /** Skills may be left before their first hit, only for a buff (decision 0067, point 4). */
  noHits: boolean
  /** Whether the block "Suggestions" is open, for every class. */
  suggestions: boolean
  /** By the folder of the class and spec, such as `ninja-succession`. */
  excluded: Readonly<Record<string, Exclusions>>
  /** The skills picked of those that cannot be learned together (decision 0066, point 5), by the same folder. */
  picks: Readonly<Record<string, readonly string[]>>
}

export const DEFAULT_SETTINGS: GeneratorSettings = {
  style: 'most-damage',
  start: 'nothing',
  end: { kind: 'time', seconds: '10', pass: String(LONGEST_LOOP), damage: '2,000,000', monster: '' },
  loop: false,
  noHits: false,
  suggestions: true,
  excluded: {},
  picks: {},
}

const ENDS: readonly unknown[] = ['time', 'damage', 'monster'] satisfies EndKind[]

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Ids of strings and skills; a skill kept by its code, as Succession Ninja's were, by its number. */
const readIds = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((id) => typeof id === 'string').map((id) => skillNumber(id)) : []

function readExclusions(value: Record<string, unknown>): Exclusions {
  const { byCooldown, seconds, added, removed } = value
  return {
    byCooldown: typeof byCooldown === 'boolean' ? byCooldown : DEFAULT_EXCLUSIONS.byCooldown,
    seconds:
      typeof seconds === 'number' && Number.isFinite(seconds) && seconds > 0
        ? seconds
        : DEFAULT_EXCLUSIONS.seconds,
    added: readIds(added),
    removed: readIds(removed),
  }
}

function readEnd(value: unknown): EndSetting {
  const { end } = DEFAULT_SETTINGS
  if (!isRecord(value)) return end
  const text = (key: 'seconds' | 'pass' | 'damage' | 'monster') => {
    const kept = value[key]
    return typeof kept === 'string' ? kept : end[key]
  }
  return {
    kind: ENDS.includes(value.kind) ? (value.kind as EndKind) : end.kind,
    seconds: text('seconds'),
    pass: text('pass'),
    damage: text('damage'),
    monster: text('monster'),
  }
}

/** The kept settings. Each part that cannot be read falls back alone to its default. */
export function readSettings(): GeneratorSettings {
  let stored: unknown
  try {
    stored = JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return DEFAULT_SETTINGS
  }
  if (!isRecord(stored)) return DEFAULT_SETTINGS
  const { style, start, end, loop, noHits, suggestions, excluded, picks } = stored
  return {
    style:
      typeof style === 'string' && Object.hasOwn(STYLE_WORTH, style)
        ? (style as Style)
        : DEFAULT_SETTINGS.style,
    start: start === 'builder' ? 'builder' : DEFAULT_SETTINGS.start,
    end: readEnd(end),
    loop: loop === true,
    noHits: noHits === true,
    suggestions: suggestions !== false,
    excluded: Object.fromEntries(
      Object.entries(isRecord(excluded) ? excluded : {}).flatMap(([folder, one]) =>
        isRecord(one) ? [[folder, readExclusions(one)]] : [],
      ),
    ),
    picks: Object.fromEntries(
      Object.entries(isRecord(picks) ? picks : {}).map(([folder, one]) => [folder, readIds(one)]),
    ),
  }
}

export function keepSettings(settings: GeneratorSettings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings))
  } catch {
    // Storage turned off or full: they last until the page is closed.
  }
}
