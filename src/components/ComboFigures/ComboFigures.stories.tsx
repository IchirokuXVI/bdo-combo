import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { fromSeq, scoreBuilding } from '../../data/comboBuilder.ts'
import { comboPageData } from '../../data/comboPage.ts'
import { methodData } from '../../data/dpsMethod.ts'
import type { CombosFile } from '../../data/researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { ComboFigures } from './ComboFigures.tsx'

// The real figures, worked out by the app (dps-method.md).
const figures = (id: string) => comboPageData('ninja-succession', id)!.combo!.figures

const meta = preview.meta({ component: ComboFigures })

/** C1 with the default parameters: 110,404 %/s over 9.16 s, up to 43%. */
export const C1 = meta.story({ args: { figures: figures('C1') } })

/** A community combo has its timings off: total damage without buffs, and skills. */
export const B1NoTimes = meta.story({
  name: 'B1, no times',
  args: { figures: figures('B1') },
})

/** Loops are not scored yet: their damage and skills only. */
export const B3Loop = meta.story({
  name: 'B3, loop',
  args: { figures: figures('B3') },
})

// Mock 21: the second Shadow Slash is still on cooldown at step 4, waits off.
const broken = scoreBuilding(
  fromSeq('SS FB RR SS SF FC BH BM GC M'),
  false,
  methodData(NINJA_SUCCESSION_SKILLS, (combosFile as CombosFile).skills),
  { effectsUp: { AP: 6 } },
)

/** Mock 21: broken at step 4, 67,598 over 1.78 s, "3 of 10" skills counted. */
export const Broken = meta.story({
  name: 'Broken, in the combo builder',
  args: {
    figures: {
      dps: broken.dps,
      duration: broken.duration,
      damage: broken.damage,
      timed: true,
      skills: broken.steps.length,
      counted: broken.counted,
    },
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { figures: figures('C1') },
})

// The figures drawn in mock 112, for C1 with Hermesia Castle and the typical
// AP. They hold the old time margin (decision 0062); the app shows others.
const c1WithParameters = {
  dps: 110910,
  duration: 9.12,
  timed: true,
  skills: 21,
  attackSpeed: 'Up to 50%',
}

/** Mock 112: AP or monster not set, so skill percent only. */
export const NoDamage = meta.story({
  name: 'No damage',
  args: { figures: c1WithParameters, line: 'Hermesia Castle, 2,220 AP' },
})

/** Mock 98: AP and monster given, so damage shows beside the skill percent. */
export const WithDamage = meta.story({
  name: 'With damage',
  args: {
    figures: {
      dps: 116531,
      damagePerSecond: 447911,
      passDamage: 2435829,
      duration: 5.44,
      timed: true,
      skills: 10,
      attackSpeed: 'Any',
    },
    line: 'Hermesia Castle, 2,213 AP',
  },
})

/** Mock 100: a monster DP typed in place of a zone. */
export const CustomMonsterDp = meta.story({
  name: 'Custom monster DP',
  args: {
    figures: {
      dps: 112358,
      damagePerSecond: 567964,
      passDamage: 3088703,
      duration: 5.44,
      timed: true,
      skills: 10,
      attackSpeed: 'Any',
    },
    line: 'Monster with 1,900 DP, 2,213 AP',
  },
})

const tooFast = {
  what: 'Too fast for this combo.',
  detail:
    'At your 75% attack speed, Shuriken Malice in step 12 is not ready yet. The figures are for 50%.',
}

/** Mock 112: the figures are those of the highest attack speed that works. */
export const TooFast = meta.story({
  name: 'Too fast',
  args: { ...NoDamage.input.args, speed: tooFast },
})

/** Mock 112. Story data: no combo of ours loses a buff when slower, so the figures are the mock's. */
export const TooSlow = meta.story({
  name: 'Too slow',
  args: {
    figures: { dps: 88400, duration: 11.2, timed: true, skills: 21, attackSpeed: '42% to 72%' },
    line: 'Hermesia Castle, 2,220 AP',
    speed: {
      what: 'Too slow for this combo.',
      detail:
        'At your 35% attack speed, Monster DP -20 runs out before step 14. The combo still works, with less damage.',
    },
  },
})

/** Mock 112: the repeating pass first, then the first pass. */
export const LoopWithFirstPass = meta.story({
  name: 'Loop, with its first pass',
  args: {
    figures: {
      dps: 65081,
      firstPassDps: 104043,
      duration: 14.64,
      timed: true,
      skills: 20,
      attackSpeed: 'Up to 50%',
    },
    line: 'Hermesia Castle, 2,220 AP',
  },
})

/** The message of mock 112 with the longest skill name of the class. */
export const LongestMessage = meta.story({
  name: 'Longest message',
  args: {
    ...NoDamage.input.args,
    speed: {
      what: 'Too fast for this combo.',
      detail:
        'At your 75% attack speed, Evasive Shuriken Malice in step 12 is not ready yet. The figures are for 50%.',
    },
  },
})

/** Mock 103: the main number shares its row. */
export const WithDamageOnAPhone = meta.story({
  name: 'With damage, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: WithDamage.input.args,
})

export const TooFastOnAPhone = meta.story({
  name: 'Too fast, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: TooFast.input.args,
})

export const LoopOnAPhone = meta.story({
  name: 'Loop, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: LoopWithFirstPass.input.args,
})

export const LongestMessageOnAPhone = meta.story({
  name: 'Longest message, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: LongestMessage.input.args,
})
