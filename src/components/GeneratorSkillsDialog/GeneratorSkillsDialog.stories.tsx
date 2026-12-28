import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import type { ChoiceGroup, ExcludableSkill } from '../../data/generatorView.ts'
import { GeneratorSkillsDialog, type GeneratorSkillsDialogProps } from './GeneratorSkillsDialog.tsx'

const pair = (kind: string, n: number, state = 0): ChoiceGroup['choices'][number] =>
  ['Focus', 'Areal'].map((form, i) => ({
    code: `${kind}${n}${form}`,
    name: `${kind} ${n}: ${form}`,
    line: state === 0 || i === 0 ? '30 s cooldown' : 'Not learned',
    state: state === 0 ? 'open' : i === 0 ? 'picked' : 'not learned',
  }))
const GROUPS: ChoiceGroup[] = [
  { title: 'Rabam skills', note: '3 pairs', choices: [1, 2, 3].map((n) => pair('Thunder', n)) },
  {
    title: 'Prime skills',
    note: '11 pairs',
    choices: Array.from({ length: 11 }, (_, i) => pair('Meteor', i + 1, i < 2 ? 1 : 0)),
  },
]
const SKILLS: ExcludableSkill[] = Array.from({ length: 34 }, (_, i) => ({
  code: String(4900 + i),
  name: `Sample Skill ${i + 1}`,
  line: i === 5 || i === 9 ? 'You learn Meteor 1: Focus' : `${i + 1} s cooldown`,
  state: i === 5 || i === 9 ? 'locked' : i === 12 ? 'excluded' : 'used',
}))

/** Ticks and untick as the page does; the picks are the page's to work out. */
function Controlled(props: GeneratorSkillsDialogProps) {
  const [skills, setSkills] = useState(props.skills)
  const [cooldown, setCooldown] = useState(props.cooldown)
  return (
    <GeneratorSkillsDialog
      {...props}
      skills={skills}
      cooldown={cooldown}
      onCooldown={(next) => {
        setCooldown(next)
        props.onCooldown(next)
      }}
      onExclude={(code, excluded) => {
        setSkills((now) =>
          now.map((one) => (one.code === code ? { ...one, state: excluded ? 'excluded' : 'used' } : one)),
        )
        props.onExclude(code, excluded)
      }}
    />
  )
}

const meta = preview.meta({
  component: GeneratorSkillsDialog,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Controlled {...args} />,
  args: {
    of: 'Wizard, Succession',
    groups: GROUPS,
    picked: 2,
    onPick: fn(),
    onClearPicks: fn(),
    skills: SKILLS,
    cooldown: { on: true, seconds: 60 },
    onCooldown: fn(),
    onExclude: fn(),
    onClose: fn(),
  },
})

/** Mock 154: a skill that is ticked stays in its place, so the next one is where it was. */
export const Open = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Thunder 2: Areal/ }))
    await expect(args.onPick).toHaveBeenCalledWith('Thunder2Areal')
    await userEvent.click(canvas.getByRole('button', { name: 'Clear picks' }))
    await expect(args.onClearPicks).toHaveBeenCalled()

    const names = () => canvas.getAllByRole('checkbox', { name: /Sample/ }).map((box) => box.closest('li')!.textContent)
    const before = names()
    await userEvent.click(canvas.getByRole('checkbox', { name: /^Sample Skill 4 / }))
    await expect(args.onExclude).toHaveBeenCalledWith('4903', true)
    await expect(names()).toEqual(before)

    const seconds = canvas.getByRole('textbox', { name: 'Seconds of cooldown' })
    await userEvent.clear(seconds)
    await userEvent.type(seconds, '30')
    await expect(args.onCooldown).toHaveBeenLastCalledWith({ on: true, seconds: 30 })

    await userEvent.type(canvas.getByRole('textbox', { name: 'Search skills' }), 'skill 33')
    await expect(canvas.getAllByRole('checkbox', { name: /Sample/ })).toHaveLength(1)
  },
})

/** Mocks 179 and 180: a skill that no combo uses says what it changes, and a form is the first group. */
export const WhatASkillChanges = meta.story({
  name: 'What a skill changes',
  args: {
    of: 'Sample class, Ascension',
    picked: 1,
    groups: [
      {
        title: 'Form',
        note: 'The combo starts in it',
        choices: [
          [
            { code: 'a', name: 'Sacramentum', line: '60 s. Opens 9 skills, closes 10', state: 'picked' },
            { code: 'b', name: 'Purgatum', line: 'Not learned', state: 'not learned' },
          ],
        ],
      },
      {
        title: 'Rabam skills',
        note: '2 pairs',
        choices: [
          pair('Thunder', 1),
          [
            { code: 'c', name: 'Piercing Round', line: 'Changes 4 skills: monster DP −25 for 10 s', state: 'open' },
            { code: 'd', name: 'Explosive Round', line: 'Changes 2 skills: damage +10%', state: 'open' },
          ],
        ],
      },
    ],
  },
})

/** Mocks 181 and 182. */
export const WhatASkillChangesOnAPhone = WhatASkillChanges.extend({
  name: 'What a skill changes, on a phone',
  globals: { viewport: { value: 'phone' } },
})

/** Mocks 156 and 157: one side at a time. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: /^Thunder 1: Focus/ })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Excluded (3)' }))
    await expect(canvas.getByRole('textbox', { name: 'Search skills' })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /^Thunder 1: Focus/ })).toBeNull()
  },
})
