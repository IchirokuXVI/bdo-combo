import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { fromSeq, scoreBuilding } from '../../data/comboBuilder.ts'
import { comboPageData } from '../../data/comboPage.ts'
import { FOOTAGE_DATA } from '../../data/footageSamples.ts'
import { ComboFigures } from './ComboFigures.tsx'

// The real figures, worked out by the app (dps-method.md).
const figures = (id: string) => comboPageData('ninja-succession', id)!.combo!.figures

/** The line of mock 194, with the user's stats. */
const yours = (line: string) => ({ whose: 'yours' as const, line, onOpen: fn() })

const meta = preview.meta({ component: ComboFigures })

/** C1 with the default parameters: 95,917 %/s over 10.95 s, up to 46%. */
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
  FOOTAGE_DATA,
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

/** Mock 193: seen with the stats the combo was made with, which nobody changes. */
export const ItsOwnStats = meta.story({
  name: "This combo's stats",
  args: {
    figures: c1WithParameters,
    stats: { whose: 'combo', line: 'Hermesia Castle, 2,413 AP', onOpen: fn() },
  },
})

/** Mock 194: opened from a link with stats. */
export const SharedStats = meta.story({
  name: 'The shared stats',
  args: {
    figures: c1WithParameters,
    stats: { whose: 'shared', line: 'Hermesia Castle, 2,413 AP', onOpen: fn() },
  },
})

/** Mock 112: AP or monster not set, so skill percent only. */
export const NoDamage = meta.story({
  name: 'No damage',
  args: { figures: c1WithParameters, stats: yours('Hermesia Castle, 2,220 AP') },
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
    stats: yours('Hermesia Castle, 2,213 AP'),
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
    stats: yours('Monster with 1,900 DP, 2,213 AP'),
  },
})

/** Mock 194: while the user has set no stats. */
export const TypicalStats = meta.story({
  name: 'Typical stats',
  args: {
    figures: c1WithParameters,
    stats: { ...yours('Hermesia Castle, 2,220 AP'), whose: 'typical' },
  },
})

/** Mocks 191 and 200: as the Stats dialog shows them. */
export const Brief = meta.story({ args: { figures: c1WithParameters, brief: true } })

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
    stats: yours('Hermesia Castle, 2,220 AP'),
  },
})

/** Mock 103: the main number shares its row. */
export const WithDamageOnAPhone = meta.story({
  name: 'With damage, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: WithDamage.input.args,
})

export const LoopOnAPhone = meta.story({
  name: 'Loop, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: LoopWithFirstPass.input.args,
})

/** The longest zone: the line breaks before its button, and nothing passes the edge. */
export const LongZoneOnAPhone = meta.story({
  name: 'Long zone, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: {
    figures: c1WithParameters,
    stats: yours('[Dehkia] Gyfin Rhasia Temple (Upper), 2,220 AP'),
  },
})

export const BriefOnAPhone = meta.story({
  name: 'Brief, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: Brief.input.args,
})
