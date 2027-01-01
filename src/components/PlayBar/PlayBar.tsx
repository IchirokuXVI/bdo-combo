import {
  CornersOutIcon,
  DotsThreeVerticalIcon,
  HandIcon,
  LockSimpleIcon,
  LockSimpleOpenIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  SelectionIcon,
} from '@phosphor-icons/react'
import { useId } from 'react'
import { seconds } from '../../data/format.ts'
import { SLOTS_OF_EACH_KIND, type SlotKind } from '../../data/layoutEditing.ts'
import { Button } from '../Button/Button.tsx'
import type { Dragging, Spacing } from '../LayoutView/LayoutView.tsx'
import { Menu } from '../Menu/Menu.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { StableLabel } from '../StableLabel/StableLabel.tsx'
import { Stepper } from '../Stepper/Stepper.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'
import { SPEEDS } from './usePlayClock.ts'
import { ViewButtons } from './ViewButtons.tsx'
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
  /** Whether the picture shows the text of each skill. Also on the full screen. */
  texts: boolean
  onTextsChange: (texts: boolean) => void
  /** Back to the view that shows every slot. */
  onResetView: () => void
  /** To the view that shows the whole screen (decision 0046). */
  onShowWholeScreen: () => void
  onFullScreen: () => void
  /** Whether moved and new slots go on the grid. It can be changed while unlocked. */
  snap: boolean
  onSnapChange: (snap: boolean) => void
  /** Unlocks or locks it. None: "not available". */
  onUnlockedChange?: (unlocked: boolean) => void
  /** While the layout is unlocked. */
  editing?: BarEditing
  onChangeScreenshot: () => void
  /** None: there is no screenshot to remove. */
  onRemoveScreenshot?: () => void
}

export type BarEditing = {
  /** How many slots of each kind are on the layout. */
  placed: Readonly<Record<SlotKind, number>>
  /** The kinds with no free slot left: also one that is not on the layout may have a skill. */
  full?: readonly SlotKind[]
  /** The kind being dragged onto the layout now. */
  adding?: SlotKind
  /** The user pressed the button of a kind, to drag a new slot from it. */
  onAdd: (kind: SlotKind) => void
  /** What a drag over an empty part of the layout does. */
  dragging: Dragging
  onDraggingChange: (dragging: Dragging) => void
  /** How many slots are selected. */
  selected: number
}

export type PlayBarProps = {
  /** None for a layout with no combo: no play controls. */
  play?: PlayControls
  /** None for a combo with no layout: no layout controls. */
  layout?: LayoutControls
  /**
   * The full screen's bar (mocks 23 and 26): play, position, speed, now,
   * Show skill inputs, the two view buttons and Close; no spacing, Unlock or
   * options.
   */
  onClose?: () => void
}

const ADD: readonly { kind: SlotKind; label: string; name: string }[] = [
  { kind: 'cd', label: 'Cooldown slot', name: 'Add a cooldown slot' },
  { kind: 'qs', label: 'Quick slot', name: 'Add a quick slot' },
]

const DRAGGING = [
  { dragging: 'view', name: 'Move the view', icon: <HandIcon weight="bold" /> },
  { dragging: 'select', name: 'Select slots', icon: <SelectionIcon weight="bold" /> },
] as const

/** What a drag over an empty part of the layout does, left of the view buttons (screen 214). */
function DraggingButtons({ dragging, onDraggingChange }: BarEditing) {
  return (
    <span className={styles.joined} role="group" aria-label="Dragging an empty part">
      {DRAGGING.map((one) => (
        <Button
          key={one.dragging}
          kind="other"
          pressed={one.dragging === dragging}
          aria-label={one.name}
          title={one.name}
          onClick={() => onDraggingChange(one.dragging)}
        >
          {one.icon}
        </Button>
      ))}
    </span>
  )
}

/** What to do now, in two sentences. Each has the room of its longest text, so no button moves. */
const HELP = {
  view: ['Drag a new slot onto the layout.', 'Drag an icon to move it.'],
  select: ['Drag over slots to select them.', 'Hold Ctrl or Shift to add more.'],
  several: 'Drag one to move them all.',
} as const

