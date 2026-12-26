import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { comboPageData, playAt } from '../../data/comboPage.ts'
import { LayoutView, type LayoutViewView } from '../LayoutView/LayoutView.tsx'
import { PlayBar } from '../PlayBar/PlayBar.tsx'
import { sampleScreenshot } from '../Screenshot/sampleScreenshot.ts'
import { ScreenshotContext } from '../Screenshot/screenshotContext.ts'
import { FullScreen } from './FullScreen.tsx'

// C1 on its layout at 2.40 s, as mocks 23 and 26 (combos.json, layouts.json).
const c1 = comboPageData('ninja-succession', 'C1')!
const steps = c1.combo!.steps
const state = playAt(steps, 2.4)

function C1AtTime({ start = null }: { start?: LayoutViewView }) {
  const [view, setView] = useState(start)
  return (
    <LayoutView
      label={c1.layout!.name}
      slots={c1.layout!.slots}
      play={state.slots}
      view={view}
      fill
      onViewChange={setView}
    />
  )
}

const onClose = fn()

const meta = preview.meta({
  component: FullScreen,
  parameters: { layout: 'fullscreen' },
  args: {
    label: `${c1.layout!.name}, full screen`,
    view: <C1AtTime />,
    bar: (
      <PlayBar
        play={{
          duration: c1.combo!.figures.duration,
          time: 2.4,
          playing: true,
          speed: 1,
          onPlay: fn(),
          onPause: fn(),
          onSeek: fn(),
          onSpeedChange: fn(),
          now: { name: steps[state.current!].name, press: steps[state.current!].press },
        }}
        layout={{
          spacing: { rows: 0, columns: 0 },
          onSpacingChange: fn(),
          grid: false,
          onGridChange: fn(),
          texts: false,
          onTextsChange: fn(),
          snap: true,
          onSnapChange: fn(),
          onResetView: fn(),
          onShowWholeScreen: fn(),
          onFullScreen: fn(),
          onChangeScreenshot: fn(),
        }}
        onClose={onClose}
      />
    ),
    onClose,
  },
})

/** Mock 23 at 1440 px. Escape closes it. */
export const Desktop = meta.story({
  globals: { viewport: { value: 'desktop' } },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('dialog', { name: args.label })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(args.onClose).toHaveBeenCalled()
  },
})

/** Mock 26: a phone held sideways, 844 x 390. */
export const PhoneSideways = meta.story({
  name: 'Phone held sideways',
  globals: { viewport: { value: 'phoneSideways' } },
})

/**
 * A 21:9 screenshot in a window of a wider shape: the whole screen is as high
 * as the room above the bar, with nothing to scroll (decision 0051).
 */
export const WideScreenshot = meta.story({
  name: 'A 21:9 screenshot in a wide window',
  globals: { viewport: { value: 'phoneSideways' } },
  args: { view: <C1AtTime start="whole screen" /> },
  decorators: [
    (Story) => (
      <ScreenshotContext value={sampleScreenshot(3440, 1440)}>
        <Story />
      </ScreenshotContext>
    ),
  ],
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('dialog')
    const view = canvas.getByRole('group', { name: c1.layout!.name }).getBoundingClientRect()
    const icon = canvas.getAllByRole('img', { name: /^C\d+, / })[0].getBoundingClientRect()
    await expect(view.width).toBe(dialog.clientWidth)
    await expect(dialog.scrollHeight).toBe(dialog.clientHeight)
    // 50 px of a screen 3440 x 1440 that touches two edges of the view.
    const scale = Math.min(view.width / 3440, view.height / 1440)
    await expect(icon.width).toBeCloseTo(50 * scale, 0)
  },
})
