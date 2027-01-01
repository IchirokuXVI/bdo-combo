import { useState } from 'react'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { comboPageData, playAt } from '../../data/comboPage.ts'
import type { Spacing } from '../LayoutView/LayoutView.tsx'
import { PlayBar, type BarEditing, type LayoutControls, type PlayControls } from './PlayBar.tsx'
import { usePlayClock } from './usePlayClock.ts'

// C1's real steps (combos.json, worked out by the app).
const c1 = comboPageData('ninja-succession', 'C1')!.combo!
const b1 = comboPageData('ninja-succession', 'B1')!.combo!
const duration = c1.figures.duration!

/** Now and Next at a time, as the page gives them. */
function nowAndNext(steps: typeof c1.steps, time: number) {
  const { current, next } = playAt(steps, time)
  const now = current !== undefined ? steps[current] : undefined
  return {
    now: now && { name: now.name, press: now.press },
    next: next !== undefined ? { name: steps[next].name } : undefined,
  }
}

const play = (time: number, playing = false): PlayControls => ({
  duration,
  time,
  playing,
  speed: 1,
  onPlay: fn(),
  onPause: fn(),
  onSeek: fn(),
  onSpeedChange: fn(),
  ...nowAndNext(c1.steps, time),
})

const layout: LayoutControls = {
  spacing: { rows: 0, columns: 0 },
  onSpacingChange: fn(),
  grid: false,
  onGridChange: fn(),
  texts: false,
  onTextsChange: fn(),
  snap: true,
  onSnapChange: fn(),
  onResetView: fn(),
  onShowWholeScreen: fn(),
  onFullScreen: fn(),
  onUnlockedChange: fn(),
  onChangeScreenshot: fn(),
}

const editing: BarEditing = {
  placed: { cd: 18, qs: 13 },
  onAdd: fn(),
  dragging: 'view',
  onDraggingChange: fn(),
  selected: 0,
}

const meta = preview.meta({
  component: PlayBar,
  args: { play: play(0), layout },
})

export const Stopped = meta.story()

/** The two view buttons, left of Unlock: the whole screen, then every slot (decision 0046, point 2). */
export const ViewButtons = meta.story({
  name: 'View buttons',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show the whole screen' }))
    await expect(layout.onShowWholeScreen).toHaveBeenCalledOnce()
    await expect(layout.onResetView).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Show every slot' }))
    await expect(layout.onResetView).toHaveBeenCalledOnce()
  },
})

/** Mock 2 at 2.40 s: Heart Aiming, then Evasive Shuriken Malice. */
export const Playing = meta.story({ args: { play: play(2.4, true) } })

/** A community combo has its timings off: it cannot be played, and Now and Next show its first two skills. */
export const NoTimes = meta.story({
  name: 'No times',
  args: {
    play: {
      ...play(0),
      duration: undefined,
      ...nowAndNext(b1.steps, 0),
    },
  },
})

/** The freestyle layout has no combo: the layout's controls only. */
export const NoCombo = meta.story({ name: 'No combo', args: { play: undefined } })

/** Mock 23's bar: no spacing, Unlock or options, and Close. Mock 53: the skill inputs. */
export const FullScreen = meta.story({
  name: 'Full screen',
  args: { play: play(2.4, true), onClose: fn() },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch', { name: 'Show skill inputs' }))
    await expect(layout.onTextsChange).toHaveBeenCalledWith(true)
  },
})

/** Mock 19: the buttons that add slots take the place of Now and Next. */
export const Unlocked = meta.story({ args: { layout: { ...layout, editing } } })

/** Mock 29: a cooldown slot is being dragged from its button. */
export const AddingASlot = meta.story({
  name: 'Adding a slot',
  args: { layout: { ...layout, editing: { ...editing, adding: 'cd' } } },
})

/** Every cooldown slot is on the layout, and it has no combo. */
export const NoSlotLeft = meta.story({
  name: 'No cooldown slot left',
  args: {
    play: undefined,
    layout: { ...layout, editing: { ...editing, placed: { cd: 20, qs: 13 } } },
  },
})

/** Screens 212 and 213: what to do with the selected slots. */
export const SeveralSlotsSelected = meta.story({
  name: 'Several slots selected',
  args: { layout: { ...layout, editing: { ...editing, dragging: 'select', selected: 11 } } },
})

