import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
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

/** Mock 2: the line at 2.40 s, Heart Aiming being pressed. */
export const At240 = meta.story({
  name: 'At 2.40 s',
  args: { time: 2.4, current: playAt(c1.steps, 2.4).current },
})

/** Step 19, Red Rain, reached with the keys, as mock 2 points at it. */
export const FocusABar = meta.story({
  name: 'Focus a bar',
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tooltip')).toHaveTextContent('Prime: Beheading the Dead IV')
    await userEvent.keyboard('{End}')
    for (let i = 0; i < 2; i++) await userEvent.keyboard('{ArrowLeft}')
    const tooltip = canvas.getByRole('tooltip')
    await expect(tooltip).toHaveTextContent('Prime: Red Rain')
    await expect(tooltip).toHaveTextContent('96,994% damage')
    // 78.5 / 60 s at +61%, the 46% C1 works up to with Shadow Slash's buff up (dps-method.md, "Succession Ninja").
    await expect(tooltip).toHaveTextContent('Takes 1.31 s')
  },
})
