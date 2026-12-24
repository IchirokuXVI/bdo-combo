import { useState, type ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import { FullScreen } from '../FullScreen/FullScreen.tsx'
import { onPhone, TEXT_ROWS } from '../FullScreen/fullScreenRules.ts'
import {
  LayoutView,
  type LayoutViewView,
  type Spacing,
  type ViewSlot,
} from '../LayoutView/LayoutView.tsx'
import { ViewButtons } from '../PlayBar/ViewButtons.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'
import styles from './LayoutFullScreen.module.scss'

export type LayoutFullScreenProps = {
  /** The layout's name. */
  name: string
  /** The quiet text after it, such as "In the game, 31 slots". */
  details: string
  slots: readonly ViewSlot[]
  /** The spacing the layout remembers. Default 0% and 0%. */
  spacing?: Spacing
  /**
   * A layout from the game: it opens showing every slot, with the notes the
   * user wrote there. Any other opens on the whole screen, except on a phone,
   * and has the switch "Show skill inputs".
   */
  fromGame?: boolean
  /** A `SelectField` before the view buttons, such as "Show the skills of". */
  field?: ReactNode
  onClose: () => void
}

/**
 * A layout over the whole window with nothing to play, opened from its card or
 * from the Library's "In the game" (mock 82, decision 0054). Pointing at a
 * slot says what it holds. The combo and layout page has a `FullScreen` with
 * the play controls instead.
 */
export function LayoutFullScreen({
  name,
  details,
  slots,
  spacing = { rows: 0, columns: 0 },
  fromGame = false,
  field,
  onClose,
}: LayoutFullScreenProps) {
  const [view, setView] = useState<LayoutViewView>(() =>
    fromGame || onPhone() ? null : 'whole screen',
  )
  const [texts, setTexts] = useState(false)
  // The texts get room between the rows, as on the layout's page.
  const spaced = texts ? { ...spacing, rows: Math.max(spacing.rows, TEXT_ROWS) } : spacing

  return (
    <FullScreen
      label={`${name}, full screen`}
      onClose={onClose}
      view={
        <LayoutView
          label={name}
          slots={slots}
          spacing={spaced}
          texts={fromGame || texts}
          details
          view={view}
          fill
          onViewChange={setView}
        />
      }
      bar={
        <div className={styles.bar}>
          <p className={styles.name}>
            <strong>{name}</strong> <span className={styles.quiet}>{details}</span>
          </p>
          <div className={styles.controls}>
            {field}
            {!fromGame && <Toggle label="Show skill inputs" checked={texts} onChange={setTexts} />}
            <span className={styles.buttons}>
              <ViewButtons
                onShowWholeScreen={() => setView('whole screen')}
                onShowEverySlot={() => setView(null)}
              />
              <Button kind="other" onClick={onClose}>
                Close
              </Button>
            </span>
          </div>
        </div>
      }
    />
  )
}
