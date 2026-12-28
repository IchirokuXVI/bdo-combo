// For stories: reads what the pages fetch for Succession Ninja, whose
// ready-made combos and layouts most stories show, before the story file that
// imports this runs. Such a file can then work out its items as it loads.
import { loadedGameSkills, loadGameSkills } from './gameSkills.ts'
import { loadedSkillInfo, loadSkillInfo } from './skillInfo.ts'
import { loadSkillTable } from './skillVersions.ts'

export const NINJA_SPEC = { class: 'Ninja', spec: 'Succession' }

/** The table of every skill: the names of the skills, and what a slot can be given. */
export const [SKILL_TABLE] = await Promise.all([
  loadSkillTable(),
  loadGameSkills(NINJA_SPEC),
  loadSkillInfo(NINJA_SPEC.class),
])
// These two keep a failed read to themselves.
if (!loadedGameSkills(NINJA_SPEC) || !loadedSkillInfo(NINJA_SPEC.class)) {
  throw new Error('The data of Succession Ninja was not read')
}
