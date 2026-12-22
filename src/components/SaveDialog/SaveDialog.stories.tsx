import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASS_SPECS } from '../../data/classes.ts'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { SaveDialog, type SaveTask } from './SaveDialog.tsx'

// Made-up characters, as in the mocks: the app has none until the game's
// folder can be read (decision 0033).
const ninja = (letter: string) => ({ id: letter, name: `Sample Ninja ${letter}`, class: 'Ninja' })
const witch = { id: 'W', name: 'Sample Witch', class: 'Witch' }
const four = [ninja('A'), ninja('B'), ninja('C'), witch]

const community = { item: 'combo', name: 'Community combo', class: 'Ninja' } as const
const newLayout: SaveTask = {
  kind: 'new layout',
  classes: CLASS_SPECS,
  start: { class: 'Ninja', spec: 'Succession' },
}

const meta = preview.meta({
  component: SaveDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    task: { kind: 'save', ...community },
    characters: [],
    onSave: fn((): NotSavedReason | undefined => undefined),
    onClose: fn(),
  },
})

/** Mock 6. One character of the class starts ticked. */
export const ComboOneCharacter = meta.story({
  name: 'Combo, one character',
  args: { characters: [ninja('A'), witch] },
})

/** No character of the class: the question is left out. */
export const LayoutNoCharacter = meta.story({
  name: 'Layout, no character to pick',
  args: {
    task: {
      kind: 'save',
      item: 'layout',
      name: 'Freestyle: strings in rows, grouped by role',
      class: 'Ninja',
    },
    characters: [witch],
  },
})

/** Mock 18. */
export const UnlockReadyMadeLayout = meta.story({
  name: 'Unlock a ready-made layout',
  args: {
    task: { kind: 'unlock', item: 'layout', name: 'C1: community combo', class: 'Ninja' },
    characters: [ninja('A'), witch],
  },
})

/** New layout on the page of a combo, which says the class. */
export const NewLayoutForACombo = meta.story({
  name: 'New layout for a combo',
  args: {
    task: { kind: 'new layout here', combo: 'Community combo', class: 'Ninja' },
    characters: [ninja('A'), witch],
  },
})

export const EditTwoOfThreeCharacters = meta.story({
  name: 'Edit, two of three characters',
  args: { task: { kind: 'edit', ...community, characters: ['A', 'B'] }, characters: four },
})

/** A combo built in the combo builder has no name yet. */
export const NewCombo = meta.story({
  name: 'New combo',
  args: { task: { kind: 'new combo', class: 'Ninja' }, characters: [ninja('A'), witch] },
})

/** Mock 35. */
export const NewLayout = meta.story({
  name: 'New layout',
  args: { task: newLayout, characters: four },
})

export const Phone = meta.story({
  args: { task: newLayout, characters: four },
  globals: { viewport: { value: 'phone' } },
})

/** An empty name keeps the one it had. */
export const EmptyNameKeepsTheOld = meta.story({
  name: 'Empty name keeps the old one',
  args: { task: { kind: 'edit', ...community, characters: [] } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.clear(canvas.getByRole('textbox', { name: 'Name (optional)' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(args.onSave).toHaveBeenCalledWith({ name: 'Community combo', characters: [] })
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

/** Another class lists its own characters; its only one starts ticked. */
export const ChangeTheClass = meta.story({
  name: 'Change the class',
  args: { task: newLayout, characters: four },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Sample Ninja B' }))
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Witch, Awakening' }))
    await expect(canvas.queryByRole('checkbox', { name: 'Sample Ninja B' })).toBeNull()
    await expect(canvas.getByRole('checkbox', { name: 'Sample Witch' })).toBeChecked()
    await userEvent.click(canvas.getByRole('button', { name: 'Create layout' }))
    await expect(args.onSave).toHaveBeenCalledWith({
      name: 'New layout',
      characters: ['W'],
      of: { class: 'Witch', spec: 'Awakening' },
    })
  },
})

/** The browser refused: the dialog stays open, with what was typed. */
export const NotSaved = meta.story({
  name: 'Not saved',
  args: { onSave: fn((): NotSavedReason | undefined => 'full') },
  play: async ({ args, canvas, userEvent }) => {
    const name = canvas.getByRole('textbox', { name: 'Name (optional)' })
    await userEvent.type(name, 'Grind')
    await userEvent.click(canvas.getByRole('button', { name: 'Save to Library' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Not saved')
    await expect(name).toHaveValue('Grind')
    await expect(args.onClose).not.toHaveBeenCalled()
  },
})
