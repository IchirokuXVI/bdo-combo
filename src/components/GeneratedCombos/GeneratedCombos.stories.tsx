import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import type { GeneratedItem } from '../../data/generatorView.ts'
import { skillIcon } from '../../data/icons.ts'
import { GeneratedCombos } from './GeneratedCombos.tsx'

const icon = (code: string) => ({ code, src: skillIcon(code), name: code })

/** Mock 148: a combo of Succession Ninja. */
const item = (dps: string, codes: string, more: Partial<GeneratedItem> = {}): GeneratedItem => ({
  loop: false,
  figures: [
    { label: 'DPS (%/s)', value: dps },
    { label: 'Duration', value: '9.90 s' },
    { label: 'Skills a second', value: '2.2' },
    { label: 'Damage of one pass', value: '2,423,131' },
    { label: 'Attack speed needed', value: '10% to 53%' },
  ],
  skills: codes.split(' ').map(icon),
  learn: [icon('MD'), icon('DC'), icon('GC')],
  about: `${codes.split(' ').length} skills. Learn Moon Dive, Decapitation, Ghost Claw.`,
  summary: `${dps} %/s, 9.90 s, attack speed 10% to 53%`,
  used: false,
  ...more,
})
const SKILLS = 'BH SF GC FC SS SM M FB CT DC RR EM ST FC BM SF HA SS MD M SM CT'
const ITEMS = [item('124,150', SKILLS), item('123,797', `${SKILLS} EM`), item('123,787', SKILLS)]
const LINE = 'Most damage, ends after 10 s, Magaia Temple, 2,220 AP'

const meta = preview.meta({
  component: GeneratedCombos,
  parameters: { layout: 'padded' },
  args: { items: ITEMS, line: LINE, onDetails: fn(), onUse: fn() },
})

/** Mock 147. */
export const BeforeASearch = meta.story({ args: { items: undefined, line: undefined } })

/** Mock 148: each button tells which combo it is for. */
export const Found = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Details of combo 2' }))
    await expect(args.onDetails).toHaveBeenCalledWith(1)
    await userEvent.click(canvas.getByRole('button', { name: 'Use this combo: combo 3' }))
    await expect(args.onUse).toHaveBeenCalledWith(2)
  },
})

/** Mock 151: those of the search before, while a new one runs. */
export const Stale = meta.story({ args: { stale: true } })

/** Mock 151: one of 66 skills, whose others are counted, is in the builder; there is no other. */
export const OneLongCombo = meta.story({
  args: {
    items: [
      item('87,332', `${SKILLS} ${SKILLS} ${SKILLS}`, {
        used: true,
        about:
          "6 Flow skills. Gives up about 2% of the DPS of Most damage. 66 skills. Learn Sage's Rage, Lightning Spear, Meteor Shower: Focus, Earthquake: Destruction, Equilibrium Break, Voltaic Pulse, Fireball Explosion: Areal, Voltaic Discharge: Focus, Frigid Fog: Control, Residual Lightning: High Voltage.",
      }),
    ],
  },
})

/** Mock 153. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { items: [...ITEMS.slice(0, 1), ...OneLongCombo.input.args!.items!] },
})

/** Mock 169: a loop of 86 skills, one of 90 and one of 68. */
const loop = (dps: string, first: string, takes: string, pass: string, about: string) =>
  item(dps, `${SKILLS} ${SKILLS} ${SKILLS}`, {
    loop: true,
    figures: [
      { label: 'DPS (%/s), repeating', value: dps },
      { label: 'DPS (%/s), first pass', value: first },
      { label: 'Duration, repeating', value: takes },
      { label: 'Damage of one pass', value: pass },
      { label: 'Skills a second', value: '2.2' },
      { label: 'Attack speed needed', value: '49% to 50%' },
    ],
    about,
  })
const LEARN = 'Learn Moon Dive, Decapitation, Ghost Claw.'

export const Loops = meta.story({
  args: {
    loop: true,
    line: 'Most damage, loop of at most 40 s, Magaia Temple, 2,220 AP',
    items: [
      loop('104,821', '102,681', '38.93 s', '14,675,880', `86 skills. Starts again without a wait. ${LEARN}`),
      loop('104,224', '102,420', '39.11 s', '14,659,518', `90 skills. Starts again without a wait. ${LEARN}`),
      loop('104,120', '104,661', '31.59 s', '11,831,738', `68 skills. Waits 0.48 s before it starts again. ${LEARN}`),
    ],
  },
})

/** Between a phone and a wide page the labels take two lines, so all six figures fit. */
export const LoopsOnATablet = meta.story({
  args: Loops.input.args,
  decorators: [
    (Story) => (
      <div style={{ width: 970 }}>
        <Story />
      </div>
    ),
  ],
})

/** Mock 171. */
export const BeforeASearchForLoops = meta.story({
  args: { loop: true, items: undefined, line: undefined },
})

/** Mock 173. */
export const LoopsOnAPhone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: Loops.input.args,
})
