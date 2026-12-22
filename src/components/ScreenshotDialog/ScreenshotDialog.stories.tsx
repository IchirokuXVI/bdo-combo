import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ScreenshotDialog, type ScreenshotRefusal } from './ScreenshotDialog.tsx'

const meta = preview.meta({
  component: ScreenshotDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    current: 'automatic',
    // The resolutions the app has screenshots of.
    screenshots: ['3440 x 1440', '2560 x 1440', '1920 x 1080', '1600 x 900'].map((label) => ({
      id: label.replaceAll(' ', ''),
      label,
    })),
    automatic: '3440 x 1440, 21:9',
    onUse: fn(async (): Promise<ScreenshotRefusal | undefined> => undefined),
    onClose: fn(),
  },
})

/** Mock 24. */
export const Automatic = meta.story()

/** No screenshot comes with the app: another resolution cannot be picked. */
export const NoScreenshots = meta.story({
  name: 'The app has no screenshots',
  args: { screenshots: [], automatic: undefined },
})

/** Another resolution is picked from the app's screenshots; none picked says so. */
export const PickAnotherResolution = meta.story({
  name: 'Pick another resolution',
  play: async ({ args, canvas, userEvent }) => {
    const use = canvas.getByRole('button', { name: 'Use screenshot' })
    await userEvent.click(canvas.getByRole('radio', { name: /^Pick another resolution/ }))
    await userEvent.click(use)
    await expect(canvas.getByRole('alert')).toHaveTextContent('No resolution chosen')
    await userEvent.click(canvas.getByRole('combobox', { name: 'Resolution' }))
    await userEvent.click(canvas.getByRole('option', { name: '1920 x 1080' }))
    await userEvent.click(use)
    await expect(args.onUse).toHaveBeenCalledExactlyOnceWith({ resolution: '1920x1080' })
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

export const OwnImage = meta.story({ name: 'Own image', args: { current: 'own' } })

export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })

/** Choosing a file picks the third row; using it closes the dialog. */
export const ChooseAnImage = meta.story({
  name: 'Choose an image',
  play: async ({ args, canvas, userEvent }) => {
    const use = canvas.getByRole('button', { name: 'Use screenshot' })
    await userEvent.click(canvas.getByRole('radio', { name: /^My own image/ }))
    await userEvent.click(use)
    await expect(canvas.getByRole('alert')).toHaveTextContent('No image chosen')

    const file = new File(['picture'], 'My screen.png', { type: 'image/png' })
    await userEvent.upload(canvas.getByLabelText('Image to use'), file)
    await expect(canvas.getByText('My screen.png')).toBeVisible()
    await expect(canvas.queryByRole('alert')).toBeNull()
    await userEvent.click(use)
    await expect(args.onUse).toHaveBeenCalledExactlyOnceWith(file)
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

/** A file the browser cannot open: the dialog stays and says why. */
export const NotAPicture = meta.story({
  name: 'Not a picture',
  args: { onUse: fn(async (): Promise<ScreenshotRefusal | undefined> => 'not a picture') },
  play: async ({ args, canvas, userEvent }) => {
    const file = new File(['text'], 'Broken.png', { type: 'image/png' })
    await userEvent.upload(canvas.getByLabelText('Image to use'), file)
    await userEvent.click(canvas.getByRole('button', { name: 'Use screenshot' }))
    await expect(await canvas.findByRole('alert')).toHaveTextContent('could not be opened')
    await expect(args.onClose).not.toHaveBeenCalled()
  },
})
