import { expect, fn } from 'storybook/test'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { browseItems, comboNumbers } from '../../data/browse.ts'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { FIRST_CLASS } from '../../data/classes.ts'
import { layoutPageData } from '../../data/comboPage.ts'
import { RAGE_TICK } from '../../data/parameterTicks.ts'
import { defaultParameters, type Parameters } from '../../data/parameters.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import {
  BrowsePage,
  type BrowseFilters,
  type BrowseItem,
  type BrowsePageProps,
} from './BrowsePage.tsx'

const start: BrowseFilters = {
  ...FIRST_CLASS,
  show: 'combos',
  loopsOnly: false,
  order: 'dps',
  direction: 'down',
}

// The parameters of a first visit, given from outside: a story never reads the browser's storage.
const parameters = defaultParameters()
// Black Spirit's Rage ticked: attack speed 75%, too fast for C1, which works up to 46%.
const withRage: Parameters = { ...parameters, ticks: [...parameters.ticks, RAGE_TICK] }

// The real combos and layouts (combos.json and layouts.json), with their figures for the parameters.
const itemsWith = (of: Parameters) => browseItems(COMBO_SOURCES, LAYOUTS, of)

/**
 * Story data: the real items, with made-up DPS and durations for B1 to B3.
 * The real data has figures for C1 only, too few to show an order. B4 keeps
 * none, so it counts as 0.
 */
const madeUp: Record<string, { dps: number; duration: number }> = {
  'combo:ninja-succession/B1': { dps: 98000, duration: 8.4 },
  'combo:ninja-succession/B2': { dps: 112000, duration: 11.2 },
  'combo:ninja-succession/B3': { dps: 87000, duration: 10.1 },
}
const withFigures: BrowseItem[] = itemsWith(parameters).map((item) => {
  const figures = madeUp[item.key]
  return figures
    ? { ...item, ...figures, numbers: comboNumbers({ ...figures, skills: 0 }) }
    : item
})

// Keeps the filters and what is saved, as the app's wrapper does, so a story
// shows the result.
function Controlled(props: BrowsePageProps) {
  const [filters, setFilters] = useState(props.filters)
  const [saved, setSaved] = useState(props.saved)
  return (
    <BrowsePage
      {...props}
      filters={filters}
      onFiltersChange={(next) => {
        setFilters(next)
        props.onFiltersChange(next)
      }}
      saved={saved}
      onSave={(item, values) => {
        const refused = props.onSave(item, values)
        if (!refused) setSaved(new Set([...saved, item.key]))
        return refused
      }}
    />
  )
}

const meta = preview.meta({
  component: BrowsePage,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Controlled {...args} />,
  args: {
    items: itemsWith(parameters),
    layoutOf: ({ id }) =>
      layoutPageData(id, COMBO_SOURCES, LAYOUTS, undefined, parameters)?.layout ?? undefined,
    filters: start,
    onFiltersChange: fn(),
    saved: new Set<string>(),
    characters: [],
    onSave: fn((): NotSavedReason | undefined => undefined),
    onOpenSaved: fn(),
  },
})

/**
 * C1 has its DPS, its duration and the attack speed it needs (93,855 %/s,
 * 10.95 s, up to 46%), and comes first; the community combos show their skills.
 */
export const Combos = meta.story()

/**
 * With Black Spirit's Rage ticked the user has 75% attack speed. C1's card
 * has the warning icon and the size of every other card (mock 137).
 */
export const TooFastForACombo = meta.story({
  name: 'Too fast for a combo',
  args: { items: itemsWith(withRage) },
})

export const TooFastForAComboPhone = meta.story({
  name: 'Too fast for a combo, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { items: itemsWith(withRage) },
})

export const Layouts = meta.story({
  args: { filters: { ...start, show: 'layouts' } },
})

/** Mock 12: a class with nothing yet says which classes have something. */
export const Empty = meta.story({
  args: { filters: { ...start, class: 'Warrior', spec: 'Succession' } },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})

/** One class at a time: another one takes the place of the cards, and the list keeps its filters. */
export const ChangeTheClass = meta.story({
  name: 'Change the class',
  play: async ({ canvas, userEvent }) => {
    const choose = async (name: string) => {
      await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
      await userEvent.click(canvas.getByRole('option', { name }))
    }
    await userEvent.click(canvas.getByRole('switch', { name: 'Loops only' }))
    await choose('Drakania, Awakening')
    await expect(
      canvas.getByRole('heading', { name: 'No loops for Drakania, Awakening yet' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Clear filters' }))
    await expect(
      canvas.getByText(
        'So far there are only combos for Succession Ninja, Succession Guardian, Succession Drakania and Awakening Agent.',
      ),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Layouts' }))
    await expect(canvas.getAllByRole('article')).toHaveLength(1)
    await choose('Ninja, Succession')
    await expect(canvas.getAllByRole('article')).toHaveLength(2)
  },
})

/** Story data with made-up figures for B1 to B3 (see `withFigures`). */
export const OrderByDurationTurnedRound = meta.story({
  name: 'Order by duration, turned round',
  args: { items: withFigures },
  play: async ({ canvas, userEvent }) => {
    const first = () => canvas.getAllByRole('heading', { level: 2 })[0]
    const order = canvas.getByRole('combobox', { name: 'Order by' })
    // DPS, highest first: B2 (112,000) before C1 (93,855).
    await expect(first()).toHaveTextContent('Leistar main damage combo')
    await userEvent.click(order)
    await userEvent.click(canvas.getByRole('option', { name: 'Duration, longest first' }))
    // Choosing Duration again turns the order round: shortest first. B4
    // has no duration, so it counts as 0 and comes first.
    await userEvent.click(order)
    await userEvent.click(canvas.getByRole('option', { name: 'Duration, longest first' }))
    await expect(first()).toHaveTextContent('Recknin low-APM loop')
    await userEvent.click(order)
    await expect(
      canvas.getByRole('option', { name: 'Duration, shortest first' }),
    ).toHaveAttribute('aria-selected', 'true')
  },
})

/** Once saved, the button says so, stays where it is and opens the saved one. */
export const SaveACombo = meta.story({
  name: 'Save a combo',
  play: async ({ args, canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Save Community combo' })
    const { width } = save.getBoundingClientRect()
    await userEvent.click(save)
    await userEvent.click(canvas.getByRole('button', { name: 'Save to Library' }))
    const saved = canvas.getByRole('button', {
      name: 'Saved: open Community combo in the Library',
    })
    await expect(saved).toHaveFocus()
    await expect(saved.getBoundingClientRect().width).toBe(width)
    await userEvent.click(saved)
    await expect(args.onOpenSaved).toHaveBeenCalledOnce()
  },
})

/** Mock 85: a layout's card opens the layout over the whole window. */
export const FullScreenFromACard = meta.story({
  name: 'Full screen from a card',
  args: { filters: { ...start, show: 'layouts' } },
  play: async ({ canvas, userEvent }) => {
    const [button] = canvas.getAllByRole('button', { name: /^Full screen, / })
    const name = button.getAttribute('aria-label')!.replace('Full screen, ', '')
    await userEvent.click(button)
    await expect(canvas.getByRole('dialog', { name: `${name}, full screen` })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('dialog')).toBeNull()
  },
})
