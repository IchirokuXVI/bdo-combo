import { DotsThreeVerticalIcon, PlusIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Menu, type MenuProps } from './Menu.tsx'

// The layout options of the combo and layout page (decision 0013): View grid
// works; the others wait for editing (owner, 2026-12-18).
function LayoutOptions({ onGrid, ...props }: MenuProps & { onGrid: (on: boolean) => void }) {
  const [grid, setGrid] = useState(false)
  return (
    <Menu
      {...props}
      items={[
        {
          kind: 'toggle',
          label: 'View grid',
          checked: grid,
          onChange: (on) => {
            setGrid(on)
            onGrid(on)
          },
        },
        { kind: 'toggle', label: 'Snap to grid', checked: true, unavailable: true },
        { kind: 'action', label: 'Change the screenshot', unavailable: true },
        { kind: 'action', label: 'Remove the screenshot', unavailable: true },
      ]}
    />
  )
}

const meta = preview.meta({
  component: Menu,
  render: (args) => <LayoutOptions {...args} onGrid={fn()} />,
  args: {
    label: 'Layout options',
    button: <DotsThreeVerticalIcon weight="bold" />,
    items: [],
  },
  // Room for the box under the button, which opens to the left.
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', justifyContent: 'flex-end', minHeight: '280px' }}>
        <Story />
      </div>
    ),
  ],
})

export const Closed = meta.story()

/** Snap to grid and the screenshot options are not available yet. */
export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Layout options' }))
    await expect(canvas.getByRole('switch', { name: 'Snap to grid' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Change the screenshot' })).toBeDisabled()
  },
})

export const TurnOnTheGridAndClose = meta.story({
  name: 'Turn on the grid and close',
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Layout options' })
    await userEvent.click(button)
    const grid = canvas.getByRole('switch', { name: 'View grid' })
    await userEvent.click(grid)
    await expect(grid).toBeChecked()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('switch', { name: 'View grid' })).toBeNull()
    await expect(button).toHaveFocus()
    await expect(button).toHaveAttribute('aria-expanded', 'false')
  },
})

/** Mock 34: the Library's main button. Choosing an option closes it. */
export const MainButton = meta.story({
  name: 'Main button',
  render: (args) => <Menu {...args} />,
  args: {
    label: 'Create new',
    look: 'main',
    button: (
      <>
        <PlusIcon weight="bold" aria-hidden />
        Create new
      </>
    ),
    items: [
      { kind: 'action', label: 'New layout', onSelect: fn() },
      { kind: 'action', label: 'New combo', unavailable: true },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Create new' }))
    await expect(canvas.getByRole('button', { name: 'New combo' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'New layout' }))
    await expect(canvas.queryByRole('button', { name: 'New layout' })).toBeNull()
  },
})
