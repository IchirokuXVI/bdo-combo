// The picture behind every layout: one choice for the whole app, kept in the
// browser (decision 0032, point 9; app-screens.md, "The screenshot"). The
// choice is in local storage, the user's image in IndexedDB. They are not
// records: export and the game's folder leave them out.
import { useSyncExternalStore } from 'react'
import type { ScreenshotPicture } from '../components/Screenshot/screenshotContext.ts'
import type {
  ScreenshotChoice,
  ScreenshotRefusal,
} from '../components/ScreenshotDialog/ScreenshotDialog.tsx'
import {
  APP_SCREENSHOTS,
  bestScreenshot,
  fittedSize,
  userScreen,
  type AppScreenshot,
  type ScreenSize,
} from './appScreenshots.ts'
import { forget, recall, rememberOrFail } from './remembered.ts'

/** Local storage: `none`, `own <image id>`, `app <resolution>`, or no entry for Automatic. */
const KEY = 'bdo-combo:screenshot'
const appId = (choice: string | null) => /^app (\d+x\d+)$/.exec(choice ?? '')?.[1]
/** IndexedDB: `screenshot <image id>`. */
const imageName = (id: string) => `screenshot ${id}`
const ownId = (choice: string | null) => /^own (.+)$/.exec(choice ?? '')?.[1]

/** The copy for the cards is half as wide: a card shows at least 960 px on about 400. */
const SMALL = 0.5

type OwnImage = { full: Blob; small: Blob; width: number; height: number }

export type ScreenshotState = {
  choice: ScreenshotChoice
  /** The resolution picked, with `other`: `3440x1440`. */
  resolution?: string
  picture?: ScreenshotPicture
}

const pictureOf = ({ url, smallUrl }: AppScreenshot, size: ScreenSize): ScreenshotPicture => ({
  url,
  smallUrl,
  ...size,
})

/** The app's best screenshot for a screen, scaled to it; none while the app has none. */
function automaticPicture(screen = userScreen()): ScreenshotPicture | undefined {
  const best = bestScreenshot(APP_SCREENSHOTS, screen)
  return best && pictureOf(best, fittedSize(best, screen))
}

/**
 * The app's screenshot in the image Share copies: the automatic one, whatever
 * the user chose. A phone's screen is no game screen: it takes that of 1920 x 1080.
 */
export function sharePicture(): ScreenshotPicture | undefined {
  const screen = userScreen()
  const isGame = screen.width > screen.height && screen.height >= 720
  return automaticPicture(isGame ? screen : { width: 1920, height: 1080 })
}

let state: ScreenshotState = { choice: 'automatic' }
const listeners = new Set<() => void>()
// Counts the reads, so a slow one does not undo a later one.
let reads = 0

function change(next: ScreenshotState) {
  const old = state.picture
  state = next
  for (const listener of listeners) listener()
  // Only the user's own image is the browser's to give back.
  if (old?.url.startsWith('blob:') && old.url !== next.picture?.url) {
    URL.revokeObjectURL(old.url)
    URL.revokeObjectURL(old.smallUrl)
  }
}

function readChoice(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

async function load() {
  const read = ++reads
  const choice = readChoice()
  const id = ownId(choice)
  const image = id ? await recall<OwnImage>(imageName(id)) : undefined
  if (read !== reads) return
  if (!image) {
    if (choice === 'none') return change({ choice: 'none' })
    // Picked by its resolution: shown in its own, 1 px for 1 px.
    const picked = APP_SCREENSHOTS.find((one) => one.id === appId(choice))
    if (picked) {
      return change({ choice: 'other', resolution: picked.id, picture: pictureOf(picked, picked) })
    }
    // An image the browser lost, or a screenshot the app no longer has, counts as Automatic.
    return change({ choice: 'automatic', picture: automaticPicture() })
  }
  const { full, small, width, height } = image
  change({
    choice: 'own',
    picture: {
      url: URL.createObjectURL(full),
      smallUrl: URL.createObjectURL(small),
      width,
      height,
    },
  })
}

let started = false

/** Reads the choice, and follows the ones made in another tab. */
export function startScreenshot() {
  if (started) return
  started = true
  window.addEventListener('storage', ({ key }) => {
    if (key === null || key === KEY) void load()
  })
  void load()
}

/** The image and its smaller copy, or nothing when it is not a picture. */
async function readImage(file: File): Promise<OwnImage | undefined> {
  try {
    const bitmap = await createImageBitmap(file)
    const { width, height } = bitmap
    const canvas = new OffscreenCanvas(
      Math.max(1, Math.round(width * SMALL)),
      Math.max(1, Math.round(height * SMALL)),
    )
    const context = canvas.getContext('2d')!
    context.imageSmoothingQuality = 'high'
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const small = await canvas.convertToBlob({ type: 'image/webp', quality: 0.8 })
    return { full: file, small, width, height }
  } catch {
    return undefined
  }
}

const refusalOf = (error: unknown): ScreenshotRefusal =>
  (error as Error | null)?.name === 'QuotaExceededError' ? 'full' : 'off'

/**
 * Uses a choice, one of the app's screenshots by its resolution, or the
 * user's image. Returns why it could not: then nothing has changed.
 */
export async function chooseScreenshot(
  use: 'automatic' | 'none' | { resolution: string } | File,
): Promise<ScreenshotRefusal | undefined> {
  const before = ownId(readChoice())
  let id: string | undefined
  try {
    if (use instanceof File) {
      const image = await readImage(use)
      if (!image) return 'not a picture'
      id = crypto.randomUUID()
      await rememberOrFail(imageName(id), image)
      localStorage.setItem(KEY, `own ${id}`)
    } else if (use === 'none') {
      localStorage.setItem(KEY, 'none')
    } else if (typeof use === 'object') {
      localStorage.setItem(KEY, `app ${use.resolution}`)
    } else {
      localStorage.removeItem(KEY)
    }
  } catch (error) {
    if (id) await forget(imageName(id))
    return refusalOf(error)
  }
  await load()
  // Only once the new choice is kept.
  if (before) await forget(imageName(before))
  return undefined
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export function useScreenshot(): ScreenshotState {
  return useSyncExternalStore(subscribe, () => state)
}
