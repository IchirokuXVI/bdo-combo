import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import preview from '../../../.storybook/preview'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { skillDetails } from '../../data/skillPage.ts'
import { SKILL_ICON_URLS } from '../../data/skillIconUrls.ts'
import { CancelList } from './CancelList.tsx'

/** Absolute: Hourglass of Death of Hashashin, Succession. */
const hourglass = skillDetails(hashashinFile as unknown as GameSkillsFile, '5493', 0)!

const meta = preview.meta({
  component: CancelList,
  args: {
    direction: 'into',
    cancels: hourglass.into,
    // Only some skills have an icon: the others show their number.
    iconOf: (no) => SKILL_ICON_URLS[`pam_skill_${no}`],
  },
})

/** Mock 88: hits lost at the first frame are underlined. */
export const Into = meta.story()

/** Mock 89. */
export const From = meta.story({ args: { direction: 'from', cancels: hourglass.from } })

/** Mock 91: more attacks than hits on one enemy, and a cancel with no frame after all hits. */
export const NotCounted = meta.story({
  name: 'Hits not counted',
  args: {
    cancels: [
      { id: '1', no: '2801', name: 'Absolute: Blasting Gust', frame: 0, landed: 'None', loses: true, afterHits: 105, start: 'Start 2 of 5' },
      { id: '2', no: '3201', name: 'Absolute: Evasive Shot', frame: 40, landed: 'Some', loses: true, start: 'Start 1 of 4' },
      { id: '3', no: '2802', name: 'Absolute: Will of the Wind', frame: 113, landed: 'All', loses: false, afterHits: 113, start: 'Its only start', condition: 'Not sure: needs stamina' },
    ],
  },
})

/** Mock 96. */
export const IntoOnAPhone = Into.extend({
  name: 'Into, on a phone',
  globals: { viewport: { value: 'phone' } },
})

export const FromOnAPhone = From.extend({
  name: 'From, on a phone',
  globals: { viewport: { value: 'phone' } },
})
