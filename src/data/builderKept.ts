// The combo being built, kept in this browser (app-screens.md, "Keeping and
// opening"; saved-data.md, "Where it is kept"). It is not a record: neither
// export nor the folder has it. Undo is not kept here (decision 0040).
import { CLASS_SPECS, FIRST_CLASS, type ClassSpec } from './classes.ts'
import { fromSeq, toSeq, type BuildStep } from './comboBuilder.ts'
import { skillNumber } from './skillNumberNow.ts'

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
  /**
   * The id of the combo it was opened from, `ninja-succession/C1` or
   * `saved/<record id>`; after it is saved, the id of its record. None for
   * one started empty.
   */
  from?: string
}

/**
 * A combo to open in the builder: "Open in combo builder" on a combo's
 * page, or "New combo" with no steps and no `from`. It goes with the
 * navigation to `#/builder`, so nothing is replaced when the user stays.
 */
export type BuilderOpening = ClassSpec & { seq: string; loop: boolean; from?: string }

/** What the navigation to `#/builder` carries. */
export type BuilderState = { open?: BuilderOpening } | null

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
 * Whether every step is a skill number. The page checks the numbers against
 * the skill table, once the table is loaded.
 */
const inNumbers = (steps: readonly BuildStep[]) =>
  steps.every(({ skill }) => /^\d+$/.test(skill))

/**
 * The builder with another combo opened in it. Every step is kept, also one
 * the files do not know. "Allow waits" is on when the combo has a wait;
 * "Buff damage bonus" stays as it was.
 */
export function openedBuilder(opening: BuilderOpening, now: KeptBuilder): KeptBuilder {
  const steps = fromSeq(opening.seq)
  return {
    ...emptyBuilder({ class: opening.class, spec: opening.spec }),
    steps,
    loop: opening.loop,
    waits: steps.some(({ wait }) => wait),
    bonus: now.bonus,
    ...(opening.from !== undefined && { from: opening.from }),
  }
}

/**
 * The kept combo. An entry that cannot be read starts an empty combo; one
 * that names a skill the files no longer have keeps its class and settings
 * with no steps, unless it was opened from a combo: that one keeps every
 * step, as it was opened. One with a step that is no number, kept while the
 * app had skill codes, has no steps and was opened from nothing.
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
  // An old one may have another number of a skill.
  const steps = fromSeq(stored.seq).map((step) => ({ ...step, skill: skillNumber(step.skill, of.class) }))
  const known = inNumbers(steps)
  return {
    ...of,
    steps: known ? steps : [],
    loop: stored.loop === true,
    waits: stored.waits === true,
    bonus: stored.bonus !== false,
    effectsUp: readEffects(stored.effectsUp),
    ...(known && typeof stored.from === 'string' ? { from: stored.from } : {}),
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
