// The number the game's files know a skill by (`SkillNo`). The numbers are in
// the data files (specs/research-data-files.md, `no`), never here. No
// component.
import type { SlotKind } from './layoutEditing.ts'
import type { LayoutSlot, SkillCode } from './researchData.ts'

/** Skills by their number or code, with what the app knows of the numbers of each. */
export type Skills = Readonly<Record<string, SkillCode>>

/**
 * The number written into a slot for a skill, or none when the app does not
 * know it. A skill of a class with no data is its number already (decision
 * 0027, point 3) and is written as it is.
 */
export function slotSkillNumber(skill: string, kind: SlotKind, skills: Skills): number | undefined {
  if (/^\d+$/.test(skill)) return Number(skill) || undefined
  const known = skills[skill]
  return (kind === 'qs' ? known?.quick_no : undefined) ?? known?.no
}

/**
 * The number the input guide text of a skill is kept under (`note_no`).
 * Where the app does not know it, the number of the slot: the game shows a
 * text written so, and moves it to its own number when it closes.
 */
export function noteNumber(skill: string, skills: Skills): number | undefined {
  return skills[skill]?.note_no ?? slotSkillNumber(skill, 'cd', skills)
}

/** The skills of these slots that have no number, each once: such a slot cannot be written. */
export function skillsWithNoNumber(
  slots: readonly LayoutSlot[],
  kind: SlotKind,
  skills: Skills,
): string[] {
  const missing = slots.flatMap(({ skill }) =>
    skill !== null && slotSkillNumber(skill, kind, skills) === undefined ? [skill] : [],
  )
  return [...new Set(missing)]
}

/** The reason shown for a skill with no number. */
export function noNumberText(skill: string, skills: Skills): string {
  return `The app does not know the game's number of ${skills[skill]?.name ?? skill}.`
}
