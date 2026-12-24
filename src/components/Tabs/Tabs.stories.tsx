import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button.tsx'
import { Tabs, type TabsProps } from './Tabs.tsx'

// A page that keeps the tab itself and changes it only from its own link,
// as the navbar's Parameters link does. A click on a tab is only reported.
function PageWithItsOwnLink(props: TabsProps) {
  const [current, setCurrent] = useState(props.current)
  return (
    <>
      <Button kind="minor" onClick={() => setCurrent('parameters')}>
        Open Parameters
      </Button>
      <Tabs {...props} current={current} />
    </>
  )
}

const meta = preview.meta({
  component: Tabs,
  args: {
    label: 'Details',
    tabs: [
      {
        id: 'combo',
        label: 'Combo',
        content: 'Beheading the Dead, Shuriken Malice, Fatal Blow, Shadow Slash',
      },
      {
        id: 'layout',
        label: 'Layout',
        content: 'C1, community combo: combo map',
      },
    ],
    onChange: fn(),
  },
})

export const TwoTabs = meta.story({
  name: 'Two tabs',
  play: async ({ args, canvas, userEvent }) => {
    const combo = canvas.getByRole('tab', { name: 'Combo' })
    const layout = canvas.getByRole('tab', { name: 'Layout' })

    await userEvent.click(layout)
    await expect(layout).toHaveAttribute('aria-selected', 'true')
    await expect(combo).toHaveAttribute('aria-selected', 'false')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent(
      'C1, community combo: combo map',
    )
    await expect(args.onChange).toHaveBeenLastCalledWith('layout')

    await userEvent.keyboard('{ArrowRight}')
    await expect(combo).toHaveAttribute('aria-selected', 'true')
    await expect(combo).toHaveFocus()
    await expect(args.onChange).toHaveBeenLastCalledWith('combo')
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})

/** The tabs of a skill (mock 96): with their long labels they would not fit. */
export const ShortLabelsOnAPhone = meta.story({
  name: 'Short labels on a phone',
  args: {
    tabs: [
      { id: 'into', label: 'Cancels into (26)', short: 'Into (26)', content: 'Prime: Piercing Tornado' },
      { id: 'from', label: 'Cancels from (25)', short: 'From (25)', content: "Aal's Command" },
      { id: 'pieces', label: 'Pieces and buffs', short: 'Pieces, buffs', content: 'Start 1, 325 frames' },
    ],
  },
  globals: { viewport: { value: 'phone' } },
})

/**
 * The combo builder (mock 98): the page sets the tab, such as from the
 * address, and the tabs follow it.
 */
export const SetByThePage = meta.story({
  name: 'Set by the page',
  render: (args) => <PageWithItsOwnLink {...args} />,
  args: {
    label: 'Combo builder',
    tabs: [
      { id: 'combo', label: 'Combo', content: 'Skills of the combo' },
      { id: 'parameters', label: 'Parameters', content: 'Select a grind zone or input a custom DP' },
    ],
    current: 'combo',
  },
  play: async ({ args, canvas, userEvent }) => {
    const combo = canvas.getByRole('tab', { name: 'Combo' })
    const parameters = canvas.getByRole('tab', { name: 'Parameters' })
    const panel = () => canvas.getByRole('tabpanel')

    // The page of this story does not follow the click: the tab stays.
    await userEvent.click(parameters)
    await expect(args.onChange).toHaveBeenLastCalledWith('parameters')
    await expect(combo).toHaveAttribute('aria-selected', 'true')
    await expect(panel()).toHaveTextContent('Skills of the combo')

    await userEvent.click(canvas.getByRole('button', { name: 'Open Parameters' }))
    await expect(parameters).toHaveAttribute('aria-selected', 'true')
    await expect(panel()).toHaveTextContent('Select a grind zone or input a custom DP')
  },
})
