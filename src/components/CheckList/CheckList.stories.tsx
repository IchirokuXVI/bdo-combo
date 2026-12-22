import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { builderChecks, researchedSkills } from '../../data/builderView.ts'
import { fromSeq, placeWaits, scoreBuilding } from '../../data/comboBuilder.ts'
import { methodData } from '../../data/dpsMethod.ts'
import { COMBO_SOURCES, type CombosFile } from '../../data/researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { CheckList } from './CheckList.tsx'

// The real checks, worked out by the app, with Melee AP +20 up for 6 s.
const data = methodData(NINJA_SUCCESSION_SKILLS, (combosFile as CombosFile).skills)
const skills = researchedSkills(COMBO_SOURCES[0], data)
function checks(seq: string, { loop = false, waits = false } = {}) {
  let steps = fromSeq(seq)
  if (waits) steps = placeWaits(steps, loop, data, { effectsUp: { AP: 6 } })
  const result = scoreBuilding(steps, loop, data, loop ? {} : { effectsUp: { AP: 6 } })
  return builderChecks(result, steps, loop, skills)
}

const meta = preview.meta({ component: CheckList })

/** Mock 5: every check passes; one link was not seen in footage. */
export const AllOk = meta.story({
  name: 'All OK',
  args: { checks: checks('SS FB RR SF FC BH BM GC SS M') },
})

/** Mock 21: the combo breaks at step 4. */
export const Broken = meta.story({ args: { checks: checks('SS FB RR SS SF FC BH BM GC M') } })

/** Mock 62: a loop that cannot start again. */
export const LoopProblem = meta.story({
  name: 'Loop that cannot restart',
  args: { checks: checks('BM GC SS FB RR SF FC BH M', { loop: true }) },
})

/** Mock 61: a loop whose Melee AP +20 drops before it is renewed. */
export const BuffProblem = meta.story({
  name: 'A buff that drops',
  args: { checks: checks('SS FB RR SF FC BH BM GC SS M', { loop: true, waits: true }) },
})

/** Mock 65: two skills with no timings. */
export const NoTimings = meta.story({
  name: 'Skills with no timings',
  args: { checks: checks('SS FB RR SF NS FC BH BM GC SS M AC') },
})

/** Mock 60: an empty combo. */
export const Empty = meta.story({ args: { checks: checks('') } })
