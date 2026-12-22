// The screenshots the app comes with, bundled by Vite from where the
// research keeps them, and which one fits a screen (decision 0017;
// app-screens.md, "The screenshot"). What a screenshot may show: decision
// 0043. No component.
const files = import.meta.glob<string>(
  '../../docs/research/ui-layout/screenshots/*.webp',
  { eager: true, import: 'default', query: '?url' },
)

export type ScreenSize = { width: number; height: number }

/** One screenshot of the app, taken at this resolution. */
export type AppScreenshot = ScreenSize & {
  /** Its resolution, as in its file's name: `3440x1440`. */
  id: string
  url: string
  /** The copy for the cards, half as wide. */
  smallUrl: string
}

function fromFiles(): AppScreenshot[] {
  const found: AppScreenshot[] = []
  for (const [path, url] of Object.entries(files)) {
    const size = /\/((\d+)x(\d+))\.webp$/.exec(path)
    if (!size) continue
    const smallUrl = files[path.replace(/\.webp$/, '-small.webp')] ?? url
    found.push({ id: size[1], width: Number(size[2]), height: Number(size[3]), url, smallUrl })
  }
  // The biggest first, as the dialog lists them.
  return found.sort((a, b) => b.width * b.height - a.width * a.height)
}

export const APP_SCREENSHOTS: readonly AppScreenshot[] = fromFiles()

/** "3440 x 1440". */
export const sizeText = ({ width, height }: ScreenSize) => `${width} x ${height}`

/** Halfway between 16:9 and 21:9: a screen is the shape it is nearer to. */
const BETWEEN = (16 / 9 + 21 / 9) / 2

/** The shape the app has screenshots for that a screen is nearest to (decision 0017, point 3). */
export const shapeOf = ({ width, height }: ScreenSize): '16:9' | '21:9' =>
  width / height < BETWEEN ? '16:9' : '21:9'

/**
 * The screenshot for a screen: the one of its resolution; else the nearest
 * shape first, then the smallest that is at least as big as the screen, else
 * the biggest. None when there is no screenshot at all.
 */
export function bestScreenshot<Shot extends ScreenSize>(
  shots: readonly Shot[],
  screen: ScreenSize,
): Shot | undefined {
  const exact = shots.find((one) => one.width === screen.width && one.height === screen.height)
  if (exact) return exact
  const sameShape = shots.filter((one) => shapeOf(one) === shapeOf(screen))
  const bySize = (sameShape.length > 0 ? sameShape : [...shots]).sort(
    (a, b) => a.width * a.height - b.width * b.height,
  )
  return (
    bySize.find((one) => one.width >= screen.width && one.height >= screen.height) ?? bySize.at(-1)
  )
}

/**
 * The size a screenshot is drawn at for a screen it was not taken on: scaled
 * to the screen, whole, so a screen of another shape gets black bars.
 */
export function fittedSize(shot: ScreenSize, screen: ScreenSize): ScreenSize {
  const scale = Math.min(screen.width / shot.width, screen.height / shot.height)
  return { width: Math.round(shot.width * scale), height: Math.round(shot.height * scale) }
}

/** The user's screen in its own pixels. */
export const userScreen = (): ScreenSize => ({
  width: Math.round(window.screen.width * window.devicePixelRatio),
  height: Math.round(window.screen.height * window.devicePixelRatio),
})
