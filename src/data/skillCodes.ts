// The numbers a skill was once known by, as the one the game uses now: the
// app listed 5368 Succession: Flow: Savage Fang, which is 2490 (decision
// 0089). And the skill codes of Succession Ninja (`BM`), which the app saved
// before decision 0071, as numbers: only for what users saved then
// (savedRecords.ts). The data files the app reads have numbers only.
import versionsFile from '../../docs/research/skill-versions.json'
import textsFile from '../../docs/research/ninja-succession/skill-texts.json'
import type { ClassSpec } from './classes.ts'
import { parseSeq, toSeq } from './seq.ts'
import type { ClassInfo } from './skillInfo.ts'
import type { Skills } from './skillNumbers.ts'

/** Code → number, as they were saved. It never changes. `BH1`, the first hit of `BH`, has its skill's. */
const SAVED_CODES: Readonly<Record<string, number>> = {
  BH1: 4719, BH: 4719, M: 4711, EM: 4723, HA: 6796, BM: 4704, BS: 4707, CT: 2078,
  FB: 4721, SF: 4715, MD: 2756, DC: 2811, FC: 4720, GC: 4038, RR: 4724, SM: 4722,
  ST: 3111, SS: 4701, DF: 4725, AC: 3112, CS: 3113, SC: 3116, GG: 3117, BO: 3129,
  DD: 3107, TK: 3105, MC: 4691, NS: 1684, BJ: 700, CC: 1701, TC: 1670, GS: 920,
  AS: 6797,
}

const versions: Readonly<Record<string, { of: number }>> = versionsFile.versions
/** By class: the number of another class → this class's own for the same skill (Witch: 4963 → 4964). */
const twins: Readonly<Record<string, Readonly<Record<string, number>>>> = versionsFile.twins

/**
 * The number the app knows a skill by now, as text: of a number that is another one of the same skill. Anything else as
 * it is. With no class, the numbers that depend on it stay.
 */
export const skillNumber = (skill: string, className?: string): string =>
  String((className === undefined ? undefined : twins[className]?.[skill]) ?? versions[skill]?.of ?? skill)

/** The same, of a skill in a saved item, where it may also be a code. */
const savedSkill = (skill: string, className?: string): string =>
  Object.hasOwn(SAVED_CODES, skill) ? String(SAVED_CODES[skill]) : skillNumber(skill, className)

/** A saved `seq` with its codes and old numbers as the numbers of now: `~M EM:1` is `~4711 4723:1`. */
export const seqInNumbers = (seq: string, className?: string): string =>
  toSeq(parseSeq(seq).map((step) => ({ ...step, skill: savedSkill(step.skill, className) })))

/** The keys of a saved map by skill, such as `inputs`, as the numbers of now. A key that is one already wins. */
export const keysInNumbers = <T>(
  bySkill: Readonly<Record<string, T>>,
  className?: string,
): Record<string, T> => ({
  ...Object.fromEntries(
    Object.entries(bySkill).map(([skill, value]) => [savedSkill(skill, className), value]),
  ),
  ...Object.fromEntries(
    Object.entries(bySkill).filter(([skill]) => savedSkill(skill, className) === skill),
  ),
})

/** The slots of a saved layout, with their skills as the numbers of now. */
export const slotsInNumbers = <Slot extends { skill: string | null }>(
  slots: readonly Slot[],
  className?: string,
): Slot[] =>
  slots.map((slot) =>
    slot.skill === null ? slot : { ...slot, skill: savedSkill(slot.skill, className) },
  )

// ------------------------------------------- what is typed in for a skill

/** Of Succession Ninja: skill number → our input, and where the game keeps its input guide text. */
const texts: Readonly<Record<string, { input?: string; note_no?: number }>> = textsFile.skills
const hasTexts = (of: ClassSpec) => of.class === 'Ninja' && of.spec === 'Succession'

const withInputs = new WeakMap<ClassInfo, ClassInfo>()

/**
 * What the tooltips say of the skills of a class and spec, with our inputs
 * over theirs, where the tooltip's first line is a sentence or leaves a part
 * out. The same tooltips give the same object.
 */
export function withOwnInputs(of: ClassSpec, info: ClassInfo | undefined): ClassInfo | undefined {
  if (!info || !hasTexts(of)) return info
  const known = withInputs.get(info)
  if (known) return known
  const own = Object.entries(texts).flatMap(([no, { input }]) =>
    info[no] && input !== undefined ? [[no, { ...info[no], input }]] : [],
  )
  const made: ClassInfo = { ...info, ...Object.fromEntries(own) }
  withInputs.set(info, made)
  return made
}

/** The same skills, where the input guide text has a number of its own. Each has its number as its name: none is shown. */
const NINJA_NOTES: Skills = Object.fromEntries(
  Object.entries(texts).flatMap(([no, { note_no }]) =>
    note_no === undefined ? [] : [[no, { name: no, no: Number(no), note_no }]],
  ),
)
const NO_NOTES: Skills = {}

/**
 * The skills of a class and spec whose input guide text the game is known to
 * keep under another number (`note_no`), by their number. Not by the number
 * alone: Ninja and Kunoichi share skills, and were seen only on a Ninja.
 */
export const knownNotes = (of: ClassSpec): Skills => (hasTexts(of) ? NINJA_NOTES : NO_NOTES)
