import { expect, fn, mocked, spyOn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { comboPageData, layoutPageData } from '../../data/comboPage.ts'
import { pageShareImage, shareTarget, type SharedPage } from '../../data/pageShare.ts'
import { defaultParameters, type Parameters } from '../../data/parameters.ts'
import { sampleScreenshot } from '../Screenshot/sampleScreenshot.ts'
import { ShareDialog } from './ShareDialog.tsx'

// The user has 2,413 AP: the figures of the image follow it with "Share with my stats".
const first = defaultParameters()
const mine: Parameters = { ...first, typed: { ...first.typed, ap: '2310' } }

const c1: SharedPage = { ...comboPageData('ninja-succession', 'C1')!, kind: 'combo' }
const places: SharedPage = { ...layoutPageData('ninja-succession:c1')!, kind: 'layout' }

type ImageOptions = { withStats: boolean; ownScreenshot: boolean }

/** The window of a page, with the real image and link of the app's data. */
const of = (page: SharedPage) => ({
  kind: page.kind,
  name: page.title,
  withOther: page.combo !== null && page.layout !== null,
  link: (withStats: boolean) => shareTarget(page, [], withStats ? mine : undefined),
  image: ({ withStats, ownScreenshot }: ImageOptions) =>
    pageShareImage(page, [], ownScreenshot ? sampleScreenshot(2560, 1440) : undefined, withStats ? mine : undefined),
})

/** Waits for the image: until then it cannot be copied. */
const drawn = (canvas: ReturnType<typeof within>) =>
  canvas.findByRole('img', { name: /the image that is copied/ }, { timeout: 5000 })

const meta = preview.meta({
  component: ShareDialog,
  args: {
    ...of(c1),
    stats: 'set',
    hasOwnScreenshot: false,
    onDownload: fn(),
    onClose: fn(),
  },
  beforeEach: () => {
    spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    spyOn(navigator.clipboard, 'write').mockResolvedValue()
  },
})

/** Screen 186: a ready-made combo with its layout. Copy link copies the address in the field. */
export const Combo = meta.story({
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole<HTMLInputElement>('textbox', { name: 'Link' })
    await waitFor(() => expect(field.value).toMatch(/#\/combo\/ninja-succession\/C1$/))
    await userEvent.click(canvas.getByRole('button', { name: 'Copy link' }))
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith(field.value)
    await expect(await canvas.findByRole('button', { name: 'Copied' })).toBeVisible()
    await expect(await canvas.findByRole('button', { name: 'Copy link' }, { timeout: 3000 })).toBeVisible()
  },
})

/** Copy image gives the clipboard a PNG, and only its own button says so. */
export const CopyImage = meta.story({
  play: async ({ canvas, userEvent }) => {
    await drawn(canvas)
    await userEvent.click(canvas.getByRole('button', { name: 'Copy image' }))
    await expect(await canvas.findByRole('button', { name: 'Copied' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Copy link' })).toBeVisible()
    const [[item]] = mocked(navigator.clipboard.write).mock.calls[0]
    const image = await item.getType('image/png')
    await expect((await createImageBitmap(image)).width).toBe(1600)
  },
})

/** Screen 187: the image is still being drawn. Its place is as high as the image. */
export const MakingTheImage = meta.story({ args: { draw: () => new Promise<Blob>(() => {}) } })

/** Screen 187: the browser refuses the image, which can be downloaded in its place. */
export const ImageRefused = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    mocked(navigator.clipboard.write).mockRejectedValue(new DOMException('', 'NotAllowedError'))
    await drawn(canvas)
    await userEvent.click(canvas.getByRole('button', { name: 'Copy image' }))
    await expect(await canvas.findByText('The image was not copied')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Download image' }))
    await waitFor(() => expect(args.onDownload).toHaveBeenCalledWith(expect.any(Blob)))
  },
})

/** Screen 187: the browser refuses the link. */
export const LinkRefused = meta.story({
  play: async ({ canvas, userEvent }) => {
    mocked(navigator.clipboard.writeText).mockRejectedValue(new DOMException('', 'NotAllowedError'))
    await userEvent.click(canvas.getByRole('button', { name: 'Copy link' }))
    await expect(await canvas.findByText('The link was not copied')).toBeVisible()
  },
})

/** Screen 188: the user's own screenshot, with a line that asks to look at it first, and back. */
export const OwnScreenshot = meta.story({
  args: { hasOwnScreenshot: true },
  play: async ({ canvas, userEvent }) => {
    const src = () => canvas.getByRole('img', { name: /the image that is copied/ }).getAttribute('src')
    await drawn(canvas)
    const before = src()
    await userEvent.click(canvas.getByRole('button', { name: 'Use my screenshot' }))
    await expect(canvas.getByText(/may show the chat or other players' names/)).toBeVisible()
    await waitFor(() => expect(src()).not.toBe(before), { timeout: 5000 })
    await userEvent.click(canvas.getByRole('button', { name: "Use the app's screenshot" }))
    await expect(canvas.getByText(/^Paste the link and the image/)).toBeVisible()
  },
})

/** Screens 186 and 188: the link and the image change with the switch, and nothing moves. */
export const WithMyStats = meta.story({
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole<HTMLInputElement>('textbox', { name: 'Link' })
    await waitFor(() => expect(field.value).toMatch(/#\/combo\//))
    await drawn(canvas)
    await document.fonts.ready
    const top = () => canvas.getByRole('button', { name: 'Copy image' }).getBoundingClientRect().top
    const was = top()
    const mySwitch = canvas.getByRole('switch', { name: 'Share with my stats' })
    await expect(mySwitch).not.toBeChecked()

    await userEvent.click(mySwitch)
    await waitFor(() => expect(field.value).toMatch(/#\/shared\/1\./))
    await expect(top()).toBe(was)

    await userEvent.click(mySwitch)
    await waitFor(() => expect(field.value).toMatch(/#\/combo\//))
  },
})

/** Screen 188: there is nothing to share yet. */
export const NoStatsSet = meta.story({ args: { stats: 'unset' } })

/** Screen 190: no picture, larger skills, and an image only as high as they need. */
export const NoLayout = meta.story({ args: of({ ...c1, layout: null }) })

/** A layout's page has no switch. Its name is cut in the image. */
export const LayoutWithNoCombo = meta.story({
  args: {
    ...of({
      ...places,
      title: 'My places for Hermesia Castle and Orbita, with every buff on the second row',
      combo: null,
    }),
    stats: undefined,
  },
})

export const Phone = meta.story({
  args: { hasOwnScreenshot: true },
  globals: { viewport: { value: 'phone' } },
})
