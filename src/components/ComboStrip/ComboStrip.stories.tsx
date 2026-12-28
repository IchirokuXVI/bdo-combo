import { useRef, useState } from 'react'
import { expect, fireEvent, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import darkKnightFile from '../../../docs/research/dark-knight-succession/game-skills.json'
import { stripSteps } from '../../data/builderView.ts'
import { fromSeq, placeWaits, scoreBuilding } from '../../data/comboBuilder.ts'
import { sourceData } from '../../data/dpsMethod.ts'
import { FOOTAGE_DATA as data, FOOTAGE_SKILLS as skills } from '../../data/footageSamples.ts'
import { gameSource } from '../../data/gameMethod.ts'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { sourceFor } from '../../data/researchData.ts'
import { SKILL_ICON_URLS } from '../../data/skillIconUrls.ts'
import { SelectedSkillBar } from '../SelectedSkillBar/SelectedSkillBar.tsx'
import { ComboStrip, type ComboStripProps, type StripDrag } from './ComboStrip.tsx'

// The real steps, scored by the app (dps-method.md), with Melee AP +20 up
// for 6 s as in mock 5, from the footage samples.
function steps(seq: string, { loop = false, waits = false } = {}) {
  let built = fromSeq(seq)
  if (waits) built = placeWaits(built, loop, data, { effectsUp: { AP: 6 } })
  const result = scoreBuilding(built, loop, data, loop ? {} : { effectsUp: { AP: 6 } })
  return stripSteps(built, result, skills)
}

const darkKnight = darkKnightFile as unknown as GameSkillsFile
const darkKnightSteps = (() => {
  const of = {
    source: sourceFor('Dark Knight', 'Succession'),
    data: sourceData(gameSource(darkKnight), 'dark-knight-succession'),
  }
  const built = fromSeq('4811 3074')
  return stripSteps(built, scoreBuilding(built, false, of.data), {
    ...of,
    nameOf: (code) => darkKnight.skills[code].name,
    iconOf: (code) => SKILL_ICON_URLS[code],
  })
})()

const MOCK_5 = 'SS FB RR SF FC BH BM GC SS M'

const meta = preview.meta({
  component: ComboStrip,
  args: {
    steps: steps(MOCK_5),
    loop: false,
    onSelect: fn(),
    onMove: fn(),
    onRemove: fn(),
    onRemoveWait: fn(),
  },
})

/** Mock 5: ten skills, each with its start; Black Moonlight selected. */
export const Combo = meta.story({
  args: { selected: 6 },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: /^7\. Black Moonlight/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.click(canvas.getByRole('button', { name: /^3\. Red Rain/ }))
    await expect(args.onSelect).toHaveBeenCalledWith(2)
    await expect(args.onMove).not.toHaveBeenCalled()
  },
})

/** Mock 60: nothing added yet. */
export const Empty = meta.story({ args: { steps: [] } })

/** Mock 21: waits off, the second Shadow Slash on cooldown; grey from step 4. */
export const Broken = meta.story({
  args: { steps: steps('SS FB RR SS SF FC BH BM GC M'), selected: 3 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '4. Shadow Slash, not counted' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: '10. Shuriken Malice, not counted' })).toBeVisible()
  },
})

/** Mock 63: waits on, a wait before step 4 (1.3 s with no time margin), which can be removed. */
export const Wait = meta.story({
  args: { steps: steps('SS FB RR SS SF FC BH BM GC M', { waits: true }), selected: 3 },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('1.3 s')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove the wait before step 4' }))
    await expect(args.onRemoveWait).toHaveBeenCalledWith(3)
  },
})

/**
 * Dark Knight Succession: Absolute: Sudden Attack begins out of a sprint, so
 * it waits 0.3 s by itself. That wait is the skill's own: it has no button.
 */
export const WaitOfTheSkill = meta.story({
  args: { steps: darkKnightSteps },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('0.3 s')).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /^Remove the wait/ })).toBeNull()
  },
})

/** Mock 61: a loop, its wait back to the start drawn after the last skill. */
export const Loop = meta.story({
  args: { steps: steps(MOCK_5, { loop: true, waits: true }), loop: true, selected: 0 },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('Repeat')).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remove the wait before the loop starts again' }),
    )
    await expect(args.onRemoveWait).toHaveBeenCalledWith(0)
  },
})

/** Mock 65: Ninja Step and Ankle Cutter have no timings and no start of their own. */
export const NoTimings = meta.story({
  name: 'Skills with no timings',
  args: { steps: steps('SS FB RR SF NS FC BH BM GC SS M AC'), selected: 4 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '5. Ninja Step, no timings' })).toBeVisible()
  },
})

