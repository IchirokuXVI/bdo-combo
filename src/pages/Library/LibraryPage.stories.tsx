import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { CLASS_SPECS, CLASSES } from '../../data/classes.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import { libraryItems, savedCharacters } from '../../data/savedItems.ts'
import {
  newLayout,
  saveCombo,
  saveLayout,
  type Making,
  type SavedRecord,
} from '../../data/savedRecords.ts'
import { LibraryPage, type LibraryPageProps } from './LibraryPage.tsx'

// The real C1, B3 and freestyle layout, saved one minute apart, and an empty
// new layout, for made-up characters.
let count = 0
const next = (): Making => {
  count++
  return { now: new Date(Date.UTC(2026, 11, 19, 10, count)), newId: () => `story-${count}` }
}
const character = (number: string, name: string): SavedRecord => ({
  format: 'bdo-combo-item',
  version: 1,
  id: `character-${number}`,
  kind: 'character',
  updatedAt: '2026-12-19T09:00:00.000Z',
  data: { account: '1', number, name, class: 'Ninja' },
})
const people = ['A', 'B', 'C', 'D', 'E'].map((letter, i) =>
  character(String(i + 1), `Sample Ninja ${letter}`),
)
const combo = (id: string, characters: string[]) => {
  const [source] = COMBO_SOURCES
  const entry = source.file.combos.find((one) => one.id === id)!
  const make = next()
  let part = 0
  return saveCombo(
    [],
    { from: `${source.folder}/${id}`, class: source.class, spec: source.spec, entry },
    LAYOUTS.links,
    { name: entry.name, characters },
    { ...make, newId: () => `${make.newId()}-${part++}` },
  )
}
const freestyle = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:freestyle')!
const all = people.map(({ id }) => id)
const records: SavedRecord[] = [
  ...people,
  newLayout({ name: 'New layout', class: 'Warrior', spec: 'Awakening', characters: [] }, next()),
  ...combo('B3', []),
  ...saveLayout([], freestyle, { name: freestyle.name, characters: all }, next()),
  ...combo('C1', all.slice(0, 2)),
]

// Keeps the filters, as the app's wrapper does, so a story shows the result.
function Controlled(props: LibraryPageProps) {
  const [filters, setFilters] = useState(props.filters)
  const [items, setItems] = useState(props.items)
  return (
    <LibraryPage
      {...props}
      items={items}
      filters={filters}
      onFiltersChange={(changed) => {
        setFilters(changed)
        props.onFiltersChange(changed)
      }}
      onRemove={(item) => {
        const refused = props.onRemove(item)
        if (!refused) setItems(items.filter((one) => one !== item))
        return refused
      }}
    />
  )
}

const saves = () => fn((): NotSavedReason | undefined => undefined)

const meta = preview.meta({
  component: LibraryPage,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Controlled {...args} />,
  args: {
    items: libraryItems(records),
    unreadable: 0,
    characters: savedCharacters(records),
    classes: CLASSES,
    classSpecs: CLASS_SPECS,
    filters: { show: 'all', class: '', character: '' },
    onFiltersChange: fn(),
    onGoToBrowse: fn(),
    onEdit: saves(),
    onRemove: saves(),
    onCreateLayout: saves(),
  },
})

/** Mock 4: the item changed last first. */
export const SavedItems = meta.story({ name: 'Saved items' })

/** Mock 14. */
export const NothingSaved = meta.story({
  name: 'Nothing saved',
  args: { items: [], characters: [] },
})

export const FiltersMatchNothing = meta.story({
  name: 'Filters match nothing',
  args: { filters: { show: 'combos', class: 'Warrior', character: '' } },
})

export const OneItemNotRead = meta.story({ name: 'One item not read', args: { unreadable: 1 } })

/** No mock: the arrangement of Browse at 390 px (mock 15). */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})

/** A character shows every item that has it; Clear filters brings the rest back. */
export const FilterByCharacter = meta.story({
  name: 'Filter by character',
  play: async ({ canvas, userEvent }) => {
    const names = () => canvas.queryAllByRole('article').length
    await userEvent.click(canvas.getByRole('combobox', { name: 'Character' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Sample Ninja B' }))
    await expect(names()).toBe(2)
    await userEvent.click(canvas.getByRole('button', { name: 'Combos' }))
    await expect(names()).toBe(1)
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Warrior' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Clear filters' }))
    await expect(names()).toBe(4)
  },
})

/** Remove asks first; then the card goes and the focus stays on the list. */
export const RemoveAnItem = meta.story({
  name: 'Remove an item',
  play: async ({ canvas, userEvent }) => {
    const open = { name: 'Open Community combo' }
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Community combo' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(canvas.getByRole('link', open)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Community combo' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.queryByRole('link', open)).toBeNull()
    await expect(canvas.getByRole('main')).toHaveFocus()
  },
})