// Locks and unlocks, and keeps what a drag does, as the page does.
function WithLock({ combo = true, start = false }: { combo?: boolean; start?: boolean }) {
  const [unlocked, setUnlocked] = useState(start)
  const [dragging, setDragging] = useState(editing.dragging)
  return (
    <PlayBar
      play={combo ? play(0) : undefined}
      layout={{
        ...layout,
        onUnlockedChange: setUnlocked,
        editing: unlocked ? { ...editing, dragging, onDraggingChange: setDragging } : undefined,
      }}
    />
  )
}

/** Snap to grid can be changed only while the layout is unlocked. */
export const UnlockAndLock = meta.story({
  name: 'Unlock and lock',
  render: () => <WithLock />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Unlock' }))
    await expect(
      canvas.getByRole('button', { name: 'Add a cooldown slot, 18 of 20 used' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Layout options' }))
    await expect(canvas.getByRole('switch', { name: 'Snap to grid' })).toBeEnabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Lock' }))
    await expect(canvas.queryByRole('button', { name: /^Add a cooldown slot/ })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Layout options' }))
    await expect(canvas.getByRole('switch', { name: 'Snap to grid' })).toBeDisabled()
  },
})

/** Screen 214: two buttons choose what a drag over an empty part does. No button moves. */
export const MoveTheViewOrSelect = meta.story({
  name: 'Move the view or select slots',
  render: () => <WithLock start />,
  play: async ({ canvas, userEvent }) => {
    const view = canvas.getByRole('button', { name: 'Move the view' })
    const select = canvas.getByRole('button', { name: 'Select slots' })
    await expect(view).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(select)
    await expect(select).toHaveAttribute('aria-pressed', 'true')
    await expect(view).toHaveAttribute('aria-pressed', 'false')
    await expect(canvas.getByText('Drag over slots to select them.')).toBeVisible()
    await userEvent.click(view)
    await expect(view).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByText('Drag an icon to move it.')).toBeVisible()
  },
})

/** With no combo the spacing is in the row of the buttons, which stay where they are. */
export const UnlockWithNoCombo = meta.story({
  name: 'Unlock with no combo',
  render: () => <WithLock combo={false} />,
  play: async ({ canvas, userEvent }) => {
    const place = () => {
      const { x, y } = canvas.getByRole('button', { name: 'Full screen' }).getBoundingClientRect()
      return { x, y }
    }
    const before = place()
    await userEvent.click(canvas.getByRole('button', { name: 'Unlock' }))
    await expect(canvas.getByRole('button', { name: /^Add a quick slot/ })).toBeVisible()
    await expect(place()).toEqual(before)
  },
})

// The page's clock and settings, so pressing play really plays.
function WithClock() {
  const clock = usePlayClock(duration)
  const [spacing, setSpacing] = useState<Spacing>({ rows: 0, columns: 0 })
  return (
    <PlayBar
      play={{
        duration,
        time: clock.time,
        playing: clock.playing,
        speed: clock.speed,
        onPlay: clock.play,
        onPause: clock.pause,
        onSeek: clock.seek,
        onSpeedChange: clock.setSpeed,
        ...nowAndNext(c1.steps, clock.time),
      }}
      layout={{ ...layout, spacing, onSpacingChange: setSpacing }}
    />
  )
}

/** The only story with a running clock: it checks that Play moves the position, then stops it. */
export const PlayAndMove = meta.story({
  name: 'Play, then move the position',
  render: () => <WithClock />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Play' }))
    const slider = canvas.getByRole('slider', { name: 'Position in the combo' })
    await waitFor(() => expect(Number((slider as HTMLInputElement).value)).toBeGreaterThan(0))
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }))
    await expect(canvas.getByRole('button', { name: 'Play' })).toBeVisible()

    // Step 9, Black Moonlight, starts at 4.03 s; Ghost Claw follows.
    fireEvent.change(slider, { target: { value: '4.1' } })
    await expect(canvas.getByText('Prime: Black Moonlight III')).toBeVisible()
    await expect(canvas.getByText('Next').parentElement).toHaveTextContent('Next Ghost Claw')
    fireEvent.change(slider, { target: { value: '0' } })
    await expect(canvas.getByText('Next').parentElement).toHaveTextContent('Next Prime: Shuriken Malice IV')
  },
})
