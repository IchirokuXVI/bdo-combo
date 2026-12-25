import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Disclosure, type DisclosureProps } from './Disclosure.tsx'

function Controlled({ open: first, onChange, ...props }: DisclosureProps) {
  const [open, setOpen] = useState(first)
  return (
    <Disclosure
      {...props}
      open={open}
      onChange={(next) => {
        setOpen(next)
        onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: Disclosure,
  render: (args) => <Controlled {...args} />,
  args: {
    title: 'Timeline',
    note: 'Buffs, cooldowns and damage at every moment of the combo',
    open: false,
    onChange: fn(),
    children: <p>Shuriken Malice is ready 0.10 s before step 20.</p>,
  },
})

/** Pressing the row opens it, and pressing it again closes it. */
export const Closed = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const row = canvas.getByRole('button', { name: /^Timeline/ })
    await expect(row).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(row)
    await expect(canvas.getByText(/Shuriken Malice is ready/)).toBeVisible()
    await expect(row).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onChange).toHaveBeenLastCalledWith(true)
    await userEvent.click(row)
    await expect(canvas.queryByText(/Shuriken Malice is ready/)).toBeNull()
  },
})

export const Open = meta.story({ args: { open: true } })

/** The note wraps beside the title. */
export const Phone = Open.extend({ globals: { viewport: { value: 'phone' } } })