/** Mock 66: a class with no data, skills by name with their number for an icon. */
export const ClassWithoutData = meta.story({
  name: 'A class with no data',
  args: {
    steps: [
      { code: '2142', name: 'Lunar Dash III' },
      { code: '3110', name: 'Absolute: Fox Claw' },
      { code: '2128', name: 'Halo' },
      { code: '2127', name: 'Wheel of Wrath III' },
      { code: '2120', name: 'Awakening: Crimson Sah Chakram' },
    ],
    loop: true,
    selected: 4,
  },
})

/** Mock 64: forty skills with waits; a short last row lines up with the rows above. */
export const Longest = meta.story({
  name: '40 skills',
  args: {
    steps: steps(
      'BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM SS FB RR SF FC BH BM GC SS M FB SS M EM BS SF GC CT SM',
      { waits: true },
    ),
    selected: 0,
  },
})

/** Mock 68: on a phone the steps keep their columns. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { selected: 6 },
})

/**
 * The strip with the bar, as the page places them, so a drag can reach
 * Remove (mock 20). The bar shows the dragged skill, else the selected one.
 */
function WithBar(props: ComboStripProps) {
  const removeRef = useRef<HTMLSpanElement>(null)
  const [drag, setDrag] = useState<{ state: StripDrag; from?: number }>({ state: 'none' })
  const shown = drag.from ?? props.selected
  return (
    <div style={{ display: 'grid', gap: 'var(--space-24)' }}>
      <SelectedSkillBar
        title={shown === undefined ? undefined : `${shown + 1}. ${props.steps[shown].name}`}
        text={shown === undefined ? undefined : 'Takes 0.19 s'}
        onHits={fn()}
        onClone={fn()}
        onRemove={fn()}
        drop={drag.state === 'none' ? undefined : drag.state === 'over-remove' ? 'over' : 'ready'}
        removeRef={removeRef}
      />
      <ComboStrip
        {...props}
        removeTarget={removeRef}
        onDragChange={(state, from) => setDrag({ state, from })}
      />
    </div>
  )
}

const centre = (element: Element) => {
  const rect = element.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

/** Mock 20: Shadow Slash dragged before Shuriken Flight lands at step 4. */
export const Dragging = meta.story({
  render: (args) => <WithBar {...args} />,
  args: { selected: 8 },
  play: async ({ args, canvas, userEvent }) => {
    const dragged = canvas.getByRole('button', { name: /^9\. Shadow Slash/ })
    const target = canvas.getByRole('button', { name: /^4\. Shuriken Flight/ })
    const to = centre(target)
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dragged, coords: centre(dragged) },
      { coords: { x: to.x - 20, y: to.y } },
    ])
    await expect(canvas.getByRole('button', { name: /Drop here to remove/ })).toBeVisible()
    await userEvent.pointer({ keys: '[/MouseLeft]', coords: { x: to.x - 20, y: to.y } })
    await expect(args.onMove).toHaveBeenCalledWith(8, 3)
    await expect(args.onSelect).not.toHaveBeenCalled()
  },
})

/** Mock 20: a skill dropped on Remove is removed. */
export const DroppedOnRemove = meta.story({
  name: 'Dropped on Remove',
  render: (args) => <WithBar {...args} />,
  args: { selected: 8 },
  play: async ({ args, canvas, userEvent }) => {
    const dragged = canvas.getByRole('button', { name: /^9\. Shadow Slash/ })
    const remove = centre(canvas.getByRole('button', { name: /Remove/ }))
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dragged, coords: centre(dragged) },
      { coords: remove },
      { keys: '[/MouseLeft]', coords: remove },
    ])
    await expect(args.onRemove).toHaveBeenCalledWith(8)
    await expect(args.onMove).not.toHaveBeenCalled()
  },
})

/** Escape during a drag puts the skill back. */
export const DragCancelled = meta.story({
  name: 'Drag cancelled with Escape',
  render: (args) => <WithBar {...args} />,
  args: { selected: 8 },
  play: async ({ args, canvas, userEvent }) => {
    const dragged = canvas.getByRole('button', { name: /^9\. Shadow Slash/ })
    const to = centre(canvas.getByRole('button', { name: /^2\. Fatal Blow/ }))
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dragged, coords: centre(dragged) },
      { coords: to },
    ])
    await userEvent.keyboard('{Escape}')
    await userEvent.pointer({ keys: '[/MouseLeft]', coords: to })
    await expect(args.onMove).not.toHaveBeenCalled()
    await expect(canvas.getByRole('button', { name: 'Remove' })).toBeVisible()
  },
})

