import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASSES } from '../../data/classes.ts'
import type { ChooseResult } from '../../data/gameFolder.ts'
import { knownCharacters } from '../../data/knownCharacters.ts'
import type { SavedRecord } from '../../data/savedRecords.ts'
import { sampleFace } from '../CharacterCard/sampleFace.ts'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { ConnectedCharacters, type ConnectedCharactersProps } from './ConnectedCharacters.tsx'

// Made-up characters: five with a name. The first four are in the game; the fifth is not any more.
const records = ['A', 'B', 'C', 'D', 'E'].map(
  (letter, i): SavedRecord => ({
    format: 'bdo-combo-item',
    version: 2,
    id: `character-${i + 1}`,
    kind: 'character',
    updatedAt: '2026-12-19T09:00:00.000Z',
    data: { account: '1', number: String(i + 1), name: `Sample Ninja ${letter}`, class: 'Ninja' },
  }),
)
const found = [
  { account: '1', number: '1', classes: ['Ninja'], spec: 'Succession' },
  { account: '1', number: '2', classes: ['Ninja'] },
  { account: '1', number: '3', classes: ['Kunoichi', 'Ninja'] },
  { account: '1', number: '4', classes: [] },
]
const saves = () => fn((): NotSavedReason | undefined => undefined)

/** Connects the folder once it is chosen, as the app does. */
function Connecting(props: ConnectedCharactersProps) {
  const [folder, setFolder] = useState(props.folder)
  return (
    <ConnectedCharacters
      {...props}
      folder={folder}
      onChooseFolder={async () => {
        const result = await props.onChooseFolder()
        if (result.kind === 'connected') setFolder('connected')
        return result
      }}
    />
  )
}

const meta = preview.meta({
  component: ConnectedCharacters,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Connecting {...args} />,
  args: {
    folder: 'connected',
    onChooseFolder: fn(async (): Promise<ChooseResult> => ({ kind: 'connected' })),
    onConnectAgain: fn(),
    readCharacters: async () => found,
    readFace: sampleFace,
    characters: knownCharacters(records, found),
    itemsOf: (id) => (id === 'character-5' ? ['Freestyle: strings in rows'] : []),
    classes: CLASSES,
    onSave: saves(),
    onRemove: saves(),
    onClose: fn(),
  },
})

/** Removing a character names its items, and Cancel goes back to Characters. */
export const RemoveACharacter = meta.story({
  name: 'Remove a character',
  play: async ({ args, canvas, userEvent }) => {
    const remove = { name: 'Remove Sample Ninja E' }
    await userEvent.click(await canvas.findByRole('button', remove))
    await expect(canvas.getByRole('dialog')).toHaveTextContent(
      'It is taken off 1 saved item: Freestyle: strings in rows.',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await userEvent.click(await canvas.findByRole('button', remove))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('dialog', { name: 'Characters' })).toBeVisible()
  },
})

/** Connecting the folder takes the place of Characters, which then comes back with the folder's. */
export const ConnectTheFolder = meta.story({
  name: 'Connect the folder',
  args: { folder: 'off' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect folder' }))
    await expect(canvas.getAllByRole('dialog')).toHaveLength(1)
    await userEvent.click(canvas.getByRole('button', { name: 'Choose folder' }))
    await expect(await canvas.findByText(/^4 of 4 can be picked|^\d of 4 can be picked/)).toBeVisible()
    await expect(canvas.getByRole('dialog', { name: 'Characters' })).toBeVisible()
  },
})
