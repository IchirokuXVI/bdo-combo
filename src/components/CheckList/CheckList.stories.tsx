import preview from '../../../.storybook/preview'
import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { builderChecks, researchedSkills, type BuilderSkills } from '../../data/builderView.ts'
import { fromSeq, placeWaits, scoreBuilding } from '../../data/comboBuilder.ts'
import { methodData, sourceData } from '../../data/dpsMethod.ts'
import { gameSource } from '../../data/gameMethod.ts'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { COMBO_SOURCES, sourceFor, type CombosFile } from '../../data/researchData.ts'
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

// Hashashin Succession has its times from the game's files (decision 0049).
const hashashin = hashashinFile as unknown as GameSkillsFile
const fromFiles: BuilderSkills = {
  source: sourceFor('Hashashin', 'Succession'),
  data: sourceData(gameSource(hashashin), 'hashashin-succession'),
  nameOf: (number) => hashashin.skills[number]?.name ?? number,
  iconOf: () => undefined,
}
function fileChecks(seq: string) {
  const steps = fromSeq(seq)
  return builderChecks(scoreBuilding(steps, false, fromFiles.data!), steps, false, fromFiles)
}

const meta = preview.meta({ component: CheckList })

/** Mock 5: every buff lasts, so there is no "Problem"; one link was not seen in footage. */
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

/**
 * A class with its times from the game's files: each buff of the combo's
 * skills, and the line that says the times are estimates, with the attack speed.
 */
export const FromTheGameFiles = meta.story({
  name: "A class from the game's files",
  args: { checks: fileChecks('5493 5673 5679 5666') },
})

/** The way from Hourglass of Death into Haladie Throw needs a condition nobody could judge. */
export const PairNotSure = meta.story({
  name: 'A pair that is not sure',
  args: { checks: fileChecks('5493 5516 5673') },
})

/** Two Rabam skills of one choice: the character can learn only one (decision 0066). */
export const LearnedTogether = meta.story({
  name: 'Skills that cannot be learned together',
  args: { checks: fileChecks('5711 5673 5710') },
})

/** An empty combo: no buff is applied yet, but Melee AP +20 is up at the start (decision 0063). */
export const Empty = meta.story({ args: { checks: checks('') } })

/** Mock 60: an empty combo of a class whose buffs are known only from its skills. */
export const NothingToCheck = meta.story({
  name: 'Nothing to check yet',
  args: { checks: fileChecks('') },
})
