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
      <div style={{ maxWidth: 'var(--width-character-card)' }}>
        <Story />
      </div>
    ),
  ],
})

const ninja = { classes: ['Ninja'], spec: 'Succession' }

/** Mock 58: the app found both, and the user typed a name. */
export const ClassAndSpecFound = meta.story({
  name: 'Class and spec found',
  args: { saved: { name: 'Sample Ninja A' }, found: ninja },
})

/** It can be picked with no name: its class and spec stand for it. */
export const FoundAndNotNamed = meta.story({
  name: 'Found and not named',
  args: { found: { classes: ['Kunoichi'], spec: 'Awakening' } },
})

/** Skills of neither spec are placed, or of both: the user can say which. */
export const SpecNotFound = meta.story({
  name: 'Spec not found',
  args: { saved: { name: 'Sample Tamer' }, found: { classes: ['Tamer'] } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Spec' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Awakening' }))
    // Only what the user set is saved: the class stays the one found.
    await expect(args.onSave).toHaveBeenCalledWith({ name: 'Sample Tamer', spec: 'Awakening' })
    await expect(canvas.getByText('Class found from its skills. You chose the spec.')).toBeVisible()
  },
})

/** Archer has only Ascension, so the spec cannot be changed. */
export const ClassWithOneSpec = meta.story({
  name: 'Class with one spec',
  args: { found: { classes: ['Archer'], spec: 'Ascension' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Spec' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
  },
})

/** Its skills fit two classes: it cannot be picked until the user chooses one. */
export const TwoClassesFit = meta.story({
  name: 'Two classes fit',
  args: { found: { classes: ['Kunoichi', 'Ninja'] } },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText(/^Its skills fit Kunoichi and Ninja\. Choose one/)).toBeVisible()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Ninja' }))
    await expect(args.onSave).toHaveBeenCalledWith({ class: 'Ninja' })
    await expect(canvas.getByText('Choose a spec')).toBeVisible()
  },
})

/** What the user chose wins, and the card says what the skills say. */
export const UserChoseTheSpec = meta.story({
  name: 'User chose the spec',
  args: {
    saved: { name: 'Sample Ranger', spec: 'Awakening' },
    found: { classes: ['Ranger'], spec: 'Succession' },
  },
})

export const UserChoseTheClass = meta.story({
  name: 'User chose the class',
  args: { saved: { class: 'Kunoichi', spec: 'Awakening' }, found: ninja },
})

/** No skill placed. Choosing another class takes the spec of the old one away. */
export const NothingFound = meta.story({
  name: 'Nothing found',
  args: { found: { classes: [] } },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('Choose a class, so it can be picked.')).toBeVisible()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Wizard' }))
    await userEvent.click(canvas.getByRole('combobox', { name: 'Spec' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Succession' }))
    await expect(args.onSave).toHaveBeenLastCalledWith({ class: 'Wizard', spec: 'Succession' })
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Witch' }))
    await expect(args.onSave).toHaveBeenLastCalledWith({ class: 'Witch' })
  },
})

/** The name is optional: a saved character can lose it and keep its class. */
export const NameTakenAway = meta.story({
  name: 'Name taken away',
  args: { saved: { name: 'Sample Ninja A' }, found: ninja },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.clear(canvas.getByRole('textbox', { name: 'Name (optional)' }))
    await userEvent.tab()
    await expect(args.onSave).toHaveBeenCalledWith({})
    await expect(canvas.getByRole('group', { name: 'Ninja, Succession' })).toBeVisible()
  },
})

/** A name longer than the box is cut with dots. */
export const LongestName = meta.story({
  name: 'Longest name',
  args: {
    saved: { name: 'Sample Dark Knight with a very long name here' },
    found: { classes: ['Dark Knight'], spec: 'Succession' },
  },
})

/** Gone from the game's files: no picture, nothing found, and it can be removed. */
export const NotInTheGame = meta.story({
  name: 'Not in the game',
  args: {
    saved: { name: 'Sample Ninja B', class: 'Ninja', spec: 'Succession' },
    readFace: undefined,
    removable: { items: 2, onRemove: fn() },
  },
})

export const NotSaved = meta.story({
  name: 'Not saved',
  args: {
    saved: { name: 'Sample Ninja A' },
    found: ninja,
    onSave: fn((): NotSavedReason | undefined => 'full'),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name (optional)' }), '2{Enter}')
    await expect(canvas.getByRole('alert')).toHaveTextContent('Not saved')
  },
})

/** Mock 59: Class and Spec under the picture, one over the other. */
export const Phone = meta.story({
  args: {
    saved: { name: 'Sample Ninja A', class: 'Ninja', spec: 'Succession' },
    readFace: undefined,
    removable: { items: 2, onRemove: fn() },
  },
  globals: { viewport: { value: 'phone' } },
})
