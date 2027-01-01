// Succession Ninja by its skill codes, with the times of our footage: what
// the app had before decision 0071. The app never reads this file. Tests and
// stories do, for the rules the game's files have no data for (a skill that
// cannot come first, last or after a wait) and for the worked examples of
// specs/dps-method.md, which are of these times.
import combosFile from '../../docs/research/ninja-succession/footage-combos.json'
import type { BuilderSkills } from './builderView.ts'
import { methodData, type MethodData } from './dpsMethod.ts'
import { skillIcon } from './icons.ts'
import type { ComboSource, CombosFile } from './researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from './skillData.ts'

const file = combosFile as CombosFile

export const FOOTAGE_SOURCE: ComboSource = {
  folder: 'ninja-succession',
  class: 'Ninja',
  spec: 'Succession',
  file,
}

export const FOOTAGE_DATA: MethodData = methodData(
  NINJA_SUCCESSION_SKILLS,
  file.skills,
  'ninja-succession',
)

/** The skills by their codes, named and drawn from footage-combos.json. */
export const FOOTAGE_SKILLS: BuilderSkills = {
  source: FOOTAGE_SOURCE,
  data: FOOTAGE_DATA,
  nameOf: (code) => file.skills[code]?.name ?? code,
  iconOf: (code) => skillIcon(code) ?? skillIcon(file.skills[code]?.of ?? code),
}
