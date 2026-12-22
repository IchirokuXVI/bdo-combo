// Finds the class and spec of a character from the skills placed in its file
// (decision 0038). The game's files hold neither. No component.
import { oneSpec } from './classes.ts'

/** What `skill-classes.json` says of one skill number. */
export type SkillClass = { classes: readonly string[]; spec?: string }

/** Skill number → its classes and spec. A skill of every class is not in it. */
export type SkillClasses = ReadonlyMap<number, SkillClass>

/** No class when nothing is known; two or more when the skills fit each of them. */
export type FoundClass = { classes: readonly string[]; spec?: string }

export const NOTHING_FOUND: FoundClass = { classes: [] }

// `SkillCoolTimeMemo` also has skill numbers, but not the character's own:
// the same memos are in the files of other classes (skill-classes.md).
const PLACED =
  /<(?:SkillCoolTimeSlot|QuickSlotSkillData|SkillCommandLock|BlackSpiritSkillBlock)\b[^>]*\bSkillNo="(\d+)"/g

/** The skill numbers in the slots, the locked skills and the Black Spirit's of a character's file. */
export function placedSkills(characterFile: string): number[] {
  const numbers = new Set([...characterFile.matchAll(PLACED)].map(([, number]) => Number(number)))
  // An empty slot.
  numbers.delete(0)
  return [...numbers]
}

/**
 * The classes every known skill has in common, and the spec when there is
 * one class: its only spec, or the kind of skill placed when all are of one
 * kind. A number that is not in the table says nothing.
 */
export function findClass(skills: readonly number[], table: SkillClasses): FoundClass {
  let common: readonly string[] | undefined
  const kinds = new Set<string>()
  for (const number of skills) {
    const skill = table.get(number)
    if (!skill) continue
    common = common ? common.filter((one) => skill.classes.includes(one)) : skill.classes
    if (skill.spec) kinds.add(skill.spec)
  }
  if (!common || common.length !== 1) return { classes: common ?? [] }
  const spec = oneSpec(common[0]) ?? (kinds.size === 1 ? [...kinds][0] : undefined)
  return { classes: common, ...(spec && { spec }) }
}

let loading: Promise<SkillClasses> | undefined

/** The table, fetched the first time characters are read and not with every page. */
export function loadSkillClasses(): Promise<SkillClasses> {
  loading ??= import('../../docs/research/skill-classes.json').then(
    ({ default: file }) =>
      new Map(file.skills.map(({ no, ...skill }: { no: number } & SkillClass) => [no, skill])),
  )
  return loading
}
