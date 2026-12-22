import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { changeItems } from '../../data/changeLists.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import { assign, saveCombo, saveLayout, type Making } from '../../data/savedRecords.ts'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { ChangeDialog } from './ChangeDialog.tsx'

// A saved copy of C1 with two layouts: its own, saved too, and the ready-made
// freestyle one. Worked out by the app from the real data.
let ids = 0
const make: Making = { now: new Date('2026-12-19T10:00:00.000Z'), newId: () => `id-${++ids}` }
const none = { characters: [] }
const c1Layout = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const entry = COMBO_SOURCES[0].file.combos.find((one) => one.id === 'C1')!
const map = saveLayout([], c1Layout, { ...none, name: 'My map' }, make)
const combo = saveCombo(
  map,
  { from: 'ninja-succession/C1', class: 'Ninja', spec: 'Succession', entry },
  LAYOUTS.links,
  { ...none, name: 'My combo' },
  make,
)
const before = [...map, ...combo]
const freestyle = { shipped: 'ninja-succession:freestyle' }
const links = assign(before, { saved: combo[0].id }, freestyle, make)
const changed = new Set(links.map(({ id }) => id))
const records = [...before.filter(({ id }) => !changed.has(id)), ...links]
const mine = { combo: `saved/${combo[0].id}`, layout: `saved:${map[0].id}` }

const saves = () => fn((): NotSavedReason | undefined => undefined)

const meta = preview.meta({
  component: ChangeDialog,
  parameters: { layout: 'fullscreen' },
  args: { class: 'Ninja', onClose: fn() },
})

/** Mock 17: the layouts of a saved combo. */
export const LayoutsOfASavedCombo = meta.story({
  name: 'Layouts of a saved combo',
  args: {
    kind: 'layout',
    of: 'My combo',
    items: changeItems(records, 'layout', mine),
    onUse: saves(),
    onUnassign: saves(),
    onShowOnCard: saves(),
    onNewLayout: fn(),
  },
})

/** Mock 9: the combos of a saved layout. */
export const CombosOfASavedLayout = meta.story({
  name: 'Combos of a saved layout',
  args: {
    kind: 'combo',
    of: 'My map',
    items: changeItems(records, 'combo', mine),
    onUse: saves(),
    onUnassign: saves(),
  },
})

const readyMade = { combo: 'ninja-succession/C1', layout: 'ninja-succession:c1' }

/** A ready-made combo never changes: its layouts can only be used. */
export const LayoutsOfAReadyMadeCombo = meta.story({
  name: 'Layouts of a ready-made combo',
  args: {
    kind: 'layout',
    of: 'C1',
    items: changeItems([], 'layout', readyMade),
    onUse: saves(),
    onNewLayout: fn(),
  },
})

/** Choose a combo, for a layout with none: it opens on every one. */
export const NothingAssigned = meta.story({
  name: 'Nothing assigned',
  args: {
    kind: 'combo',
    of: 'Freestyle',
    items: changeItems([], 'combo', { layout: freestyle.shipped }),
    onUse: saves(),
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'All Ninja combos' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Assigned to this layout (0)' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('No combos assigned to this layout.')
  },
})

/** A class with no data in the app. */
export const NoneForTheClass = meta.story({
  name: 'None for the class',
  args: { kind: 'combo', of: 'New layout', class: 'Warrior', items: [], onUse: saves() },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: LayoutsOfASavedCombo.input.args,
})

/** Uses, unassigns, and changes the layout on the card; a refusal is said in the dialog. */
export const UseAndAssign = meta.story({
  name: 'Use, show on card and unassign',
  args: {
    ...LayoutsOfASavedCombo.input.args,
    onUnassign: fn((): NotSavedReason | undefined => 'full'),
  },
  play: async ({ args, canvas, userEvent }) => {
    const other = expect.objectContaining({ id: freestyle.shipped })
    await expect(canvas.getByRole('button', { name: 'On screen now' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: /^Show on card: Freestyle/ }))
    await expect(args.onShowOnCard).toHaveBeenCalledWith(other)
    await userEvent.click(canvas.getByRole('button', { name: /^Use this layout: Freestyle/ }))
    await expect(args.onUse).toHaveBeenCalledWith(other)
    await userEvent.click(canvas.getByRole('button', { name: 'Unassign My map' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Not saved')
    // Every layout of the class: the ready-made one of C1 is not assigned.
    await userEvent.click(canvas.getByRole('button', { name: 'All Ninja layouts' }))
    await expect(canvas.getAllByRole('button', { name: /^Unassign/ })).toHaveLength(2)
    await expect(canvas.getAllByRole('article')).toHaveLength(3)
  },
})

/** Loops only leaves the loops. */
export const LoopsOnly = meta.story({
  name: 'Loops only',
  args: CombosOfASavedLayout.input.args,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'All Ninja combos' }))
    await userEvent.click(canvas.getByRole('switch', { name: 'Loops only' }))
    for (const card of canvas.getAllByRole('article')) await expect(card).toHaveTextContent('. Loop')
  },
})
