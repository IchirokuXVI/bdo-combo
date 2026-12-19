import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { browseItems, comboNumbers } from '../../data/browse.ts'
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
    href: c1.href,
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

/** C1's real figures, worked out by the app: 104,670 `%/s` over 9.62 s. */
export const ComboWithDpsAndDuration = meta.story({
  name: 'Combo with DPS and duration',
  args: { ...ComboWithLayout.input.args, numbers: c1.numbers },
})

/**
 * Times for every step, damage missing (dps-method.md): the duration alone.
 * Story data: no combo in the data is in this state; the duration is C1's.
 */
export const ComboWithDurationOnly = meta.story({
  name: 'Combo with duration only',
  args: {
    ...ComboWithLayout.input.args,
    numbers: comboNumbers({ duration: c1.duration, skills: 21 }),
  },
})

/** No DPS and no duration (decision 0027): the number of skills instead. */
export const ComboWithNeither = meta.story({
  name: 'Combo with neither',
  args: { ...ComboWithLayout.input.args, numbers: b1.numbers },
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

/** The picture opens the combo's page; it is a link, so the keys reach it. */
export const OpensItsPage = meta.story({
  name: 'Opens its page',
  args: ComboWithLayout.input.args,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: `Open ${c1.name}` })).toHaveAttribute(
      'href',
      c1.href,
    )
  },
})
