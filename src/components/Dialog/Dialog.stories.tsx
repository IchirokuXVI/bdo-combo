import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button.tsx'
import { Dialog, type DialogProps } from './Dialog.tsx'

// Opens and closes it, as a page does.
function WithButton({ startOpen = true, ...props }: DialogProps & { startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen)
  return (
    <>
      <Button kind="other" onClick={() => setOpen(true)}>
        Open the dialog
      </Button>
      {open && (
        <Dialog
          {...props}
          onClose={() => {
            setOpen(false)
            props.onClose()
          }}
        />
      )}
    </>
  )
}

const meta = preview.meta({
  component: Dialog,
  parameters: { layout: 'fullscreen' },
  render: (args) => <WithButton {...args} />,
  args: {
    title: 'Remove Community combo?',
    details: 'Its layouts stay in the Library.',
    action: 'Remove',
    onAction: fn(),
    onClose: fn(),
  },
})

export const Short = meta.story()

/** Story text: the dialog scrolls, the page under it does not. */
export const TallerThanTheScreen = meta.story({
  name: 'Taller than the screen',
  args: {
    children: Array.from({ length: 30 }, (_, i) => (
      <span key={i}>Line {i + 1} of a long dialog</span>
    )),
  },
})

/** Mock 55: a question that needs the room, with nothing chosen yet. */
export const Wide = meta.story({
  args: {
    title: 'Key for Q11',
    details: 'Quick slot with Fatal Blow. Choose the key that triggers it.',
    action: 'Use key',
    actionUnavailable: true,
    otherAction: <Button kind="other">Not set</Button>,
    wide: true,
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})

export const OpenAndClose = meta.story({
  name: 'Open and close',
  render: (args) => <WithButton {...args} startOpen={false} />,
  play: async ({ canvas, userEvent }) => {
    const opener = canvas.getByRole('button', { name: 'Open the dialog' })
    await userEvent.click(opener)
    const dialog = canvas.getByRole('dialog', { name: 'Remove Community combo?' })
    await expect(dialog).toContainElement(document.activeElement as HTMLElement)
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(opener).toHaveFocus()

    await userEvent.click(opener)
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(opener).toHaveFocus()
  },
})

/** After the action is done, the other button closes: "Close", not "Cancel". */
export const DoneWithClose = meta.story({
  name: 'Done, with Close',
  args: {
    title: 'Apply layout',
    details: 'C1: community combo',
    children: <span>2 files were downloaded.</span>,
    action: 'Download',
    cancel: 'Close',
  },
})
