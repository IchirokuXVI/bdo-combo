import { useState } from 'react'
import { expect, fireEvent, fn, type within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { comboPageData, layoutPageData, playAt } from '../../data/comboPage.ts'
import { everySlotView, GRID } from '../../data/layoutEditing.ts'
import { SlotBox } from '../SlotBox/SlotBox.tsx'
import {
  LayoutView,
  type LayoutViewProps,
  type LayoutViewView,
  type ViewEditing,
  type ViewSlot,
} from './LayoutView.tsx'

// The real layouts (layouts.json) and C1 played on its own (combos.json).
const c1 = comboPageData('ninja-succession', 'C1')!
const freestyle = layoutPageData('ninja-succession:freestyle')!

// Keeps the view, as the page does, so zooming shows its result.
function Controlled(props: LayoutViewProps) {
  const [view, setView] = useState<LayoutViewView>(props.view)
  return (
    <LayoutView
      {...props}
      view={view}
      onViewChange={(next) => {
        setView(next)
        props.onViewChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: LayoutView,
  render: (args) => <Controlled {...args} />,
  args: {
    label: c1.layout!.name,
    slots: c1.layout!.slots,
    view: null,
    onViewChange: fn(),
  },
  // The width of the layout on the page at 1440 px.
  decorators: [(Story) => <div style={{ width: 'var(--width-page)', maxWidth: '100%' }}><Story /></div>],
})

/** Every slot of C1's layout is in the view (decision 0030). */
export const C1 = meta.story()

/** 33 slots spread wider than the middle half of the screen: all of them shown. */
export const Freestyle = meta.story({
  args: { label: freestyle.layout!.name, slots: freestyle.layout!.slots },
})

/**
 * C1 at 2.40 s: Heart Aiming is pressed, and its 10 seconds of cooldown run
 * already; Beheading the Dead has 8 left. Shuriken Malice is in three slots:
 * all of them show its 3 seconds.
 */
export const PlayingAt240 = meta.story({
  name: 'Playing at 2.40 s',
  args: { play: playAt(c1.combo!.steps, 2.4).slots },
})

/** Story data: Heart Aiming as a skill with no cooldown, which has the ring alone. */
export const PressedWithNoCooldown = meta.story({
  name: 'Pressed, with no cooldown',
  args: { play: { ...playAt(c1.combo!.steps, 2.4).slots, C6: { current: true } } },
})

/**
 * Mock 53: the text of each skill on one line under its icon, as in the game.
 * The ones on cooldown show their seconds, and the pressed one its text too.
 * Story data: a long note on Fox Claw, shown whole, under the icons beside it.
 */
export const SkillInputs = meta.story({
  name: 'Skill inputs',
  args: {
    texts: true,
    play: playAt(c1.combo!.steps, 2.4).slots,
    slots: c1.layout!.slots.map((slot) =>
      slot.skill === '4720' ? { ...slot, text: 'After Crescent Slash only and then Fatal Blow' } : slot,
    ),
  },
})

/**
 * The whole of a 2560 x 1440 screen: the texts are drawn at every zoom,
 * however small (decision 0046, point 5).
 */
export const SkillInputsZoomedOut = meta.story({
  name: 'Skill inputs, zoomed out',
  args: { texts: true, view: { x: -1280, y: -720, width: 2560, height: 1440 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('SFT+E')).toBeVisible()
  },
})

// Story data: keys on C1's quick slots, with the longest ones; Q11 has none.
const hotkeys: Readonly<Record<string, string>> = {
  Q1: '1',
  Q2: '2',
  Q3: '3',
  Q6: 'F4',
  Q7: '8',
  Q8: 'ALT + 8',
  Q10: 'Space',
  Q12: 'ALT + F12',
  Q13: 'ALT + F11',
}
const withKeys = c1.layout!.slots.map((slot) => ({ ...slot, hotkey: hotkeys[slot.name] }))

/**
 * Mock 54: a quick slot shows its key at the top of its icon and no text, also
 * on cooldown; one with no key shows nothing. The keys are over the texts.
 */
export const QuickSlotKeys = meta.story({
  name: 'Quick slot keys',
  args: { slots: withKeys, texts: true, play: playAt(c1.combo!.steps, 2.4).slots },
})

/**
 * The whole of a 2560 x 1440 screen: on an icon under 44 px a key shrinks
 * with it, and is still drawn (decision 0046, point 5).
 */
export const QuickSlotKeysZoomedOut = meta.story({
  name: 'Quick slot keys, zoomed out',
  args: { slots: withKeys, view: { x: -1280, y: -720, width: 2560, height: 1440 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Space')).toBeVisible()
  },
})

/** Mock 10: the grid, with 20% between rows and between columns. */
export const GridWith20PercentSpacing = meta.story({
  name: 'Grid with 20% spacing',
  args: { grid: true, spacing: { rows: 20, columns: 20 } },
})

/** Story data: Boss Slaughter's icon taken away. A skill with no icon shows its code. */
export const SlotWithNoIcon = meta.story({
  name: 'A slot with no icon',
  args: {
    slots: c1.layout!.slots.map((slot) =>
      slot.skill === 'BO' ? { ...slot, icon: undefined } : slot,
    ),
  },
})

/** The scroll wheel zooms in around the pointer; slots left outside are counted. */
export const ZoomIn = meta.story({
  name: 'Zoom in',
  play: async ({ args, canvas }) => {
    const view = canvas.getByRole('group', { name: c1.layout!.name })
    await expect(canvas.queryByText(/outside$/)).toBeNull()
    const rect = view.getBoundingClientRect()
    view.dispatchEvent(
      new WheelEvent('wheel', {
        deltaY: -600,
        clientX: rect.left + rect.width * 0.25,
        clientY: rect.top + rect.height * 0.5,
        bubbles: true,
        cancelable: true,
      }),
    )
    await expect(await canvas.findByText(/^\+\d+ outside$/)).toBeVisible()
    await expect(args.onViewChange).toHaveBeenCalled()
  },
})

// Keeps the slots and the selection, as the page does.
function Editable(props: LayoutViewProps) {
  const [slots, setSlots] = useState<readonly ViewSlot[]>(props.slots)
  const [selected, setSelected] = useState(props.editing?.selected ?? [])
  const [view, setView] = useState(props.view)
  const slot = slots.find(({ name }) => name === selected[0])
  return (
    <LayoutView
      {...props}
      slots={slots}
      view={view}
      onViewChange={setView}
      editing={{
        snap: true,
        dragging: props.editing?.dragging ?? 'view',
        onAdd: fn(),
        selected,
        onSelect: setSelected,
        onMove: (moves) =>
          setSlots(
            slots.map((one) => ({ ...one, ...moves.find(({ name }) => name === one.name)?.to })),
          ),
        box: slot && (
          <SlotBox
            name={slot.name}
            skillName={slot.skillName}
            text={slot.text}
            hotkey={slot.hotkey}
            onChangeText={fn()}
            onChangeKey={fn()}
            onChooseSkill={fn()}
            onChangeSlot={fn()}
            onRemove={fn()}
          />
        ),
      }}
    />
  )
}

const editing: ViewEditing = {
  snap: true,
  dragging: 'view',
  selected: [],
  onSelect: fn(),
  onMove: fn(),
  onAdd: fn(),
}

const unlocked = {
  render: (args: LayoutViewProps) => <Editable {...args} />,
  args: { view: everySlotView(c1.layout!.slots, { rows: 0, columns: 0 }), grid: true },
}

/**
 * Mocks 31 and 37: every slot has its name, the selected one is amber with
 * its box beside it. Story data: C1 has no skill, Red Rain is in two slots.
 */
export const Unlocked = meta.story({
  ...unlocked,
  args: {
    ...unlocked.args,
    slots: c1.layout!.slots.map(({ skill, skillName, icon, ...slot }) => {
      if (slot.name === 'C1') return slot
      const times = skill === '4724' || slot.name === 'C20' ? 2 : undefined
      const shown = slot.name === 'C20' ? c1.layout!.slots.find((one) => one.skill === '4724')! : undefined
      return {
        ...slot,
        skill: shown?.skill ?? skill,
        skillName: shown?.skillName ?? skillName,
        icon: shown?.icon ?? icon,
        times,
      }
    }),
    editing: { ...editing, selected: ['C1'] },
  },
})

/**
 * Story data: Boss Slaughter's icon taken away. Its code is drawn, and the
 * button's name says it after the slot's name: "C19, BO, Boss Slaughter". A
 * skill number is drawn the same way.
 */
export const UnlockedSlotWithNoIcon = meta.story({
  ...unlocked,
  name: 'Unlocked, a slot with no icon',
  args: {
    ...unlocked.args,
    slots: c1.layout!.slots.map((slot) =>
      slot.skill === 'BO' ? { ...slot, icon: undefined } : slot,
    ),
    editing,
  },
})

/** Mock 54: Q11 has no key, so it shows its name. */
export const UnlockedWithKeys = meta.story({
  ...unlocked,
  name: 'Unlocked, with keys',
  args: {
    ...unlocked.args,
    slots: withKeys,
    editing: { ...editing, selected: ['Q8'] },
  },
})

/** The whole of a 2560 x 1440 screen: a name keeps its share of the icon, as at any zoom. */
export const UnlockedZoomedOut = meta.story({
  ...unlocked,
  name: 'Unlocked, zoomed out',
  args: {
    ...unlocked.args,
    view: { x: -1280, y: -720, width: 2560, height: 1440 },
    editing,
  },
})

/** Zoomed in, the names grow with the icons. */
export const UnlockedZoomedIn = meta.story({
  ...unlocked,
  name: 'Unlocked, zoomed in',
  args: {
    ...unlocked.args,
    view: { x: -300, y: -100, width: 400, height: 225 },
    editing,
  },
})

/** The names stay at the bottom of the icons, above the texts. */
export const UnlockedWithSkillInputs = meta.story({
  ...unlocked,
  name: 'Unlocked, with skill inputs',
  args: {
    ...unlocked.args,
    grid: false,
    texts: true,
    slots: c1.layout!.slots.map((slot) =>
      slot.name === 'C12' || slot.name === 'C17' ? { ...slot, times: 2 } : slot,
    ),
    editing: { ...editing, selected: ['C16'] },
  },
})

/** Screens 212 and 213: every selected slot has its ring inside its edge, and no box shows. */
export const SeveralSelected = meta.story({
  ...unlocked,
  name: 'Several selected',
  args: {
    ...unlocked.args,
    editing: { ...editing, dragging: 'select', selected: ['C12', 'C13', 'C1', 'C6', 'Q3'] },
  },
})

const c16 = { name: 'C16, Prime: Beheading the Dead IV' }
const left = (element: HTMLElement) => element.getBoundingClientRect().left

/** A press that does not move selects the slot, and one beside every slot lets it go. */
export const SelectASlot = meta.story({
  ...unlocked,
  name: 'Select a slot',
  play: async ({ canvas, userEvent }) => {
    const slot = canvas.getByRole('button', c16)
    await userEvent.click(slot)
    await expect(slot).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('group', { name: 'Slot C16' })).toHaveTextContent(
      'Prime: Beheading the Dead IV',
    )
    const view = canvas.getByRole('group', { name: c1.layout!.name })
    const { x, y } = view.getBoundingClientRect()
    const corner = { pointerId: 1, button: 0, clientX: x + 5, clientY: y + 5 }
    await fireEvent.pointerDown(view, corner)
    await fireEvent.pointerUp(view, corner)
    await expect(canvas.queryByRole('group', { name: 'Slot C16' })).toBeNull()
  },
})

/** A dragged slot goes to the nearest grid line; Escape puts it back. */
export const DragASlot = meta.story({
  ...unlocked,
  name: 'Drag a slot',
  play: async ({ canvas, userEvent }) => {
    const slot = canvas.getByRole('button', c16)
    const other = canvas.getByRole('button', { name: /^C12/ })
    const rect = slot.getBoundingClientRect()
    const start = left(slot)
    const otherStart = left(other)
    // One icon is four grid lines wide.
    const line = rect.width / 4
    const at = (move: number) => ({
      pointerId: 1,
      button: 0,
      clientX: rect.x + rect.width / 2 + move,
      clientY: rect.y + rect.height / 2,
    })

    await fireEvent.pointerDown(slot, at(0))
    await fireEvent.pointerMove(slot, at(-4.2 * line))
    await expect(left(slot)).toBeCloseTo(start - 4 * line, 0)
    await userEvent.keyboard('{Escape}')
    await expect(left(slot)).toBeCloseTo(start, 0)
    await fireEvent.pointerUp(slot, at(-4.2 * line))
    await expect(left(slot)).toBeCloseTo(start, 0)

    await fireEvent.pointerDown(slot, at(0))
    await fireEvent.pointerMove(slot, at(-4.2 * line))
    await fireEvent.pointerUp(slot, at(-4.2 * line))
    await expect(left(slot)).toBeCloseTo(start - 4 * line, 0)
    // The view stays still.
    await expect(left(other)).toBeCloseTo(otherStart, 0)
    await expect(canvas.getByRole('group', { name: 'Slot C16' })).toBeVisible()
  },
})

/** A slot is also taken a bit beside its icon, where the pointer already shows it. */
export const DragBesideTheIcon = meta.story({
  ...unlocked,
  name: 'Drag a slot by its edge',
  play: async ({ canvas }) => {
    const slot = canvas.getByRole('button', c16)
    const rect = slot.getBoundingClientRect()
    const line = rect.width / 4
    const beside = (px: number) => ({ x: rect.x - px, y: rect.y + rect.height / 2 })
    const under = (px: number) => document.elementFromPoint(beside(px).x, beside(px).y)!

    await expect(getComputedStyle(under(12)).cursor).toBe('grab')
    await expect(getComputedStyle(under(6)).cursor).toBe('move')
    const at = (move: number) => ({
      pointerId: 1,
      button: 0,
      clientX: beside(6).x + move,
      clientY: beside(6).y,
    })
    const edge = under(6)
    await fireEvent.pointerDown(edge, at(0))
    await fireEvent.pointerMove(edge, at(-4 * line))
    await fireEvent.pointerUp(edge, at(-4 * line))
    await expect(left(slot)).toBeCloseTo(rect.left - 4 * line, 0)
  },
})

/** With the keyboard alone: select a slot, then move it one grid line for each press. */
export const MoveWithTheArrowKeys = meta.story({
  ...unlocked,
  name: 'Move with the arrow keys',
  play: async ({ canvas, userEvent }) => {
    const slot = canvas.getByRole('button', c16)
    const line = (slot.getBoundingClientRect().width * GRID) / 50
    const start = left(slot)
    slot.focus()
    await userEvent.keyboard('{Enter}{ArrowLeft}{ArrowLeft}')
    await expect(left(slot)).toBeCloseTo(start - 2 * line, 0)
    await expect(slot).toHaveFocus()
  },
})

type Canvas = ReturnType<typeof within>

/** The names of the selected slots. */
const selectedSlots = (canvas: Canvas) =>
  canvas
    .queryAllByRole('button', { pressed: true })
    .map((slot: HTMLElement) => slot.getAttribute('aria-label')!.split(',')[0])
    .sort()

/** A drag over the picture between two points, in the layout's px. */
async function dragOver(
  canvas: Canvas,
  from: readonly [number, number],
  to: readonly [number, number],
  keys: { ctrlKey?: boolean } = {},
  lift = true,
) {
  const element = canvas.getByRole('group', { name: c1.layout!.name })
  const rect = element.getBoundingClientRect()
  const { x, y, width } = unlocked.args.view
  const at = ([dx, dy]: readonly [number, number]) => ({
    pointerId: 1,
    button: 0,
    clientX: rect.x + ((dx - x) * rect.width) / width,
    clientY: rect.y + ((dy - y) * rect.width) / width,
    ...keys,
  })
  await fireEvent.pointerDown(element, at(from))
  await fireEvent.pointerMove(element, at(to))
  if (lift) await fireEvent.pointerUp(element, at(to))
}

// C20 and C19 are one under the other at 250, C2 and Q5 at 325: each drag
// starts between the two columns.
const overC20AndC19 = [[312, -70], [290, 20]] as const
const overC2 = [[312, -112], [330, -100]] as const
const overQ5 = [[312, 60], [330, 70]] as const

/**
 * Screens 211 and 212: a rectangle takes every slot it touches; with Ctrl it
 * adds to the selection, without it takes its place. Escape drops one.
 */
export const DrawRectangles = meta.story({
  ...unlocked,
  name: 'Select with a rectangle',
  args: { ...unlocked.args, editing: { ...editing, dragging: 'select' } },
  play: async ({ canvas, userEvent }) => {
    await dragOver(canvas, ...overC20AndC19)
    await expect(selectedSlots(canvas)).toEqual(['C19', 'C20'])
    await dragOver(canvas, ...overC2, { ctrlKey: true })
    await expect(selectedSlots(canvas)).toEqual(['C19', 'C2', 'C20'])

    await dragOver(canvas, ...overQ5, {}, false)
    await expect(selectedSlots(canvas)).toEqual(['Q5'])
    await userEvent.keyboard('{Escape}')
    await expect(selectedSlots(canvas)).toEqual(['C19', 'C2', 'C20'])
    await fireEvent.pointerUp(canvas.getByRole('group', { name: c1.layout!.name }), { pointerId: 1 })
    await expect(selectedSlots(canvas)).toEqual(['C19', 'C2', 'C20'])

    await dragOver(canvas, ...overQ5)
    await expect(selectedSlots(canvas)).toEqual(['Q5'])
  },
})

/** Ctrl and a press adds a slot, and takes it out again; the box shows with one selected. */
export const PressWithCtrl = meta.story({
  ...unlocked,
  name: 'Add a slot with Ctrl',
  play: async ({ canvas, userEvent }) => {
    const c12 = canvas.getByRole('button', { name: /^C12/ })
    await userEvent.click(canvas.getByRole('button', c16))
    await userEvent.keyboard('{Control>}')
    await userEvent.click(c12)
    await expect(selectedSlots(canvas)).toEqual(['C12', 'C16'])
    await expect(canvas.queryByRole('group', { name: /^Slot/ })).toBeNull()
    await userEvent.click(c12)
    await userEvent.keyboard('{/Control}')
    await expect(selectedSlots(canvas)).toEqual(['C16'])
    await expect(canvas.getByRole('group', { name: 'Slot C16' })).toBeVisible()
  },
})

/** Screen 213: dragging one of the selected slots moves them all, and they stay selected. */
export const DragSeveral = meta.story({
  ...unlocked,
  name: 'Drag several slots',
  args: { ...unlocked.args, editing: { ...editing, selected: ['C19', 'C2', 'C20'] } },
  play: async ({ canvas }) => {
    const slots = [/^C20/, /^C19/, /^C2,/].map((name) => canvas.getByRole('button', { name }))
    const other = canvas.getByRole('button', { name: /^Q8/ })
    const before = slots.map(left)
    const otherBefore = left(other)
    const rect = slots[0].getBoundingClientRect()
    const line = rect.width / 4
    const at = (move: number) => ({
      pointerId: 1,
      button: 0,
      clientX: rect.x + rect.width / 2 + move,
      clientY: rect.y + rect.height / 2,
    })
    await fireEvent.pointerDown(slots[0], at(0))
    await fireEvent.pointerMove(slots[0], at(-4.2 * line))
    await fireEvent.pointerUp(slots[0], at(-4.2 * line))
    for (const [i, slot] of slots.entries()) {
      await expect(left(slot)).toBeCloseTo(before[i] - 4 * line, 0)
    }
    await expect(left(other)).toBeCloseTo(otherBefore, 0)
    await expect(selectedSlots(canvas)).toEqual(['C19', 'C2', 'C20'])
  },
})
