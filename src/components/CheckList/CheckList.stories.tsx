import preview from '../../../.storybook/preview'
import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import warriorFile from '../../../docs/research/warrior-awakening/game-skills.json'
import { builderChecks, type BuilderSkills } from '../../data/builderView.ts'
import { fromSeq, placeWaits, scoreBuilding } from '../../data/comboBuilder.ts'
import { sourceData } from '../../data/dpsMethod.ts'
import { gameSource } from '../../data/gameMethod.ts'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { sourceFor } from '../../data/researchData.ts'
import { FOOTAGE_DATA as data, FOOTAGE_SKILLS as skills } from '../../data/footageSamples.ts'
import { CheckList } from './CheckList.tsx'

// The real checks, worked out by the app, with Melee AP +20 up for 6 s,
// from the footage samples.
function checks(seq: string, { loop = false, waits = false } = {}) {
  let steps = fromSeq(seq)
  if (waits) steps = placeWaits(steps, loop, data, { effectsUp: { AP: 6 } })
  const result = scoreBuilding(steps, loop, data, loop ? {} : { effectsUp: { AP: 6 } })
  return builderChecks(result, steps, loop, skills)
}

// Hashashin Succession has its times from the game's files (decision 0049).
const skillsOf = (json: unknown, className: string, spec: string, folder: string): BuilderSkills => {
  const file = json as GameSkillsFile
  return {
    source: sourceFor(className, spec),
    data: sourceData(gameSource(file), folder),
    nameOf: (number) => file.skills[number]?.name ?? number,
    iconOf: () => undefined,
  }
}
const hashashin = skillsOf(hashashinFile, 'Hashashin', 'Succession', 'hashashin-succession')
const warrior = skillsOf(warriorFile, 'Warrior', 'Awakening', 'warrior-awakening')
function fileChecks(seq: string, from = hashashin) {
  const steps = fromSeq(seq)
  return builderChecks(scoreBuilding(steps, false, from.data!), steps, false, from)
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

/** Heavy Strike after a wait, with the greatsword of Grave Digging still out (decision 0090). */
export const OtherWeapon = meta.story({
  name: 'A skill of the other weapon',
  args: { checks: fileChecks('1762 ~2833', warrior) },
})

/** An empty combo: no buff is applied yet, but Melee AP +20 is up at the start (decision 0063). */
export const Empty = meta.story({ args: { checks: checks('') } })

/** Mock 60: an empty combo of a class whose buffs are known only from its skills. */
export const NothingToCheck = meta.story({
  name: 'Nothing to check yet',
  args: { checks: fileChecks('') },
})
