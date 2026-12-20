import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { drawnKeyboard } from '../../data/keyboard.ts'
import { KeyDialog, type KeyDialogProps } from './KeyDialog.tsx'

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
