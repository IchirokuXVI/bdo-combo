import type { CSSProperties } from 'react'
import { Screenshot } from '../Screenshot/Screenshot.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './LayoutMiniature.module.scss'

export type MiniatureSlot = {
  /** The slot's name, C1 to C20 or Q1 to Q20. */
  name: string
  /** None: a slot with no skill yet. */
  skill?: string
  /** The skill's icon. Without it the skill's code is drawn. */
  icon?: string
  /** The icon's top-left corner from the screen centre, px at UI scale 1.00. */
  dx: number
  dy: number
}

/** The part of the screen shown: top-left corner from the screen centre, and size, in px. 16:9. */
export type MiniatureView = { x: number; y: number; width: number; height: number }

// A slot is 50 px at UI scale 1.00 (app-screens.md, "Spacing and the grid").
const ICON = 50

function place(slot: MiniatureSlot, view: MiniatureView): CSSProperties {
  return {
    left: `${((slot.dx - view.x) / view.width) * 100}%`,
    top: `${((slot.dy - view.y) / view.height) * 100}%`,
    width: `${(ICON / view.width) * 100}%`,
  }
}

export type MiniatureLayout = {
  slots: readonly MiniatureSlot[]
  view: MiniatureView
}

export type LayoutMiniatureProps = {
  /**
   * The slots to draw and the part of the screen to show, or `null` when the
   * combo has no layout. Which part is the data's choice (app-screens.md).
   */
  layout: MiniatureLayout | null
  /** What the picture shows, for screen readers, such as the layout's name. */
  label: string
  /** The name of one slot to mark, as on the map of the skill dialog. */
  marked?: string
}

/**
 * A small picture of a layout: its icons where they sit in a 16:9 part of
 * the screen, on the app's screenshot or a flat background. Draws the slots and the view it is given. Says "No
 * layout assigned" when there is no layout. Used on cards; the combo page
 * shows the full layout.
 */
export function LayoutMiniature({ layout, label, marked }: LayoutMiniatureProps) {
  if (!layout) {
    return (
      <div className={styles.miniature}>
        <span className={styles.none}>No layout assigned</span>
      </div>
    )
  }
  return (
    <div className={styles.miniature} role="img" aria-label={label}>
      <Screenshot view={layout.view} small />
      {layout.slots.map((slot) => (
        <span
          key={slot.name}
          className={[
            styles.slot,
            !slot.skill && styles.empty,
            slot.name === marked && styles.marked,
          ]
            .filter(Boolean)
            .join(' ')}
          style={place(slot, layout.view)}
        >
          {slot.skill && (
            // The game draws the icon at 40 px in the middle of its 50 px slot.
            <span className={styles.art}>
              <SkillIcon code={slot.skill} src={slot.icon} size="fill" />
            </span>
          )}
        </span>
      ))}
    </div>
  )
}
