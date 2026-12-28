import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button.tsx'
import { WideDialog, type WideDialogProps } from './WideDialog.tsx'

// Opens and closes it, as a page does.
function WithButton(props: WideDialogProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button kind="other" onClick={() => setOpen(true)}>
        Backups
      </Button>
      {open && <WideDialog {...props} onClose={() => setOpen(false)} />}
    </>
  )
}

const meta = preview.meta({
  component: WideDialog,
  parameters: { layout: 'fullscreen' },
  args: { title: 'Backups', children: <p>What the dialog lists.</p>, onClose: fn() },
})

export const Open = meta.story()

export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })

export const OpenAndClose = meta.story({
  name: 'Open and close',
  render: (args) => <WithButton {...args} />,
  play: async ({ canvas, userEvent }) => {
    const opener = canvas.getByRole('button', { name: 'Backups' })
    await userEvent.click(opener)
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(opener).toHaveFocus()
    await userEvent.click(opener)
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('dialog')).toBeNull()
  },
})

/** Mock 154: as high as the window whatever is in it. */
export const Tall = meta.story({ args: { tall: true, details: 'Wizard, Succession' } })

/** Mock 156: the whole screen. */
export const TallOnAPhone = meta.story({
  name: 'Tall on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { tall: true, details: 'Wizard, Succession' },
})
