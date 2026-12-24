// The rows of "Our changes": every entry of overrides.json with the names
// and values of its skills (mock 93).
import type { ClassSpec } from './classes.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { sourceText, specOf, type Override, type SourceText } from './ourChanges.ts'
import { cooldownText, damageLines, fieldText, nameOf } from './skillPage.ts'

/** A value, and a quiet line under it. */
export type ChangeValue = { text: string; detail?: string }

export type ChangeRow = {
  id: string
  no: string
  of: ClassSpec
  name: string
  read: ChangeValue
  /** Our value, or the skill the app uses. None: nothing is used in its place. */
  inApp?: ChangeValue
  why: string
  source: SourceText
}

const FIELDS: Readonly<Record<string, string>> = { crit: 'Critical hit rate', mp: 'MP', hp: 'HP' }
const fieldName = (field: string) =>
  FIELDS[field] ?? field.charAt(0).toUpperCase() + field.slice(1)

/** The changed values, then the skills left out, in the order of the file. */
export function changeRows(
  entries: readonly Override[],
  fileOf: (of: ClassSpec) => GameSkillsFile | undefined,
): { values: ChangeRow[]; leftOut: ChangeRow[] } {
  const values: ChangeRow[] = []
  const leftOut: ChangeRow[] = []
  for (const entry of entries) {
    const of = specOf(entry)
    const file = fileOf(of)
    const no = String(entry.skill)
    const row = {
      id: `${entry.spec} ${no} ${entry.kind === 'ignore' ? '' : entry.field}`,
      no,
      of,
      why: entry.why,
      source: sourceText(entry.source),
    }
    if (entry.kind === 'ignore') {
      const used = entry.use === undefined ? undefined : file?.skills[String(entry.use)]
      leftOut.push({
        ...row,
        name: nameOf(file?.ignored[no], no),
        read: { text: damageLines(entry.was.damage), detail: cooldownText(entry.was.cooldown) },
        inApp: used && {
          text: nameOf(used, String(entry.use)),
          detail: `${damageLines(used.damage)}, ${cooldownText(used.cooldown)}`,
        },
      })
    } else {
      const detail = fieldName(entry.field)
      values.push({
        ...row,
        name: nameOf(file?.skills[no], no),
        read: { text: fieldText(entry.field, entry.kind === 'set' ? entry.was : null), detail },
        inApp: { text: fieldText(entry.field, entry.value), detail },
      })
    }
  }
  return { values, leftOut }
}
