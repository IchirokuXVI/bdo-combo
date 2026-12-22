import preview from '../../../.storybook/preview'
import { Screenshot } from './Screenshot.tsx'
import { sampleScreenshot } from './sampleScreenshot.ts'
import { ScreenshotContext } from './screenshotContext.ts'

const meta = preview.meta({
  component: Screenshot,
  decorators: [
    (Story, { parameters }) => (
      <ScreenshotContext value={parameters.picture}>
        <div style={{ position: 'relative', width: 'var(--width-card-min)', aspectRatio: '16 / 9' }}>
          <Story />
        </div>
      </ScreenshotContext>
    ),
  ],
})

/** The middle of a 2560 x 1440 picture: it fills the view. */
export const InsideThePicture = meta.story({
  name: 'Inside the picture',
  parameters: { picture: sampleScreenshot(2560, 1440) },
  args: { view: { x: -480, y: -270, width: 960, height: 540 } },
})

/** A 16:10 picture, smaller than the view: black past its edges. */
export const PastItsEdge = meta.story({
  name: 'Past its edge',
  parameters: { picture: sampleScreenshot(1920, 1200) },
  args: { view: { x: -1280, y: -720, width: 2560, height: 1440 } },
})
