// The parameters, kept in this browser (decision 0058, point 10;
// saved-data.md, "Where it is kept"). One set for every combo. It is not a
// record: neither export nor the folder has it. No component.
import { CLASSES } from './classes.ts'
import { DEFAULT_ALWAYS_ON, DEFAULT_TICKS, isAddOnKind, isTick, setTick } from './parameterTicks.ts'
import {
  ADD_ON_ROWS,
  defaultParameters,
  ZONES,
  type AddOnKind,
  type AddOnSlot,
  type Parameters,
  type TypedStats,
} from './parameters.ts'
import { skillNumber } from './skillNumberNow.ts'
import { zoneTo2 } from './transformers/to2.ts'

/**
 * Local storage. One entry: with two tabs, the last change wins. The entry
 * without the 2 has stats typed with another meaning (0084); it is not read
 * and not removed, as a tab still open on the older app uses it.
 */
const KEY = 'bdo-combo:parameters-2'
/**
 * The version of the entry (decision 0098, point 7). One with none is version
 * 1, which has its zone by name.
 */
const VERSION = 2

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

function readTyped(value: unknown): TypedStats {
  const typed = { ...defaultParameters().typed }
  if (!isRecord(value)) return typed
  for (const stat of Object.keys(typed) as (keyof TypedStats)[]) {
    const text = value[stat]
    if (typeof text === 'string') typed[stat] = text
  }
  return typed
}

const readLevel = (value: unknown, start: number): number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 5 ? value : start

/** The zone of an id, if the files still have it, or a custom DP; else no monster. */
function readMonster(value: unknown): Parameters['monster'] {
  if (!isRecord(value)) return undefined
  const zone = ZONES.find(({ id }) => id === value.zone)
  if (zone) return { zone: zone.name }
  if (typeof value.dp === 'number' && Number.isFinite(value.dp) && value.dp > 0) {
    return { dp: value.dp }
  }
  return undefined
}

/** The ticks that still exist, with one at most where a group allows one. */
function readTicks(value: unknown): readonly string[] {
  if (!Array.isArray(value)) return DEFAULT_TICKS
  return value
    .filter((id): id is string => typeof id === 'string' && isTick(id))
    .reduce<string[]>((ticks, id) => setTick(ticks, id, true), [])
}

const readKinds = (value: unknown[]): AddOnKind[] => [...new Set(value.filter(isAddOnKind))]

function readAlwaysOn(value: unknown): readonly AddOnKind[] {
  return Array.isArray(value) ? readKinds(value) : DEFAULT_ALWAYS_ON
}

/** A row that cannot be read is an empty row, so the rows after it stay in place. */
function readRow(value: unknown, className?: string): AddOnSlot {
  if (!isRecord(value)) return { addOns: [] }
  const { skill, addOns } = value
  return {
    ...(typeof skill === 'number' &&
      Number.isInteger(skill) && { skill: Number(skillNumber(String(skill), className)) }),
    addOns: Array.isArray(addOns) ? readKinds(addOns).slice(0, 2) : [],
  }
}

/** `dark-knight-succession` → Dark Knight: some old numbers of a skill depend on the class. */
const classOf = (folder: string) =>
  CLASSES.find((name) => folder.startsWith(`${name.toLowerCase().replace(/ /g, '-')}-`))

function readAddOns(value: unknown): Parameters['addOns'] {
  if (!isRecord(value)) return {}
  const addOns: Record<string, readonly AddOnSlot[]> = {}
  for (const [folder, rows] of Object.entries(value)) {
    if (Array.isArray(rows)) addOns[folder] = rows.slice(0, ADD_ON_ROWS).map((row) => readRow(row, classOf(folder)))
  }
  return addOns
}

/**
 * The parameters in a value read from JSON, such as the entry or a saved combo, with the zone by its id. Each part that cannot be read
 * falls back alone to its default: a zone that is gone leaves no monster,
 * a tick that no longer exists is dropped, and the rest is kept. A skill of
 * an add-on row is not checked here: `skillAddOns` gives nothing for one
 * that is gone.
 */
