// The skill codes of Succession Ninja's combos.json (`BM`) as the numbers the
// game's files know the skills by (4704), which is how the app knows every
// skill (decision 0071). The codes stay in the research files, for people and
// scripts to read; combos, layouts and links are turned into numbers as they
// are read, and so is what users saved while the app still had codes. The
// same for the numbers the app once listed a skill by, and the game does not
// use: 5368 Succession: Flow: Savage Fang is 2490 (decision 0089).
import combosFile from '../../docs/research/ninja-succession/combos.json'
import versionsFile from '../../docs/research/skill-versions.json'
import type { ClassSpec } from './classes.ts'
import { parseSeq, toSeq } from './seq.ts'
import type { ClassInfo } from './skillInfo.ts'
import type { Skills } from './skillNumbers.ts'

const coded = combosFile.skills as Skills

const versions: Readonly<Record<string, { of: number }>> = versionsFile.versions
/** By class: the number of another class → this class's own for the same skill (Witch: 4963 → 4964). */
const twins: Readonly<Record<string, Readonly<Record<string, number>>>> = versionsFile.twins

/**
 * The number the app knows a skill by, as text: of a skill code, where a part of a skill (`BH1`) has its skill's, and of
 * a number that is another one of the same skill. Anything else as it is. With no class, the numbers that depend on it stay.
 */
export function skillNumber(skill: string, className?: string): string {
  const entry = Object.hasOwn(coded, skill) ? coded[skill] : undefined
  const no = entry?.no ?? (entry?.of === undefined ? undefined : coded[entry.of]?.no)
  const own = className === undefined ? undefined : twins[className]?.[skill]
  return String(no ?? own ?? versions[skill]?.of ?? skill)
}

/** A `seq` with its codes as numbers: `~M EM:1` is `~4711 4723:1`. */
export const seqInNumbers = (seq: string, className?: string): string =>
  toSeq(parseSeq(seq).map((step) => ({ ...step, skill: skillNumber(step.skill, className) })))

/** The keys of a map by skill, such as `inputs`, as numbers. A key that is one already wins. */
export const keysInNumbers = <T>(
  bySkill: Readonly<Record<string, T>>,
  className?: string,
): Record<string, T> => ({
  ...Object.fromEntries(
    Object.entries(bySkill).map(([skill, value]) => [skillNumber(skill, className), value]),
  ),
  ...Object.fromEntries(
    Object.entries(bySkill).filter(([skill]) => skillNumber(skill, className) === skill),
  ),
})

/** The slots of a layout, with their skills as numbers. */
export const slotsInNumbers = <Slot extends { skill: string | null }>(
  slots: readonly Slot[],
  className?: string,
): Slot[] =>
  slots.map((slot) =>
    slot.skill === null ? slot : { ...slot, skill: skillNumber(slot.skill, className) },
  )

const isOfCodes = (of: ClassSpec) => of.class === 'Ninja' && of.spec === 'Succession'

/** Skill number → our input, where the tooltip's first line is a sentence or leaves a part out. */
const OWN_INPUTS = Object.values(coded).flatMap(({ no, input }) =>
  no !== undefined && input !== undefined ? [[String(no), input] as const] : [],
)
const withInputs = new WeakMap<ClassInfo, ClassInfo>()

/**
 * What the tooltips say of the skills of a class and spec, with our inputs
 * over theirs. The same tooltips give the same object.
 */
export function withOwnInputs(of: ClassSpec, info: ClassInfo | undefined): ClassInfo | undefined {
  if (!info || !isOfCodes(of)) return info
  const known = withInputs.get(info)
  if (known) return known
  const own = OWN_INPUTS.flatMap(([no, input]) => (info[no] ? [[no, { ...info[no], input }]] : []))
  const made: ClassInfo = { ...info, ...Object.fromEntries(own) }
  withInputs.set(info, made)
  return made
}

/** Of the class and spec the codes are of: skill number → where the game keeps its input guide text. */
const NINJA_NOTES: Skills = Object.fromEntries(
  Object.values(coded).flatMap(({ name, no, note_no }) =>
    no !== undefined && note_no !== undefined ? [[String(no), { name, no, note_no }]] : [],
  ),
)
const NO_NOTES: Skills = {}

/**
 * The skills of a class and spec whose input guide text the game is known to
 * keep under another number (`note_no`), by their number. Not by the number
 * alone: Ninja and Kunoichi share skills, and were seen only on a Ninja.
 */
export const knownNotes = (of: ClassSpec): Skills =>
  isOfCodes(of) ? NINJA_NOTES : NO_NOTES