/**
 * Mock 20, with nothing selected: the bar shows the dragged skill, and
 * Remove is where it can be dropped.
 */
export const DraggingUnselected = meta.story({
  name: 'Dragging a skill that is not selected',
  render: (args) => <WithBar {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Remove' })).toBeDisabled()
    const dragged = canvas.getByRole('button', { name: /^9\. Shadow Slash/ })
    const to = centre(canvas.getByRole('button', { name: /^4\. Shuriken Flight/ }))
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dragged, coords: centre(dragged) },
      { coords: to },
    ])
    await expect(canvas.getByRole('toolbar', { name: 'Selected skill' })).toHaveTextContent(
      '9. Shadow Slash',
    )
    const remove = canvas.getByRole('button', { name: 'Drop here to remove' })
    await expect(remove).toBeEnabled()
    await userEvent.pointer([{ coords: centre(remove) }, { keys: '[/MouseLeft]', coords: centre(remove) }])
    await expect(args.onRemove).toHaveBeenCalledWith(8)
  },
})

/** After a drop, the keyboard selects at the first press. */
export const KeyboardAfterADrop = meta.story({
  name: 'Keyboard after a drop',
  render: (args) => <WithBar {...args} />,
  args: { selected: 8 },
  play: async ({ args, canvas, userEvent }) => {
    const dragged = canvas.getByRole('button', { name: /^9\. Shadow Slash/ })
    const to = centre(canvas.getByRole('button', { name: /^4\. Shuriken Flight/ }))
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dragged, coords: centre(dragged) },
      { coords: { x: to.x - 20, y: to.y } },
      // Released between two skills, as a browser does it: the click goes
      // to the list, not to a skill.
      { keys: '[/MouseLeft]', target: canvas.getByRole('list'), coords: { x: to.x - 20, y: to.y } },
    ])
    await expect(args.onMove).toHaveBeenCalledWith(8, 3)
    canvas.getByRole('button', { name: /^3\. Red Rain/ }).focus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onSelect).toHaveBeenCalledWith(2)
  },
})

/** The arrow keys move the selected skill one place, and the focus goes with it. */
export const MoveWithTheKeys = meta.story({
  name: 'Move with the keys',
  args: { selected: 8 },
  play: async ({ args, canvas, userEvent }) => {
    // Another skill than the selected one does not move.
    canvas.getByRole('button', { name: /^3\. Red Rain/ }).focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(args.onMove).not.toHaveBeenCalled()

    canvas.getByRole('button', { name: /^9\. Shadow Slash/ }).focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(args.onMove).toHaveBeenCalledWith(8, 7)
    await expect(canvas.getByRole('button', { name: /^8\. / })).toHaveFocus()
  },
})

/** On a touch screen only the selected skill is dragged: a swipe over another one scrolls. */
export const DragOnAPhone = meta.story({
  name: 'Drag on a phone',
  args: { selected: 8 },
  globals: { viewport: { value: 'phone' } },
  play: async ({ args, canvas }) => {
    const to = centre(canvas.getByRole('button', { name: /^4\. Shuriken Flight/ }))
    const swipe = async (skill: HTMLElement) => {
      const from = centre(skill)
      const touch = { pointerId: 1, pointerType: 'touch', button: 0 }
      await fireEvent.pointerDown(skill, { ...touch, clientX: from.x, clientY: from.y })
      await fireEvent.pointerMove(skill, { ...touch, clientX: to.x - 20, clientY: to.y })
      await fireEvent.pointerUp(skill, { ...touch, clientX: to.x - 20, clientY: to.y })
    }
    await swipe(canvas.getByRole('button', { name: /^7\. Black Moonlight/ }))
    await expect(args.onMove).not.toHaveBeenCalled()
    await swipe(canvas.getByRole('button', { name: /^9\. Shadow Slash/ }))
    await expect(args.onMove).toHaveBeenCalledWith(8, 3)
  },
})

/**
 * A loop whose first skill has no timings: the wait back to the start is
 * that of Shadow Slash, and it is still drawn after the last skill.
 */
export const LoopStartingUntimed = meta.story({
  name: 'Loop that starts with a skill with no timings',
  args: {
    steps: steps(`NS ${MOCK_5}`, { loop: true, waits: true }),
    loop: true,
    selected: 1,
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole('button', { name: /^Remove the wait before step/ })).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remove the wait before the loop starts again' }),
    )
    await expect(args.onRemoveWait).toHaveBeenCalledWith(1)
  },
})
