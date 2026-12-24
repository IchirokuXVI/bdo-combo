import { expect } from 'storybook/test'
import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import preview from '../../../.storybook/preview'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { leftOut } from '../../data/ourChanges.ts'
import { SKILL_ICON_URLS } from '../../data/skillIconUrls.ts'
import { skillRows } from '../../data/skillPage.ts'
import { SkillList } from './SkillList.tsx'

const rows = skillRows(hashashinFile as unknown as GameSkillsFile, (no) =>
  leftOut({ class: 'Hashashin', spec: 'Succession' }, no),
)

const meta = preview.meta({
  component: SkillList,
  args: {
    of: 'Hashashin, Succession',
    rows,
    current: '5493',
    // Only some skills have an icon: the others show their number.
    iconOf: (no) => SKILL_ICON_URLS[`pam_skill_${no}`],
    hrefOf: (no) => `#${no}`,
  },
})

/** Mock 88: the skill of the page is in view, the list scrolled to it. */
export const CurrentSkill = meta.story({
  name: 'Current skill',
  play: async ({ canvas, userEvent }) => {
    // A skill with no icon in this story begins with its number.
    const current = canvas.getByRole('link', { current: true })
    await expect(current).toHaveTextContent('Absolute: Hourglass of Death')

    await userEvent.type(canvas.getByRole('textbox', { name: 'Search skills' }), 'HOURGLASS')
    await expect(canvas.getAllByRole('link').map((link) => link.textContent?.replace(/^\d+/, ''))).toEqual([
      'Absolute: Hourglass of Death13,910%, 10 s',
      'Succession: Hourglass of DeathChanged, left out',
      'Hourglass of Defiance IIINo damage, 25 s',
    ])

    await userEvent.type(canvas.getByRole('textbox', { name: 'Search skills' }), 'x')
    await expect(canvas.queryByRole('link')).toBeNull()
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'No skill of Hashashin, Succession has that name.',
    )
  },
})

/** Mock 91: a changed value, with the numbers of the mock, an example. */
export const ChangedSkill = meta.story({
  name: 'Changed skill',
  args: {
    of: 'Ranger, Awakening',
    current: undefined,
    iconOf: () => undefined,
    rows: [
      { no: '2870', name: 'Absolute: Dash Kick', line: '2,122%, no cooldown' },
      { no: '2866', name: 'Absolute: Descending Current', line: '11,800%, 7 s', mark: 'Changed' },
      { no: '2867', name: 'Absolute: Evasive Explosion Shot', line: '4,482%, 9 s' },
    ],
  },
})

/** Mock 95. */
export const Phone = meta.story({
  args: { current: undefined },
  globals: { viewport: { value: 'phone' } },
})
