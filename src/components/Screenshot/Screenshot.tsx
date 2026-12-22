import { useContext } from 'react'
import type { MiniatureView } from '../LayoutMiniature/LayoutMiniature.tsx'
import { ScreenshotContext } from './screenshotContext.ts'
import styles from './Screenshot.module.scss'

export type ScreenshotProps = {
  /** The part of the screen shown, as the layout over it. */
  view: MiniatureView
  /** On a card: the smaller copy. */
  small?: boolean
}

/**
 * The screenshot behind a layout, centred on the screen centre in its own
 * resolution, and black past its edge. It draws nothing when the app has
 * none. Only `LayoutView` and `LayoutMiniature` use it, as their first child.
 */
export function Screenshot({ view, small = false }: ScreenshotProps) {
  const picture = useContext(ScreenshotContext)
  if (!picture) return null
  const { width, height } = picture
  return (
    <span className={styles.screenshot} aria-hidden="true">
      <img
        className={styles.picture}
        src={small ? picture.smallUrl : picture.url}
        alt=""
        draggable={false}
        style={{
          left: `${((-width / 2 - view.x) / view.width) * 100}%`,
          top: `${((-height / 2 - view.y) / view.height) * 100}%`,
          width: `${(width / view.width) * 100}%`,
          height: `${(height / view.height) * 100}%`,
        }}
      />
    </span>
  )
}
