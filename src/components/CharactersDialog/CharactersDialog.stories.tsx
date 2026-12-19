import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASSES } from '../../data/classes.ts'
import { Button } from '../Button/Button.tsx'
import { sampleFace } from '../CharacterCard/sampleFace.ts'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { CharactersDialog, type NamedCharacter } from './CharactersDialog.tsx'

// Made-up characters, as in mock 43.
const listed = Array.from({ length: 30 }, (_, i) => ({ account: '1', number: String(i + 1) }))
const name = (number: number, text: string, className: string, items = 0): NamedCharacter => ({
  id: `character-${number}`,
  account: '1',
  number: String(number),
  name: text,
  class: className,
  items,
})
const named = [
  name(1, 'Sample Ninja A', 'Ninja', 2),
  name(2, 'Sample Musa', 'Musa'),
  name(3, 'Sample Kunoichi', 'Kunoichi'),
  name(5, 'Sample name far too long for its box', 'Dark Knight'),
]
const gone = name(99, 'Sample Ninja B', 'Ninja', 2)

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

/** Mock 43. Only the one no longer in the game can be removed. */
export const ThirtyCharacters = meta.story({
  name: '30 characters',
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText(/^4 of 30 can be picked/)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^Remove/ }))
    await expect(args.onRemove).toHaveBeenCalledWith(gone)
  },
})

/** Leaving the name by closing the dialog saves it. */
export const CloseWhileTyping = meta.story({
  name: 'Close while typing',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getAllByRole('textbox', { name: 'Name' })[0], ' 2')
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(args.onSave).toHaveBeenCalledWith(listed[0], {
      name: 'Sample Ninja A 2',
      class: 'Ninja',
    })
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
  args: { listed: 'no folder', named },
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

/** Mock 52. */
export const Phone = meta.story({
  args: { listed: 'no folder', named: named.slice(0, 3) },
  globals: { viewport: { value: 'phone' } },
})