/** The buttons a new slot is dragged from (mocks 19 and 29), and what to do. */
function AddSlots({ placed, full = [], adding, onAdd, dragging, selected }: BarEditing) {
  const count = selected > 1 ? `${selected} slots selected.` : undefined
  const [first, second] = count ? [count, HELP.several] : HELP[dragging]
  return (
    <>
      {ADD.map(({ kind, label, name }) => {
        const count = `${placed[kind]} of ${SLOTS_OF_EACH_KIND}`
        const content = (
          <>
            <PlusIcon weight="bold" />
            {label}{' '}
            <span className={styles.count}>{count}</span>
          </>
        )
        return (
          <span key={kind} className={styles.add}>
            {placed[kind] < SLOTS_OF_EACH_KIND && !full.includes(kind) ? (
              <Button
                kind="other"
                pressed={adding === kind}
                aria-label={`${name}, ${count} used`}
                onPointerDown={(event) => {
                  if (event.button === 0) onAdd(kind)
                }}
              >
                {content}
              </Button>
            ) : (
              <Button kind="unavailable" aria-label={`${name}, ${count} used`}>
                {content}
              </Button>
            )}
          </span>
        )
      })}
      <p className={styles.help}>
        <StableLabel
          text
          options={[HELP.view[0], HELP.select[0], ...(count ? [count] : [])]}
          value={first}
        />{' '}
        <StableLabel text options={[HELP.view[1], HELP.select[1], HELP.several]} value={second} />
      </p>
      <span role="status" className={styles.readerOnly}>
        {count}
      </span>
    </>
  )
}

function speedLabel(speed: number) {
  return `${speed}x`
}

/**
 * The one bar of controls under the layout (design standard, rule 3): play
 * or pause, position, speed, Rows and Columns spacing, the skill being
 * pressed and the next one, Show the whole screen and Show every slot,
 * Unlock or Lock, Full screen and the layout options. While the layout is unlocked, the buttons that add slots
 * are in place of the skills, two buttons choose what a drag over an empty part
 * does, and the buttons at the end stay where they are.
 * Given `onClose`, the full screen's bar.
 * It keeps no state: the page owns the clock and the layout's settings.
 */
export function PlayBar({ play, layout, onClose }: PlayBarProps) {
  const sliderId = useId()
  const fullScreen = onClose !== undefined
  const playable = play?.duration !== undefined
  const editing = fullScreen ? undefined : layout?.editing

  const spacing = layout && !fullScreen && (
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
          {spacing}
        </div>
      )}
      <div className={`${styles.row} ${play ? styles.withSkills : ''}`}>
        <div className={styles.start}>
          {play?.now && !editing && (
            <span className={styles.now} aria-live={play.playing ? 'off' : 'polite'}>
              <span>
                <span className={styles.quiet}>Now</span> <strong>{play.now.name}</strong>
                {play.now.press && `, press ${play.now.press}`}
              </span>
            </span>
          )}
          {play?.next && !fullScreen && !editing && (
            <span className={styles.next}>
              <span>
                <span className={styles.quiet}>Next</span> {play.next.name}
              </span>
            </span>
          )}
          {!play && spacing}
          {editing && (
            <div className={styles.adding}>
              <AddSlots {...editing} />
            </div>
          )}
        </div>
        <span className={styles.end}>
          {layout && fullScreen && (
            <Toggle
              label="Show skill inputs"
              checked={layout.texts}
              onChange={layout.onTextsChange}
            />
          )}
          {editing && <DraggingButtons {...editing} />}
          {layout && (
            <ViewButtons
              onShowWholeScreen={layout.onShowWholeScreen}
              onShowEverySlot={layout.onResetView}
            />
          )}
          {fullScreen ? (
            <Button kind="other" onClick={onClose}>
              Close
            </Button>
          ) : (
            layout && (
              <>
                {layout.onUnlockedChange ? (
                  <Button
                    kind="other"
                    pressed={editing !== undefined}
                    onClick={() => layout.onUnlockedChange?.(!editing)}
                  >
                    {editing ? <LockSimpleOpenIcon weight="bold" /> : <LockSimpleIcon weight="bold" />}
                    <StableLabel options={['Unlock', 'Lock']} value={editing ? 'Lock' : 'Unlock'} />
                  </Button>
                ) : (
                  <Button kind="unavailable">
                    <LockSimpleIcon weight="bold" />
                    Unlock
                  </Button>
                )}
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
                    {
                      kind: 'toggle',
                      label: 'Show skill inputs',
                      checked: layout.texts,
                      onChange: layout.onTextsChange,
                    },
                    {
                      kind: 'toggle',
                      label: 'Snap to grid',
                      checked: layout.snap,
                      onChange: layout.onSnapChange,
                      // It changes only how slots are dropped.
                      unavailable: !editing,
                    },
                    {
                      kind: 'action',
                      label: 'Change the screenshot',
                      onSelect: layout.onChangeScreenshot,
                    },
                    {
                      kind: 'action',
                      label: 'Remove the screenshot',
                      onSelect: layout.onRemoveScreenshot,
                      unavailable: !layout.onRemoveScreenshot,
                    },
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
