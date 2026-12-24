import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import rangerFile from '../../../docs/research/ranger-awakening/game-skills.json'
import preview from '../../../.storybook/preview'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { skillDetails } from '../../data/skillPage.ts'
import { CancelTimeline } from './CancelTimeline.tsx'

const hashashin = hashashinFile as unknown as GameSkillsFile
const ranger = rangerFile as unknown as GameSkillsFile

const meta = preview.meta({
  component: CancelTimeline,
  args: { timeline: skillDetails(hashashin, '5493', 0)!.timeline! },
})

/** Mock 88: Absolute: Hourglass of Death. Hits are lost at frame 109. */
export const HitsLostAtFirst = meta.story({ name: 'Hits lost at first' })

/** Mock 91: Absolute: Descending Current with the key held. Late bars have their text before them. */
export const LateCancels = meta.story({
  name: 'Late cancels',
  args: { timeline: skillDetails(ranger, '2866', 0, 'held')!.timeline! },
})

/** Prime: Quicksand IV: eleven hits. */
export const ManyHits = meta.story({
  name: 'Many hits',
  args: {
    timeline: skillDetails(
      hashashin,
      Object.entries(hashashin.skills).find(([, { name }]) => name === 'Prime: Quicksand IV')![0],
      0,
    )!.timeline!,
  },
})

/** Mock 96. */
export const Phone = HitsLostAtFirst.extend({ globals: { viewport: { value: 'phone' } } })
