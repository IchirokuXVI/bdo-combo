import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { comboPageData } from '../../data/comboPage.ts'
import { defaultParameters } from '../../data/parameters.ts'
import { loadedSkillInfo } from '../../data/skillInfo.ts'
import { addOnIcon } from './addOnIcon.tsx'
import { StatsDialog, type StatsDialogProps } from './StatsDialog.tsx'

const { combo: c1 } = comboPageData('ninja-succession', 'C1')!
const ninja = { folder: 'ninja-succession', skills: c1!.scored!.skills }

// Keeps the parameters, as the app does: never in the browser's storage. The figures over them stay.
function Kept(props: StatsDialogProps) {
  const [parameters, setParameters] = useState(props.parameters)
  return (
    <StatsDialog
      {...props}
      parameters={parameters}
      onChange={(next) => {
        setParameters(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: StatsDialog,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Kept {...args} />,
  args: {
    parameters: defaultParameters(),
    onChange: fn(),
    of: ninja,
    combo: { ...c1!.scored!, name: c1!.name, figures: c1!.figures },
    icon: addOnIcon(ninja, (code) => loadedSkillInfo('Ninja', 'Succession')?.[code]?.iconUrl),
    onClose: fn(),
  },
})

/** Mock 191: over the page of the community combo. */
export const WithACombo = meta.story({
  name: 'With a combo',
  globals: { viewport: { value: 'desktop' } },
})

/** Over a page with no combo, such as Browse: no figure of a combo, and nothing at the end of a row. */
export const NoCombo = meta.story({
  name: 'No combo',
  args: { combo: undefined },
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('dialog', { name: 'Stats' })
    await expect(dialog).not.toHaveTextContent('DPS (%/s)')
    await expect(dialog).not.toHaveTextContent('what it adds to the damage per second')
    // What a tick gives, with no "+6.5%" after it.
    await expect(
      canvas.getByRole('checkbox', { name: "Black Spirit's Rage" }),
    ).toHaveAccessibleDescription('AP +30, Attack speed +25%, Critical hit rate +30%')
  },
})

/** Mock 200: the whole screen, with no attack speed and the panels edge to edge. */
export const OnAPhone = meta.story({
  name: 'On a phone',
  globals: { viewport: { value: 'phone' } },
})
