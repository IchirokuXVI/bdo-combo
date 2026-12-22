// The combo being built, kept in this browser (app-screens.md, "Keeping and
// opening"; saved-data.md, "Where it is kept"). It is not a record: neither
// export nor the folder has it. Undo is not kept here (decision 0040).
import { CLASS_SPECS, type ClassSpec } from './classes.ts'
import { fromSeq, toSeq, type BuildStep } from './comboBuilder.ts'
import { sourceFor } from './researchData.ts'

/** Local storage. One entry: with two tabs, the last change wins. */
const KEY = 'bdo-combo:builder'

/** An effect of "Already up when the combo starts", as the user set it. */
export type KeptEffect = { up: boolean; seconds: string }

/** Everything the builder keeps between visits. */
export type KeptBuilder = ClassSpec & {
  steps: readonly BuildStep[]
  loop: boolean
  /** "Allow waits". */
  waits: boolean
  /** "Buff damage bonus". */
  bonus: boolean
  /** By effect code. */
  effectsUp: Readonly<Record<string, KeptEffect>>
  /** The id of the combo it was opened from; none for one started empty. */
  from?: string
}

/** The class the builder starts on. */
export const FIRST_CLASS: ClassSpec = { class: 'Ninja', spec: 'Succession' }

/** An empty combo of a class, with the settings of a first visit. */
export function emptyBuilder(of: ClassSpec = FIRST_CLASS): KeptBuilder {
  return { ...of, steps: [], loop: false, waits: false, bonus: true, effectsUp: {} }
}

/** As stored: the steps as a `seq`, so `~X` keeps its wait. */
type Stored = Omit<KeptBuilder, 'steps'> & { seq: string }

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

function readEffects(value: unknown): Record<string, KeptEffect> {
  if (!isRecord(value)) return {}
  const effects: Record<string, KeptEffect> = {}
  for (const [code, effect] of Object.entries(value)) {
    if (isRecord(effect) && typeof effect.up === 'boolean' && typeof effect.seconds === 'string') {
      effects[code] = { up: effect.up, seconds: effect.seconds }
    }
  }
  return effects
}

/**
 * Whether every step is a skill the class has: a code of its combos.json,
 * or a skill number for a class with none. The numbers are checked against
 * the skill table by the page, once the table is loaded.
 */
function knownSteps(steps: readonly BuildStep[], of: ClassSpec): boolean {
  const source = sourceFor(of.class, of.spec)
  if (source.folder === '') return steps.every(({ skill }) => /^\d+$/.test(skill))
  return steps.every(({ skill }) => skill in source.file.skills)
}

/**
 * The kept combo. An entry that cannot be read starts an empty combo; one
 * that names a skill the files no longer have keeps its class and settings
 * with no steps.
 */
export function readBuilder(): KeptBuilder {
  let stored: unknown
  try {
    stored = JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return emptyBuilder()
  }
  if (!isRecord(stored)) return emptyBuilder()
  const of = CLASS_SPECS.find((one) => one.class === stored.class && one.spec === stored.spec)
  if (!of || typeof stored.seq !== 'string') return emptyBuilder()
  const steps = fromSeq(stored.seq)
  return {
    ...of,
    steps: knownSteps(steps, of) ? steps : [],
    loop: stored.loop === true,
    waits: stored.waits === true,
    bonus: stored.bonus !== false,
    effectsUp: readEffects(stored.effectsUp),
    ...(typeof stored.from === 'string' ? { from: stored.from } : {}),
  }
}

export function keepBuilder(kept: KeptBuilder) {
  const { steps, ...rest } = kept
  const stored: Stored = { ...rest, seq: toSeq(steps) }
  try {
    localStorage.setItem(KEY, JSON.stringify(stored))
  } catch {
    // Storage turned off or full: the combo lasts until the page is closed.
  }
}
