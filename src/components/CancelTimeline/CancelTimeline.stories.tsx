import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import rangerFile from '../../../docs/research/ranger-awakening/game-skills.json'
import preview from '../../../.storybook/preview'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { skillDetails } from '../../data/skillPage.ts'
import { CancelTimeline, type CancelTimelineProps } from './CancelTimeline.tsx'

const hashashin = hashashinFile as unknown as GameSkillsFile
const ranger = rangerFile as unknown as GameSkillsFile

/** Keeps the row that is pressed, as the page does. */
function WithChosen(props: CancelTimelineProps) {
  const [chosen, setChosen] = useState(props.chosen)
  return (
    <CancelTimeline
      {...props}
      chosen={chosen}
      onPress={(row) => {
        setChosen(row === chosen ? undefined : row)
        props.onPress(row)
      }}
    />
  )
}

const hourglass = skillDetails(hashashin, '5493', 0)!.timeline!

const meta = preview.meta({
  component: CancelTimeline,
  args: { timeline: hourglass, onPress: fn() },
  render: (args) => <WithChosen {...args} />,
})

/** Mock 88: Absolute: Hourglass of Death. Hits are lost at frame 109. */
export const HitsLostAtFirst = meta.story({
  name: 'Hits lost at first',
  play: async ({ canvas, userEvent }) => {
    const early = canvas.getByRole('button', { name: 'Frame 109, hits are lost, Prime: Piercing Tornado' })
    const late = canvas.getByRole('button', { name: 'Frame 177, 6 skills' })
    await userEvent.click(early)
    await expect(early).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(late)
    await expect(late).toHaveAttribute('aria-pressed', 'true')
    await expect(early).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(late)
    await expect(late).toHaveAttribute('aria-pressed', 'false')
  },
})

/** Mock 141: the frame with lost hits is pressed. */
export const Pressed = meta.story({ args: { chosen: hourglass.rows[0] } })

const lateCancels = skillDetails(ranger, '2866', 0, 'held')!.timeline!

/** Mock 142: a bar near the last frame, pressed. */
export const LatePressed = meta.story({
  name: 'Late, pressed',
  args: { timeline: lateCancels, chosen: lateCancels.rows.at(-1) },
})

/** Mock 91: Absolute: Descending Current with the key held. Late bars have their text before them. */
export const LateCancels = meta.story({
  name: 'Late cancels',
  args: { timeline: lateCancels },
})

/** Prime: Quicksand IV: eleven hits. */
export const ManyHits = meta.story({
  name: 'Many hits',
  args: {
    timeline: skillDetails(
      hashashin,
      Object.entries(hashashin.skills).find(([, { name }]) => name === 'Prime: Quicksand IV')![0],
      0,
    )!.timeline!,
  },
})

/** Mocks 96 and 143. */
export const Phone = Pressed.extend({ globals: { viewport: { value: 'phone' } } })
