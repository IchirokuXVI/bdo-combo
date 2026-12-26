// The settings of the suggestions and the combo generator, kept in this
// browser (decision 0064, point 3; saved-data.md, "Where it is kept"). They
// are not a record: neither export nor the folder has them. No component.
import { skillNumber } from './skillCodes.ts'
import { DEFAULT_EXCLUSIONS, STYLE_WORTH, type Exclusions, type Style } from './comboSearch.ts'

/** Local storage. One entry: with two tabs, the last change wins. */
const KEY = 'bdo-combo:generator'

export type GeneratorSettings = {
  style: Style
  /** Whether the block "Suggestions" is open, for every class. */
  suggestions: boolean
  /** By the folder of the class and spec, such as `ninja-succession`. */
  excluded: Readonly<Record<string, Exclusions>>
}

export const DEFAULT_SETTINGS: GeneratorSettings = {
  style: 'most-damage',
  suggestions: true,
  excluded: {},
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Ids of strings and skills; a skill kept by its code, as Succession Ninja's were, by its number. */
const readIds = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((id) => typeof id === 'string').map(skillNumber) : []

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

/** The kept settings. Each part that cannot be read falls back alone to its default. */
export function readSettings(): GeneratorSettings {
  let stored: unknown
  try {
    stored = JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return DEFAULT_SETTINGS
  }
  if (!isRecord(stored)) return DEFAULT_SETTINGS
  const { style, suggestions, excluded } = stored
  return {
    style:
      typeof style === 'string' && Object.hasOwn(STYLE_WORTH, style)
        ? (style as Style)
        : DEFAULT_SETTINGS.style,
    suggestions: suggestions !== false,
    excluded: Object.fromEntries(
      Object.entries(isRecord(excluded) ? excluded : {}).flatMap(([folder, one]) =>
        isRecord(one) ? [[folder, readExclusions(one)]] : [],
      ),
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
