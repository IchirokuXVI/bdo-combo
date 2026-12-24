import preview from '../../../.storybook/preview'
import { ChangeBox } from './ChangeBox.tsx'

const meta = preview.meta({ component: ChangeBox })

/** Mock 91. The value is the mock's example: the app has no changed value yet. */
export const ChangedValue = meta.story({
  name: 'Changed value',
  args: {
    title: 'Changed by us: damage',
    children: 'The skill hits one enemy 5 times. The automatic reading found only 3.',
    facts: [
      { label: 'In the app', value: '2360% x2, 2360% x3', strong: true },
      { label: 'Read automatically', value: '2360% x2, 2360% x1' },
      { label: 'Source', value: 'Our test in the game, 2026-12-24' },
    ],
  },
})

/** Mock 94: the files give no value. No such value exists yet: this one is an example. */
export const AddedValue = meta.story({
  name: 'Added value',
  args: {
    title: 'Added by us: cooldown',
    children: 'The automatic reading found no cooldown for this skill.',
    facts: [
      { label: 'In the app', value: '12 s', strong: true },
      { label: 'Read automatically', value: 'no value' },
      { label: 'Source', value: 'Our test in the game, 2026-12-24' },
    ],
  },
})

/** Mock 92. */
export const LeftOut = meta.story({
  name: 'Left out',
  args: {
    title: 'Left out by us',
    children:
      'This skill is still present in the game files but it cannot be used anymore. The game uses the Absolute. No combo or layout offers it.',
    facts: [{ label: 'Source', value: 'Our test in the game, 2026-12-24' }],
  },
})

export const Phone = ChangedValue.extend({ globals: { viewport: { value: 'phone' } } })
