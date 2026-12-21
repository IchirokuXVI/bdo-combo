import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASSES } from '../../data/classes.ts'
import { Button } from '../Button/Button.tsx'
import { sampleFace } from '../CharacterCard/sampleFace.ts'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { CharactersDialog, type NamedCharacter } from './CharactersDialog.tsx'

// Made-up characters. The first eight are those of mock 58, one per state of
// what the app finds; the rest have no skill placed.
const foundOf: Record<number, { classes: string[]; spec?: string }> = {
  1: { classes: ['Ninja'], spec: 'Succession' },
  2: { classes: ['Kunoichi'], spec: 'Awakening' },
  3: { classes: ['Tamer'] },
  4: { classes: ['Archer'], spec: 'Ascension' },
  5: { classes: ['Kunoichi', 'Ninja'] },
  6: { classes: ['Ranger'], spec: 'Succession' },
  8: { classes: ['Dark Knight'], spec: 'Succession' },
}
const listed = Array.from({ length: 30 }, (_, i) => ({
  account: '1',
  number: String(i + 1),
  ...(foundOf[i + 1] ?? { classes: [] }),
}))
const set = (
  number: number,
  values: { name?: string; class?: string; spec?: string },
  items = 0,
): NamedCharacter => ({
  id: `character-${number}`,
  account: '1',
  number: String(number),
  ...values,
  items,
})
const named = [
  set(1, { name: 'Sample Ninja A' }, 2),
  set(3, { name: 'Sample Tamer' }),
  set(6, { name: 'Sample Ranger', spec: 'Awakening' }),
  set(8, { name: 'Sample Dark Knight with a very long name here' }),
]
const gone = set(99, { name: 'Sample Ninja B', class: 'Ninja', spec: 'Succession' }, 2)
// With no folder nothing is found: these have what the user set (mock 59).
const imported = [
  set(1, { name: 'Sample Ninja A', class: 'Ninja', spec: 'Succession' }, 2),
  set(2, { class: 'Kunoichi', spec: 'Awakening' }, 1),
  set(3, { name: 'Sample Tamer', class: 'Tamer' }),
]

const meta = preview.meta({
  component: CharactersDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    listed,
    named: [...named, gone],
    classes: CLASSES,
    connect: <Button kind="other">Connect folder</Button>,
    readFace: sampleFace,
    onSave: fn((): NotSavedReason | undefined => undefined),
    onRemove: fn(),
    onClose: fn(),
  },
})

/**
 * Mock 58. Six have one class, found or not named; the fifth fits two and
 * the rest have none. Only the one no longer in the game can be removed.
 */
export const ThirtyCharacters = meta.story({
  name: '30 characters',
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText(/^6 of 30 can be picked/)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^Remove/ }))
    await expect(args.onRemove).toHaveBeenCalledWith(gone)
  },
})

/** Leaving the name by closing the dialog saves it. */
export const CloseWhileTyping = meta.story({
  name: 'Close while typing',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getAllByRole('textbox', { name: 'Name (optional)' })[0], ' 2')
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    // The class and spec are the ones found, so they are not saved.
    await expect(args.onSave).toHaveBeenCalledWith(listed[0], { name: 'Sample Ninja A 2' })
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

/** Mock 44. */
export const NoFolder = meta.story({
  name: 'No folder',
  args: { listed: 'no folder', named: [] },
})

export const NoFolderSomeNamed = meta.story({
  name: 'No folder, some named',
  args: { listed: 'no folder', named: imported },
})

export const BrowserCannotDoIt = meta.story({
  name: 'Browser cannot do it',
  args: { listed: 'no folder', named: [], connect: undefined },
})

export const Reading = meta.story({ args: { listed: 'reading' } })

export const CouldNotBeRead = meta.story({
  name: 'Could not be read',
  args: { listed: 'failed' },
})

/** Mock 59. */
export const Phone = meta.story({
  args: { listed: 'no folder', named: imported },
  globals: { viewport: { value: 'phone' } },
})
