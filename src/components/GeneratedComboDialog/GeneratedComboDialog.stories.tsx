import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { skillIcon } from '../../data/icons.ts'
import { GeneratedComboDialog } from './GeneratedComboDialog.tsx'

const icon = (code: string, name: string) => ({ code, src: skillIcon(code), name })
const SKILLS = [
  { ...icon('BH', 'Beheading the Dead IV'), seconds: 0.5 },
  { ...icon('SF', 'Shuriken Flight IV'), seconds: 0.66 },
  { ...icon('GC', 'Ghost Claw'), seconds: 0.93 },
  { ...icon('DC', 'Ninjutsu: Decapitation'), seconds: 0.89 },
  { ...icon('MD', 'Shuriken: Moon Dive'), seconds: 0.59 },
]

const meta = preview.meta({
  component: GeneratedComboDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Combo 1',
    item: {
      figures: [],
      skills: [...SKILLS, ...SKILLS, ...SKILLS, ...SKILLS],
      learn: SKILLS.slice(2),
      about: '',
      summary: '124,150 %/s, 9.90 s, attack speed 10% to 53%',
      used: false,
    },
    onUse: fn(),
    onClose: fn(),
  },
})

/** Mock 155: the title and the buttons stay in view while the skills scroll. */
export const Open = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Use this combo' }))
    await expect(args.onUse).toHaveBeenCalled()
  },
})

/** The builder has it already: there is nothing to do but close. */
export const Used = meta.story({ args: { item: { ...Open.composed.args.item, used: true } } })

/** Mock 158. */
export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })
