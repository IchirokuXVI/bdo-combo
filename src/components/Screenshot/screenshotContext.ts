import { createContext } from 'react'

/** The picture behind every layout. */
export type ScreenshotPicture = {
  url: string
  /** A smaller copy, for the cards. */
  smallUrl: string
  /** The size of the full picture, px. */
  width: number
  height: number
}

/**
 * One choice for the whole app (app-screens.md), so it does not go through
 * every page: `App` gives it, `Screenshot` draws it. None: a flat background.
 */
export const ScreenshotContext = createContext<ScreenshotPicture | undefined>(undefined)
