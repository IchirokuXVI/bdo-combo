import {
  ArrowsInIcon,
  CornersOutIcon,
  DotsThreeVerticalIcon,
  LockSimpleIcon,
  PauseIcon,
  PlayIcon,
} from '@phosphor-icons/react'
import { useId } from 'react'
import { seconds } from '../../data/format.ts'
import { Button } from '../Button/Button.tsx'
import type { Spacing } from '../LayoutView/LayoutView.tsx'
import { Menu } from '../Menu/Menu.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { Stepper } from '../Stepper/Stepper.tsx'
import { SPEEDS } from './usePlayClock.ts'
import styles from './PlayBar.module.scss'

/** What playing a combo needs. */
export type PlayControls = {
  /** Seconds; none for a combo with no times, which cannot be played. */
  duration?: number
  time: number
  playing: boolean
  speed: number
  onPlay: () => void
  onPause: () => void
  onSeek: (time: number) => void
  onSpeedChange: (speed: number) => void
  /** The skill being pressed and how. */
  now?: { name: string; press?: string }
  next?: { name: string }
}

/** What the layout's controls need. */
export type LayoutControls = {
  spacing: Spacing
  onSpacingChange: (spacing: Spacing) => void
  grid: boolean
  onGridChange: (grid: boolean) => void
  /** Back to the view that shows every slot. */
  onResetView: () => void
  onFullScreen: () => void
}

export type PlayBarProps = {
  /** None for a layout with no combo: no play controls. */
  play?: PlayControls
  /** None for a combo with no layout: no layout controls. */
  layout?: LayoutControls
  /**
   * The full screen's bar (mocks 23 and 26): play, position, speed, now,
   * reset view and Close; no spacing, Unlock or options.
   */
  onClose?: () => void
}

function speedLabel(speed: number) {
  return `${speed}x`
}

/**
 * The one bar of controls under the layout (design standard, rule 3): play
 * or pause, position, speed, Rows and Columns spacing, the skill being
 * pressed and the next one, reset view, Unlock (not available yet), Full
 * screen and the layout options. Given `onClose`, the full screen's bar.
 * It keeps no state: the page owns the clock and the layout's settings.
 */
export function PlayBar({ play, layout, onClose }: PlayBarProps) {
  const sliderId = useId()
  const fullScreen = onClose !== undefined
  const playable = play?.duration !== undefined

  const resetView = layout && (
    <Button kind="other" aria-label="Show every slot" title="Show every slot" onClick={layout.onResetView}>
      <ArrowsInIcon weight="bold" />
    </Button>
  )

  return (
    <div className={`${styles.bar} ${fullScreen ? styles.fullScreen : ''}`}>
      {play && (
        <div className={styles.row}>
          <span className={styles.playButton}>
            {!playable ? (
              <Button kind="unavailable">
                <PlayIcon weight="fill" />
                Play
              </Button>
            ) : play.playing ? (
              <Button kind="other" onClick={play.onPause}>
                <PauseIcon weight="fill" />
                Pause
              </Button>
            ) : (
              <Button kind="other" onClick={play.onPlay}>
                <PlayIcon weight="fill" />
                Play
              </Button>
            )}
          </span>
          {playable ? (
            <span className={styles.position}>
              <label htmlFor={sliderId} className={styles.readerOnly}>
                Position in the combo
              </label>
              <input
                id={sliderId}
                type="range"
                className={styles.slider}
                min={0}
                max={play.duration}
                step={0.01}
                value={play.time}
                aria-valuetext={`${seconds(play.time)} of ${seconds(play.duration!)}`}
                onChange={(event) => play.onSeek(Number(event.target.value))}
              />
              <span className={styles.time}>
                {play.time.toFixed(2)} / {seconds(play.duration!)}
              </span>
            </span>
          ) : (
            <span className={styles.message}>No timings for this combo yet</span>
          )}
          {playable && (
            <SelectField
              label="Speed"
              options={SPEEDS.map((speed) => ({ value: String(speed), label: speedLabel(speed) }))}
              value={String(play.speed)}
              onChange={(value) => play.onSpeedChange(Number(value))}
            />
          )}
          {layout && !fullScreen && (
            <>
              <Stepper
                label="Rows"
                what="space between rows"
                value={layout.spacing.rows}
                onChange={(rows) => layout.onSpacingChange({ ...layout.spacing, rows })}
              />
              <Stepper
                label="Columns"
                what="space between columns"
                value={layout.spacing.columns}
                onChange={(columns) => layout.onSpacingChange({ ...layout.spacing, columns })}
              />
            </>
          )}
        </div>
      )}
      <div className={styles.row}>
        {play?.now && (
          <span className={styles.now} aria-live={play.playing ? 'off' : 'polite'}>
            <span>
              <span className={styles.quiet}>Now</span> <strong>{play.now.name}</strong>
              {play.now.press && `, press ${play.now.press}`}
            </span>
          </span>
        )}
        {play?.next && !fullScreen && (
          <span className={styles.next}>
            <span>
              <span className={styles.quiet}>Next</span> {play.next.name}
            </span>
          </span>
        )}
        {!play && layout && (
          <>
            <Stepper
              label="Rows"
              what="space between rows"
              value={layout.spacing.rows}
              onChange={(rows) => layout.onSpacingChange({ ...layout.spacing, rows })}
            />
            <Stepper
              label="Columns"
              what="space between columns"
              value={layout.spacing.columns}
              onChange={(columns) => layout.onSpacingChange({ ...layout.spacing, columns })}
            />
          </>
        )}
        <span className={styles.end}>
          {resetView}
          {fullScreen ? (
            <Button kind="other" onClick={onClose}>
              Close
            </Button>
          ) : (
            layout && (
              <>
                <Button kind="unavailable">
                  <LockSimpleIcon weight="bold" />
                  Unlock
                </Button>
                <Button kind="other" onClick={layout.onFullScreen}>
                  <CornersOutIcon weight="bold" />
                  Full screen
                </Button>
                <Menu
                  label="Layout options"
                  button={<DotsThreeVerticalIcon weight="bold" />}
                  items={[
                    {
                      kind: 'toggle',
                      label: 'View grid',
                      checked: layout.grid,
                      onChange: layout.onGridChange,
                    },
                    { kind: 'toggle', label: 'Snap to grid', checked: true, unavailable: true },
                    { kind: 'action', label: 'Change the screenshot', unavailable: true },
                    { kind: 'action', label: 'Remove the screenshot', unavailable: true },
                  ]}
                />
              </>
            )
          )}
        </span>
      </div>
    </div>
  )
}
