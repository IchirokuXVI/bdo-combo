import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { FileButton } from './FileButton.tsx'

const meta = preview.meta({
  component: FileButton,
  args: {
    label: "Choose the character's gameVariable.xml",
    where:
      'It is in Documents\\Black Desert\\UserCache, in the folder named with your account number, then a folder with a number, then the folder with the number of the character.',
    onPick: fn(),
  },
  // The width of a small dialog.
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--width-dialog-small)' }}>
        <Story />
      </div>
    ),
  ],
})

/** Nothing chosen yet: the button, and where the file is. Choosing a file reports it. */
export const NothingChosen = meta.story({
  name: 'Nothing chosen',
  play: async ({ args, canvas, userEvent }) => {
    const file = new File(['<ShortcutKey Version="15"/>'], 'gameVariable.xml')
    await userEvent.upload(
      canvas.getByLabelText("Choose the character's gameVariable.xml", { selector: 'input' }),
      file,
    )
    await expect(args.onPick).toHaveBeenCalledWith(file)
  },
})

/** A file is chosen: its name and size beside the button. */
export const Chosen = meta.story({
  args: { chosen: { name: 'gameVariable.xml', size: 212_480 } },
})

/** The chosen file cannot be used: the reason, under where the right file is. */
export const Refused = meta.story({
  args: {
    chosen: { name: 'gameVariable.xml', size: 198_656 },
    problem: 'The ShortcutKey block is of version 14. The app knows only version 15.',
  },
})

/** The longest name a download gets, on a phone: it wraps under the button. */
export const LongNameOnAPhone = meta.story({
  name: 'Long name, on a phone',
  args: { chosen: { name: 'gameVariable (12) copy of the old one.xml', size: 900 } },
  globals: { viewport: { value: 'phone' } },
})
