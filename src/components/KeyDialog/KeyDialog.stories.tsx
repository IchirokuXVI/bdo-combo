import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { characterGroups } from '../../data/characterGroups.ts'
import { drawnKeyboard } from '../../data/keyboard.ts'
import { Button } from '../Button/Button.tsx'
import { sampleFace } from '../CharacterCard/sampleFace.ts'
import { KeyDialog, type CharacterChoice, type KeyDialogProps } from './KeyDialog.tsx'
import { SAMPLE_NUMBER, sampleCharacters, sampleKeys } from './sampleCharacters.ts'

// The folder is connected and no character is selected yet.
const character: CharacterChoice = {
  groups: characterGroups(sampleCharacters, { class: 'Ninja', spec: 'Succession' }),
  chosen: '',
  onChoose: fn(),
  readFace: sampleFace,
}
const sampleNinjaA: CharacterChoice = { ...character, chosen: SAMPLE_NUMBER, keys: sampleKeys }

// Quick slots of C1's layout (layouts.json). Story data: their keys.
const meta = preview.meta({
  component: KeyDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    slot: 11,
    keys: {
      1: { keyCode: 49 },
      2: { keyCode: 50 },
      3: { keyCode: 51 },
      6: { keyCode: 115 },
      7: { keyCode: 56 },
      8: { keyCode: 56, alt: true },
      12: { keyCode: 123, alt: true },
    },
    skillNames: {
      1: 'Blade Spin',
      2: 'Ghost Claw',
      3: 'Shadow Clone',
      6: 'Malicious Cut',
      7: 'Target Chase',
      8: 'Ninja Step',
      11: 'Fatal Blow',
      12: 'Shuriken Malice',
    },
    keyboard: { choice: 'qwerty', onChange: fn() },
    character,
    onUse: fn(),
    onClose: fn(),
  },
})

/** Mock 55: the keys of the other quick slots are red, and say which slot has them. */
export const NoKeyYet = meta.story({ name: 'No key yet' })

/** Mock 56: F4, Tab, Space and left Shift cannot be set with ALT; 8 and ALT + 8 are two keys. */
export const WithAlt = meta.story({ name: 'A key with ALT', args: { slot: 8 } })

/** What the game does with a key with ALT. Escape closes the details, not the dialog. */
export const AboutAlt = meta.story({
  name: 'About ALT combinations',
  args: { slot: 8 },
  play: async ({ args, canvas, userEvent }) => {
    const icon = canvas.getByRole('button', { name: 'About ALT combinations' })
    await userEvent.click(icon)
    await expect(canvas.getByRole('tooltip')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('tooltip')).toBeNull()
    await expect(args.onClose).not.toHaveBeenCalled()
    await userEvent.click(icon)
  },
})

/** Firefox and Safari do not tell the keyboard. */
export const KeyboardNotFound = meta.story({
  name: 'Keyboard not found',
  args: { keyboard: { choice: 'automatic', onChange: fn() } },
})

// What Chrome tells of an AZERTY keyboard, from the app's own drawing of it.
const azerty = new Map(
  drawnKeyboard('azerty', undefined)
    .flat()
    .flatMap((key) => ('code' in key ? [[key.code, key.label.toLowerCase()] as const] : [])),
)

/** Mock 56: the letters follow the user's keyboard; its key for `/` types something else. */
export const Azerty = meta.story({
  name: 'Another keyboard',
  args: { keyboard: { choice: 'automatic', found: azerty, onChange: fn() } },
})

export const ChooseAFreeKey = meta.story({
  name: 'Choose a free key',
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Use key' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Caps Lock' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: '7' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('7 is free')
    await userEvent.click(canvas.getByRole('button', { name: 'Use key' }))
    await expect(args.onUse).toHaveBeenCalledExactlyOnceWith({ keyCode: 55 })
  },
})

/** The dialog says who loses the key before it is used. With ALT it is another key, and free. */
export const ChooseAKeyInUse = meta.story({
  name: 'Choose a key in use',
  play: async ({ args, canvas, userEvent }) => {
    const status = canvas.getByRole('status')
    await userEvent.click(canvas.getByRole('button', { name: '1, Q1, Blade Spin, in use' }))
    await expect(status).toHaveTextContent('1 is the key of Q1, Blade Spin')
    await expect(status).toHaveTextContent('Q1 is left with no key')
    await userEvent.click(canvas.getByRole('switch', { name: 'Use ALT combination' }))
    await expect(status).toHaveTextContent('ALT + 1 is free')
    await userEvent.click(canvas.getByRole('button', { name: 'Use key' }))
    await expect(args.onUse).toHaveBeenCalledExactlyOnceWith({ keyCode: 49, alt: true })
  },
})

