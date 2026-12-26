import type { ReactNode } from 'react'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { characterLine } from '../../data/classLine.ts'
import { browseItems, comboNumbers } from '../../data/browse.ts'
import { Button } from '../Button/Button.tsx'
import { LayoutMiniature } from '../LayoutMiniature/LayoutMiniature.tsx'
import { Card, type CardNumber } from './Card.tsx'

// The real items Browse lists (combos.json and layouts.json).
const items = browseItems()
const item = (key: string) => items.find((one) => one.key === key)!
const c1 = item('combo:ninja-succession/C1')
const b3 = item('combo:ninja-succession/B3')
const b1 = item('combo:ninja-succession/B1')
const c1Layout = item('layout:ninja-succession:c1')
const freestyle = item('layout:ninja-succession:freestyle')

const save = (name: string) => (
  <Button kind="other" aria-label={`Save ${name}`}>
    Save
  </Button>
)

const meta = preview.meta({
  component: Card,
  args: { buttons: 'beside' },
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

/** Mocks 9 and 138: the combo on the page now, in Change combo, its button under the numbers. */
export const OnScreenNow = meta.story({
  name: 'On screen now',
  args: {
    ...ComboWithLayout.input.args,
    href: undefined,
    current: true,
    buttons: 'under',
    actions: <Button kind="unavailable">On screen now</Button>,
  },
})

/** C1's real figures, worked out by the app with the default parameters: 95,917 `%/s` over 10.95 s. */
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

/** The picture and the name open the combo's page; they are links, so the keys reach them. */
export const OpensItsPage = meta.story({
  name: 'Opens its page',
  args: ComboWithLayout.input.args,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: `Open ${c1.name}` })).toHaveAttribute(
      'href',
      c1.href,
    )
    await expect(canvas.getByRole('link', { name: c1.name })).toHaveAttribute('href', c1.href)
  },
})

const ninjas = ['A', 'B', 'C', 'D', 'E'].map((letter) => `Sample Ninja ${letter}`)

const inLibrary = (apply: string) => (
  <>
    <Button kind="minor">Edit</Button>
    <Button kind="minor">Remove</Button>
    <Button kind="unavailable">{apply}</Button>
  </>
)

// The width of the page's list, in place of one card's.
const wide = { decorators: [(Story: () => ReactNode) => <div style={{ width: '90vw' }}><Story /></div>] }

/** Mock 4: a saved combo in the Library, for two characters. */
export const SavedForTwoCharacters = meta.story({
  name: 'Saved, for two characters',
  ...wide,
  args: {
    name: c1.name,
    buttons: 'under',
    details: 'Ninja, Succession. Combo with 1 layout',
    characters: characterLine(ninjas.slice(0, 2)),
    picture: <LayoutMiniature layout={c1.miniature} label={c1.layoutName ?? ''} />,
    actions: inLibrary('Apply layout'),
    href: c1.href,
    arrangement: 'row',
  },
})

/** More than two characters: the first two and how many more. */
export const SavedForFiveCharacters = meta.story({
  name: 'Saved, for five characters',
  ...wide,
  args: { ...SavedForTwoCharacters.input.args, characters: characterLine(ninjas) },
})

export const SavedWithNoLayout = meta.story({
  name: 'Saved, with no layout',
  ...wide,
  args: {
    ...SavedForTwoCharacters.input.args,
    name: b1.name,
    details: 'Ninja, Succession. Combo',
    characters: characterLine([]),
    picture: <LayoutMiniature layout={null} label="" />,
    actions: inLibrary('No layout to apply'),
  },
})

/** Mock 32: a layout with a skill in two cooldown slots says why it cannot be applied. */
export const SavedCannotBeApplied = meta.story({
  name: 'Saved, cannot be applied',
  ...wide,
  args: {
    ...SavedForTwoCharacters.input.args,
    problem: {
      what: 'Red Rain is in two cooldown slots.',
      fix: 'Open it to fix this, then you can apply it.',
    },
    actions: inLibrary('Apply layout'),
  },
})

const speedNeeded = (value: string, warning?: CardNumber['warning']): CardNumber[] => [
  { value: '110,404', label: 'DPS (%/s)' },
  { value: '9.16 s', label: 'Duration' },
  { value, label: 'Atk speed', fullLabel: 'Attack speed needed', warning },
]

/** The combo works at every attack speed: no icon (mock 138). */
export const AnyAttackSpeed = meta.story({
  name: 'Any attack speed',
  args: { ...ComboWithLayout.input.args, numbers: speedNeeded('Any') },
})

/** Mock 138: the user's attack speed is too high. The icon opens why; Escape closes it. */
export const TooFast = meta.story({
  name: 'Attack speed too fast',
  args: {
    ...ComboWithLayout.input.args,
    numbers: speedNeeded('≤43%', {
      label: 'Attack speed does not fit',
      title: 'Too fast for this combo.',
      lines: ['You have 50%. It works up to 43%.', 'The figures are for 43%.'],
    }),
  },
  play: async ({ canvas, userEvent }) => {
    // The picture, the name, then the icon.
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Attack speed does not fit' })).toHaveFocus()
    await expect(canvas.getByRole('tooltip')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('tooltip')).toBeNull()
  },
})

/** Mock 138: too low, with the widest text. */
export const TooSlow = meta.story({
  name: 'Attack speed too slow',
  args: {
    ...ComboWithLayout.input.args,
    numbers: speedNeeded('42–100%', {
      label: 'Attack speed does not fit',
      title: 'Too slow for this combo.',
      lines: ['You have 35%. It needs 42%.', 'A buff runs out, so it does less damage.'],
    }),
  },
})

/** A card of a phone of 360 px, the narrowest. */
export const TooSlowOnTheNarrowestCard = meta.story({
  name: 'Attack speed too slow, on the narrowest card',
  decorators: [(Story) => <div style={{ width: '312px' }}><Story /></div>],
  args: TooSlow.input.args,
})
