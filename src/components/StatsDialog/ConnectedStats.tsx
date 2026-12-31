import { useContext, useMemo } from 'react'
import type { ClassSpec } from '../../data/classes.ts'
import type { ScoredClass } from '../../data/comboFigures.ts'
import { specFolder, specKey, useGameSkills } from '../../data/gameSkills.ts'
import { loadedSkillInfo, useSkillInfo } from '../../data/skillInfo.ts'
import type { ParametersStore } from '../../data/parametersKept.ts'
import { useParameters } from '../../data/useParameters.ts'
import { addOnIcon } from './addOnIcon.tsx'
import { OpenDialogContext } from './openDialog.ts'
import { StatsDialog, type StatsDialogProps } from './StatsDialog.tsx'

export type ConnectedStatsProps = {
  /** The class and spec of the page. */
  of: ClassSpec
  /** The combo of the page, if it has one, and the names of its skills. */
  combo?: StatsDialogProps['combo'] & { skills?: ScoredClass['skills'] }
  /** Where the stats are kept: the browser, unless a story gives its own. */
  store?: ParametersStore
}

const NO_SKILLS: ScoredClass['skills'] = {}

function OpenStats({ of, combo, store }: ConnectedStatsProps) {
  const { close } = useContext(OpenDialogContext)
  const [parameters, keepParameters] = useParameters(store)
  // A page loads only the classes it shows: the dialog asks for its own.
  useSkillInfo([of.class])
  useGameSkills([specKey(of)])
  const { class: name, spec } = of
  const folder = specFolder(of)
  const skills = combo?.skills ?? NO_SKILLS
  const scored = useMemo(() => ({ folder, skills }), [folder, skills])
  const info = loadedSkillInfo(name, spec)
  const icon = useMemo(() => addOnIcon(scored, (code) => info?.[code]?.iconUrl), [scored, info])
  return (
    <StatsDialog
      parameters={parameters}
      onChange={keepParameters}
      of={scored}
      combo={combo}
      icon={icon}
      onClose={close}
    />
  )
}

/**
 * Stats over a page, while the navbar or the line under a combo's figures has
 * it open. Every page draws one, with its class and its combo.
 */
export function ConnectedStats(props: ConnectedStatsProps) {
  const { open } = useContext(OpenDialogContext)
  return open === 'stats' ? <OpenStats {...props} /> : null
}
