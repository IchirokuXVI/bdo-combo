import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASSES } from '../../data/classes.ts'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { CharacterCard, type CharacterCardProps } from './CharacterCard.tsx'
import { sampleFace } from './sampleFace.ts'

// Keeps what is saved, as the app does.
function Controlled(props: CharacterCardProps) {
  const [saved, setSaved] = useState(props.saved)
  return (
    <CharacterCard
      {...props}
      saved={saved}
      onSave={(values) => {
        const refused = props.onSave(values)
        if (!refused) setSaved(values)
        return refused
      }}
    />
  )
}

const meta = preview.meta({
  component: CharacterCard,
  render: (args) => <Controlled {...args} />,
  args: {
    label: 'Character 4',
    classes: CLASSES,
    readFace: sampleFace,
    onSave: fn((): NotSavedReason | undefined => undefined),
  },
  // The width of a card in the dialog.
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--width-card-min)' }}>
        <Story />
      </div>
    ),
  ],
})

const ninja = { name: 'Sample Ninja A', class: 'Ninja' }

export const CanBePicked = meta.story({ name: 'Can be picked', args: { saved: ninja } })

/** It is saved only once it has both a name and a class. */
export const NameIt = meta.story({
  name: 'Name it',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name' }), 'Sample Wizard')
    await userEvent.tab()
    await expect(canvas.getByText('Choose a class to finish')).toBeVisible()
    await expect(args.onSave).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Wizard' }))
    await expect(args.onSave).toHaveBeenCalledWith({ name: 'Sample Wizard', class: 'Wizard' })
    await expect(canvas.getByText('Can be picked')).toBeVisible()
  },
})

/** A saved character cannot lose its name: leaving the field empty brings it back. */
export const EmptyNameComesBack = meta.story({
  name: 'Empty name comes back',
  args: { saved: ninja },
  play: async ({ args, canvas, userEvent }) => {
    const name = canvas.getByRole('textbox', { name: 'Name' })
    await userEvent.clear(name)
    await userEvent.tab()
    await expect(name).toHaveValue('Sample Ninja A')
    await expect(args.onSave).not.toHaveBeenCalled()
  },
})

/** A name longer than the box is cut with dots. */
export const LongestName = meta.story({
  name: 'Longest name',
  args: { saved: { name: 'Sample name far too long for its box', class: 'Dark Knight' } },
})

/** Gone from the game's files: no picture, and it can be removed. */
export const NotInTheGame = meta.story({
  name: 'Not in the game',
  args: { saved: ninja, readFace: undefined, removable: { items: 2, onRemove: fn() } },
})

export const NotSaved = meta.story({
  name: 'Not saved',
  args: { saved: ninja, onSave: fn((): NotSavedReason | undefined => 'full') },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name' }), '2{Enter}')
    await expect(canvas.getByRole('alert')).toHaveTextContent('Not saved')
  },
})

export const Phone = meta.story({
  args: { saved: ninja },
  globals: { viewport: { value: 'phone' } },
})
