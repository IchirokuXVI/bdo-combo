import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { layoutPageData } from '../../data/comboPage.ts'
import { LayoutFullScreen } from './LayoutFullScreen.tsx'

// The real layout (layouts.json).
const freestyle = layoutPageData('ninja-succession:freestyle')!.layout!

const meta = preview.meta({
  component: LayoutFullScreen,
  parameters: { layout: 'fullscreen' },
  args: {
    name: freestyle.name,
    details: 'Ninja, Succession',
    slots: freestyle.slots,
    onClose: fn(),
  },
})

/** Mock 85: from a card. It opens on the whole screen, the inputs are off until asked for. */
export const FromACard = meta.story({
  name: 'From a card',
  globals: { viewport: { value: 'desktop' } },
  play: async ({ args, canvas, userEvent }) => {
    const slot = () => canvas.getAllByRole('img', { name: /^C\d+, / })[0].getBoundingClientRect()
    const whole = slot().width
    await userEvent.click(canvas.getByRole('switch', { name: 'Show skill inputs' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Show every slot' }))
    await expect(slot().width).toBeGreaterThan(whole)
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

/** Mock 82: from the game, with nothing to switch. */
export const FromTheGame = meta.story({
  name: 'From the game',
  globals: { viewport: { value: 'desktop' } },
  args: { name: 'General', details: 'In the game, 33 slots', fromGame: true },
})

export const PhoneSideways = meta.story({
  name: 'Phone held sideways',
  globals: { viewport: { value: 'phoneSideways' } },
})
