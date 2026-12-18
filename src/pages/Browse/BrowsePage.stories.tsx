import { expect, fn } from 'storybook/test'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { browseItems } from '../../data/browse.ts'
import { CLASSES } from '../../data/classes.ts'
import { BrowsePage, type BrowsePageProps } from './BrowsePage.tsx'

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
    filters: { show: 'combos', class: '', loopsOnly: false },
    onFiltersChange: fn(),
  },
})

export const Combos = meta.story()

export const Layouts = meta.story({
  args: { filters: { show: 'layouts', class: '', loopsOnly: false } },
})

/** Choosing a class with no content shows the empty state; Clear filters brings the cards back. */
export const Empty = meta.story({
  args: { filters: { show: 'combos', class: 'Warrior', loopsOnly: false } },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})

export const FilterToAnEmptyClassAndBack = meta.story({
  name: 'Filter to an empty class and back',
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(
      canvas.getByRole('combobox', { name: 'Class' }),
      'Warrior',
    )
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
    await expect(canvas.getByRole('combobox', { name: 'Class' })).toHaveValue('')
  },
})
