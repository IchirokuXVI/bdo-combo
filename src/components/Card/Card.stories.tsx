import preview from '../../../.storybook/preview'
import { browseItems } from '../../data/browse.ts'
import { Button } from '../Button/Button.tsx'
import { LayoutMiniature } from '../LayoutMiniature/LayoutMiniature.tsx'
import { Card } from './Card.tsx'

// The real items Browse lists (combos.json and layouts.json).
const items = browseItems()
const item = (key: string) => items.find((one) => one.key === key)!
const c1 = item('combo:ninja-succession/C1')
const b3 = item('combo:ninja-succession/B3')
const b1 = item('combo:ninja-succession/B1')
const c1Layout = item('layout:ninja-succession:c1')
const freestyle = item('layout:ninja-succession:freestyle')

const save = (name: string) => (
  <Button kind="unavailable" aria-label={`Save ${name}`}>
    Save
  </Button>
)

const meta = preview.meta({
  component: Card,
  // The width of a card on the desktop.
  decorators: [(Story) => <div style={{ width: 'var(--width-card-min)' }}><Story /></div>],
})

export const ComboWithLayout = meta.story({
  name: 'Combo with layout',
  args: {
    name: c1.name,
    details: 'Ninja, Succession. Combo with 1 layout',
    picture: <LayoutMiniature layout={c1.miniature} label={c1.layoutName ?? ''} />,
    numbers: c1.numbers,
    actions: save(c1.name),
  },
})

export const ComboWithNoLayout = meta.story({
  name: 'Combo with no layout',
  args: {
    name: b1.name,
    details: 'Ninja, Succession. Combo',
    picture: <LayoutMiniature layout={null} label="" />,
    numbers: b1.numbers,
    actions: save(b1.name),
  },
})

export const Loop = meta.story({
  args: {
    name: b3.name,
    details: 'Ninja, Succession. Loop',
    picture: <LayoutMiniature layout={null} label="" />,
    numbers: b3.numbers,
    actions: save(b3.name),
  },
})

export const Layout = meta.story({
  args: {
    name: c1Layout.name,
    details: 'Ninja, Succession. Layout for 1 combo',
    picture: <LayoutMiniature layout={c1Layout.miniature} label={c1Layout.name} />,
    numbers: c1Layout.numbers,
    actions: save(c1Layout.name),
  },
})

/**
 * Made-up story data: the app works out no DPS or duration yet. The numbers
 * are mock 1's for C1, to show the card the DPS plan will fill.
 */
export const ComboWithDpsAndDuration = meta.story({
  name: 'Combo with DPS and duration',
  args: {
    ...ComboWithLayout.input.args,
    numbers: [
      { value: '104,670', label: 'DPS (%/s)' },
      { value: '9.62 s', label: 'Duration' },
    ],
  },
})

/** No DPS and no timings (decision 0027): the number of skills instead. */
export const ComboWithNeither = meta.story({
  name: 'Combo with neither',
  args: { ...ComboWithLayout.input.args },
})

/** The longest name in the data. */
export const LongestName = meta.story({
  name: 'Longest name',
  args: {
    name: freestyle.name,
    details: 'Ninja, Succession. Layout',
    picture: <LayoutMiniature layout={freestyle.miniature} label={freestyle.name} />,
    numbers: freestyle.numbers,
    actions: save(freestyle.name),
  },
})