export function parametersIn(stored: unknown): Parameters {
  if (!isRecord(stored)) return defaultParameters()
  const start = defaultParameters()
  const monster = readMonster(stored.monster)
  return {
    typed: readTyped(stored.typed),
    attackSpeedLevel: readLevel(stored.attackSpeedLevel, start.attackSpeedLevel),
    critRateLevel: readLevel(stored.critRateLevel, start.critRateLevel),
    ...(monster && { monster }),
    ticks: readTicks(stored.ticks),
    alwaysOn: readAlwaysOn(stored.alwaysOn),
    addOns: readAddOns(stored.addOns),
  }
}

/** A monster as it is saved: its zone by its id, which stays when the zone gets another name. */
export function savedMonster(monster: NonNullable<Parameters['monster']>) {
  if (!('zone' in monster)) return monster
  return { zone: ZONES.find(({ name }) => name === monster.zone)?.id ?? zoneTo2(monster.zone) }
}

/** An entry of version 1 as version 2: the zone by its id. */
function to2(stored: unknown): unknown {
  if (!isRecord(stored) || stored.version !== undefined) return stored
  const { monster } = stored
  return isRecord(monster) && typeof monster.zone === 'string'
    ? { ...stored, monster: { zone: zoneTo2(monster.zone) } }
    : stored
}

/** Whether a newer version of the app wrote the entry: then it is not read and not written over. */
function isNewer(text: string | null): boolean {
  try {
    return (JSON.parse(text ?? 'null')?.version ?? 1) > VERSION
  } catch {
    return false
  }
}

/** The text of the entry for the parameters. */
function entryOf({ monster, ...parameters }: Parameters): string {
  return JSON.stringify({
    version: VERSION,
    ...parameters,
    ...(monster && { monster: savedMonster(monster) }),
  })
}

/** The parameters in the text of the entry; those of a first visit when it is not JSON, or newer. */
export function readParameters(text: string | null): Parameters {
  if (isNewer(text)) return defaultParameters()
  try {
    return parametersIn(to2(JSON.parse(text ?? 'null')))
  } catch {
    return defaultParameters()
  }
}

/**
 * The parameters in a storage. `storage` is a function because a browser
 * with storage turned off throws when it is only looked at. A story gives
 * its own storage, or `fixedParameters`, so one story cannot change another.
 */
export function parametersStore(storage: () => Storage) {
  let now: Parameters | undefined
  const listeners = new Set<() => void>()

  function load(): Parameters {
    try {
      return readParameters(storage().getItem(KEY))
    } catch {
      return defaultParameters()
    }
  }

  function tell() {
    for (const listener of listeners) listener()
  }

  function onStorage(event: StorageEvent) {
    // No key: another tab cleared the whole storage.
    if (event.key !== null && event.key !== KEY) return
    now = load()
    tell()
  }

  return {
    /** The same object until something changes, as `useSyncExternalStore` needs. */
    read: (): Parameters => (now ??= load()),

    /** Calls `listener` after every change, also one made in another tab. */
    subscribe(listener: () => void) {
      if (listeners.size === 0) {
        window.addEventListener('storage', onStorage)
        // What changed while nobody was listening.
        now = undefined
      }
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
        if (listeners.size === 0) window.removeEventListener('storage', onStorage)
      }
    },

    keep(parameters: Parameters) {
      now = parameters
      try {
        if (!isNewer(storage().getItem(KEY))) storage().setItem(KEY, entryOf(parameters))
      } catch {
        // Storage turned off or full: the parameters last until the page is closed.
      }
      tell()
    },
  }
}

export type ParametersStore = ReturnType<typeof parametersStore>

/** Parameters given from outside, for a story: kept in memory, and never in the browser. */
export function fixedParameters(start: Parameters = defaultParameters()): ParametersStore {
  let now = start
  const listeners = new Set<() => void>()
  return {
    read: () => now,
    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    keep(parameters) {
      now = parameters
      for (const listener of listeners) listener()
    },
  }
}

/** The app's parameters. */
export const keptParameters = parametersStore(() => window.localStorage)