export const RemoveTheKey = meta.story({
  name: 'Remove the key',
  args: { slot: 8 },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Not set' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Q8 will have no key')
    await userEvent.click(canvas.getByRole('button', { name: 'Use key' }))
    await expect(args.onUse).toHaveBeenCalledExactlyOnceWith(undefined)
  },
})

/** One Tab stop; the arrow keys skip what cannot be set, and Space chooses. */
export const WithTheKeyboardOnly = meta.story({
  name: 'With the keyboard only',
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'F1' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('button', { name: /^2, Q2/ })).toHaveFocus()
    await userEvent.keyboard('{End}{ArrowRight}')
    await expect(canvas.getByRole('button', { name: '0' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(canvas.getByRole('status')).toHaveTextContent('0 is free')
  },
})

// Keeps the choice, as the page does.
function WithChoice(props: KeyDialogProps) {
  const [choice, setChoice] = useState(props.keyboard.choice)
  return <KeyDialog {...props} keyboard={{ ...props.keyboard, choice, onChange: setChoice }} />
}

export const ChooseTheKeyboard = meta.story({
  name: 'Choose the keyboard',
  render: (args) => <WithChoice {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: '/' })).toBeEnabled()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Keyboard' }))
    await userEvent.click(canvas.getByRole('option', { name: 'QWERTZ' }))
    await expect(canvas.getByRole('button', { name: 'ö' })).toBeDisabled()
    await expect(canvas.queryByRole('button', { name: '/' })).toBeNull()
  },
})

/** Mock 56: the keys Sample Ninja A uses for something else are red too, with a dot. */
export const CharacterSelected = meta.story({
  name: 'A character selected',
  args: { character: sampleNinjaA },
})

/**
 * Mock 57: the layout's class first, its spec first in it, then "No known
 * class" and "Other classes". A character with no name shows its number.
 */
export const SelectACharacter = meta.story({
  name: 'Select a character',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Select character' }))
    const names = canvas.getAllByRole('option').map((option) => option.getAttribute('aria-label'))
    await expect(names.slice(1, 5)).toEqual([
      'Sample Ninja A, Ninja, Succession',
      'Sample Ninja B, Ninja',
      'Number 1234567, Ninja or Kunoichi',
      'Sample Ninja C, Ninja, Awakening',
    ])
    await expect(canvas.getByRole('group', { name: 'No known class' })).toBeVisible()
    await userEvent.click(canvas.getByRole('option', { name: 'Sample Witch, Witch, Awakening' }))
    await expect(args.character.onChoose).toHaveBeenCalledExactlyOnceWith('1000007')
  },
})

/** Mock 56: a key only the character uses can be chosen; the dialog says what it does there. */
export const ChooseAKeyOfTheCharacter = meta.story({
  name: 'Choose a key the character uses',
  args: { character: sampleNinjaA },
  play: async ({ args, canvas, userEvent }) => {
    const status = canvas.getByRole('status')
    await userEvent.click(
      canvas.getByRole('button', { name: 'I, Sample Ninja A: opens the inventory, in use' }),
    )
    await expect(status).toHaveTextContent('I is in use on Sample Ninja A: opens the inventory')
    // F9 is used only together with ALT, and F2 by an action with no words.
    await expect(canvas.getByRole('button', { name: 'F9' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'F2, Sample Ninja A: another action, in use' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Use key' }))
    await expect(args.onUse).toHaveBeenCalledExactlyOnceWith({ keyCode: 73 })
  },
})

/** Mock 56: only "No character" can be chosen, and the folder can be connected from here. */
export const FolderNotConnected = meta.story({
  name: 'Folder not connected',
  args: {
    character: {
      ...character,
      groups: 'no folder',
      connect: <Button kind="other">Connect folder</Button>,
    },
  },
})

export const CharactersNotRead = meta.story({
  name: 'Characters could not be read',
  args: { character: { ...character, groups: 'failed' } },
})

/** Its file is gone, or of a version of the game the app does not know. */
export const KeysNotRead = meta.story({
  name: 'Keys could not be read',
  args: { character: { ...sampleNinjaA, keys: 'failed' } },
})
