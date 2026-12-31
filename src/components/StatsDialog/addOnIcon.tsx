import type { ReactNode } from 'react'
import { ADD_ON_SKILLS, type ScoredClass } from '../../data/comboFigures.ts'
import { stepNames } from '../../data/parameters.ts'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'

/**
 * The icon of a skill that takes add-ons, by the planner's number: that of
 * the first of its steps `iconOf` has one for.
 */
export function addOnIcon(
  { folder, skills }: ScoredClass,
  iconOf: (code: string) => string | undefined,
): (no: number) => ReactNode {
  const stepsOf = stepNames(skills)
  return (no) => {
    const skill = ADD_ON_SKILLS.classes[folder]?.find((one) => one.no === no)
    for (const code of skill ? stepsOf(skill) : []) {
      const src = iconOf(code)
      if (src) return <SkillIcon code={code} src={src} size="fill" />
    }
    return undefined
  }
}
