import { expect, fn } from 'storybook/test'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { browseItems, comboNumbers } from '../../data/browse.ts'
import { CLASSES } from '../../data/classes.ts'
import {
  BrowsePage,
  type BrowseFilters,
  type BrowseItem,
  type BrowsePageProps,
} from './BrowsePage.tsx'

const start: BrowseFilters = {
  show: 'combos',
  class: '',
  loopsOnly: false,
  order: 'dps',
  direction: 'down',
}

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
const withFigures: BrowseItem[] = browseItems().map((item) => {
  const figures = madeUp[item.key]
  return figures
    ? { ...item, ...figures, numbers: comboNumbers({ ...figures, skills: 0 }) }
    : item
})

// Keeps the filters, as the app's wrapper does, so a story shows the result.
function Controlled(props: BrowsePageProps) {
  const [filters, setFilters] = useState(props.filters)
  return (
    <BrowsePage
      {...props}
      filters={filters}
      onFiltersChange={(next) => {
        setFilters(next)
        props.onFiltersChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: BrowsePage,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Controlled {...args} />,
  args: {
    // The real combos and layouts (combos.json and layouts.json).
    items: browseItems(),
    classes: CLASSES,
    filters: start,
    onFiltersChange: fn(),
  },
})

/** C1 has its DPS and duration and comes first; the community combos show their skills. */
export const Combos = meta.story()

export const Layouts = meta.story({
  args: { filters: { ...start, show: 'layouts' } },
})

/** Choosing a class with no content shows the empty state; Clear filters brings the cards back. */
export const Empty = meta.story({
  args: { filters: { ...start, class: 'Warrior' } },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})

export const FilterToAnEmptyClassAndBack = meta.story({
  name: 'Filter to an empty class and back',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Warrior' }))
    await expect(
      canvas.getByRole('heading', { name: 'No combos for Warrior yet' }),
    ).toBeVisible()
    await expect(
      canvas.getByText('Ninja is the only class with combos and layouts so far.'),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Clear filters' }))
    await expect(
      canvas.getByRole('heading', { name: 'Community combo' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await expect(canvas.getByRole('option', { name: 'All classes' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  },
})

/** Story data with made-up figures for B1 to B3 (see `withFigures`). */
export const OrderByDurationTurnedRound = meta.story({
  name: 'Order by duration, turned round',
  args: { items: withFigures },
  play: async ({ canvas, userEvent }) => {
    const first = () => canvas.getAllByRole('heading', { level: 2 })[0]
    const order = canvas.getByRole('combobox', { name: 'Order by' })
    // DPS, highest first: B2 (112,000) before C1 (104,670).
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
