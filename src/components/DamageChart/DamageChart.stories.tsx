import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { comboPageData, playAt } from '../../data/comboPage.ts'
import { DamageChart, type ChartStep } from './DamageChart.tsx'

// C1's real steps and figures (combos.json, worked out by the app).
const c1 = comboPageData('ninja-succession', 'C1')!.combo!
const steps = c1.steps as ChartStep[]

const meta = preview.meta({
  component: DamageChart,
  args: { steps, duration: c1.figures.duration! },
})

export const C1 = meta.story()

/** Mock 2: the line at 2.40 s, Fox Claw being pressed. */
export const At240 = meta.story({
  name: 'At 2.40 s',
  args: { time: 2.4, current: playAt(c1.steps, 2.4).current },
})

/** Step 19, Red Rain, reached with the keys, as mock 2 points at it. */
export const FocusABar = meta.story({
  name: 'Focus a bar',
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tooltip')).toHaveTextContent('Beheading the Dead, first hit')
    await userEvent.keyboard('{End}')
    for (let i = 0; i < 2; i++) await userEvent.keyboard('{ArrowLeft}')
    const tooltip = canvas.getByRole('tooltip')
    await expect(tooltip).toHaveTextContent('Red Rain')
    await expect(tooltip).toHaveTextContent('96,994% damage')
    // 71 frames at +65%, the default 50% with Shadow Slash's buff up: 71 x 1.55 / 1.65 x 1.04 / 60.
    await expect(tooltip).toHaveTextContent('Takes 1.16 s')
  },
})
