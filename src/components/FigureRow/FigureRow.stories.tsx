import preview from '../../../.storybook/preview'
import { FigureRow } from './FigureRow.tsx'

const meta = preview.meta({ component: FigureRow })

/** Absolute: Hourglass of Death (mock 88). */
export const Read = meta.story({
  name: 'As read',
  args: {
    figures: [
      { label: 'Damage, both hits', value: '13,910%', main: true },
      { label: 'Hits', value: '2' },
      { label: 'Cooldown', value: '10 s' },
      { label: 'Critical hit rate', value: '+100%' },
      { label: 'MP', value: '80' },
      { label: 'Of the damage in PvP', value: '42.77%' },
    ],
  },
})

/** Mock 91: the numbers of the mock, an example. */
export const Changed = meta.story({
  args: {
    figures: [
      { label: 'Damage, all hits', value: '11,800%', main: true, read: '7,080%' },
      { label: 'Hits', value: '5', read: '3' },
      { label: 'Cooldown', value: '7 s' },
      { label: 'MP', value: '60' },
      { label: 'Of the damage in PvP', value: '48.67%' },
    ],
  },
})

/** Mock 94: the files give no cooldown, we added one. An example value. */
export const Added = meta.story({
  args: { figures: [{ label: 'Cooldown', value: '12 s', read: 'no value' }] },
})

export const Phone = Read.extend({ globals: { viewport: { value: 'phone' } } })
