// The numbers a skill was once known by, as the one the game uses now: the
// app listed 5368 Succession: Flow: Savage Fang, which is 2490 (decision
// 0089). A patch can renumber a skill at any time, so everything that was
// saved goes through here each time it is read.
import versionsFile from '../../docs/research/skill-versions.json'
import { parseSeq, toSeq } from './seq.ts'

const versions: Readonly<Record<string, { of: number }>> = versionsFile.versions
/** By class: the number of another class → this class's own for the same skill (Witch: 4963 → 4964). */
const twins: Readonly<Record<string, Readonly<Record<string, number>>>> = versionsFile.twins

/**
 * The number the app knows a skill by now, as text: of a number that is another one of the same skill. Anything else as
 * it is. With no class, the numbers that depend on it stay.
 */
export const skillNumber = (skill: string, className?: string): string =>
  String((className === undefined ? undefined : twins[className]?.[skill]) ?? versions[skill]?.of ?? skill)

/** A saved `seq` with the numbers of now. */
export const seqInNumbers = (seq: string, className?: string): string =>
  toSeq(parseSeq(seq).map((step) => ({ ...step, skill: skillNumber(step.skill, className) })))

/** The keys of a saved map by skill, such as `inputs`, as the numbers of now. A key that is one already wins. */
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

/** The slots of a saved layout, with their skills as the numbers of now. */
export const slotsInNumbers = <Slot extends { skill: string | null }>(
  slots: readonly Slot[],
  className?: string,
): Slot[] =>
  slots.map((slot) =>
    slot.skill === null ? slot : { ...slot, skill: skillNumber(slot.skill, className) },
  )
