import type { CSSProperties } from 'react'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './LayoutMiniature.module.scss'

export type MiniatureSlot = {
  /** The slot's name, C1 to C20 or Q1 to Q20. */
  name: string
  skill: string
  /** The skill's icon. Without it the skill's code is drawn. */
  icon?: string
  /** The icon's top-left corner from the screen centre, px at UI scale 1.00. */
  dx: number
  dy: number
}

// The miniature shows the middle half of a 1920 x 1080 screen, as the layout
// view does (app-screens.md, "Details that come from the approved mocks"), so
// its view is 960 x 540 px around the screen centre. An icon is 50 px at UI
// scale 1.00 (app-screens.md, "Spacing and the grid"). A slot outside the
// view is cut off (app-screens.md, open questions).
const VIEW_WIDTH = 960
const VIEW_HEIGHT = 540
const ICON = 50

function place(slot: MiniatureSlot): CSSProperties {
  return {
    left: `${((slot.dx + VIEW_WIDTH / 2) / VIEW_WIDTH) * 100}%`,
    top: `${((slot.dy + VIEW_HEIGHT / 2) / VIEW_HEIGHT) * 100}%`,
    width: `${(ICON / VIEW_WIDTH) * 100}%`,
  }
}

export type LayoutMiniatureProps = {
  /** The layout's slots, or `null` when the combo has no layout. */
  slots: readonly MiniatureSlot[] | null
  /** What the picture shows, for screen readers, such as the layout's name. */
  label: string
}

/**
 * A small picture of a layout: its icons where they sit on a 16:9 screen,
 * on a flat background until a screenshot with no game UI exists. Says "No
 * layout assigned" when there is no layout. Used on cards; the combo page
 * shows the full layout.
 */
export function LayoutMiniature({ slots, label }: LayoutMiniatureProps) {
  if (!slots) {
    return (
      <div className={styles.miniature}>
        <span className={styles.none}>No layout assigned</span>
      </div>
    )
  }
  return (
    <div className={styles.miniature} role="img" aria-label={label}>
      {slots.map((slot) => (
        <span key={slot.name} className={styles.slot} style={place(slot)}>
          <SkillIcon code={slot.skill} src={slot.icon} size="fill" />
        </span>
      ))}
    </div>
  )
}
