import { useRef, useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { stripSteps, researchedSkills } from '../../data/builderView.ts'
import { fromSeq, placeWaits, scoreBuilding } from '../../data/comboBuilder.ts'
import { methodData } from '../../data/dpsMethod.ts'
import { COMBO_SOURCES, type CombosFile } from '../../data/researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { SelectedSkillBar } from '../SelectedSkillBar/SelectedSkillBar.tsx'
import { ComboStrip, type ComboStripProps, type StripDrag } from './ComboStrip.tsx'

// The real steps, scored by the app (dps-method.md), with Melee AP +20 up
// for 6 s as in mock 5.
const data = methodData(NINJA_SUCCESSION_SKILLS, (combosFile as CombosFile).skills)
const skills = researchedSkills(COMBO_SOURCES[0], data)
function steps(seq: string, { loop = false, waits = false } = {}) {
  let built = fromSeq(seq)
  if (waits) built = placeWaits(built, loop, data, { effectsUp: { AP: 6 } })
  const result = scoreBuilding(built, loop, data, loop ? {} : { effectsUp: { AP: 6 } })
  return stripSteps(built, result, skills)
}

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

/** Mock 63: waits on, a wait of 1.2 s before step 4, which can be removed. */
export const Wait = meta.story({
  args: { steps: steps('SS FB RR SS SF FC BH BM GC M', { waits: true }), selected: 3 },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('1.2 s')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove the wait before step 4' }))
    await expect(args.onRemoveWait).toHaveBeenCalledWith(3)
  },
})

/** Mock 61: a loop, its wait back to the start drawn after the last skill. */
export const Loop = meta.story({
  args: { steps: steps(MOCK_5, { loop: true, waits: true }), loop: true, selected: 0 },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('Back to 1')).toBeVisible()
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

/** Mock 68: on a phone the steps keep their columns; there is no dragging. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { selected: 6 },
})

/** The strip with the bar, as the page places them, so a drag can reach Remove (mock 20). */
function WithBar(props: ComboStripProps) {
  const removeRef = useRef<HTMLSpanElement>(null)
  const [drag, setDrag] = useState<StripDrag>('none')
  return (
    <div style={{ display: 'grid', gap: 'var(--space-24)' }}>
      <SelectedSkillBar
        title="9. Shadow Slash"
        text="Takes 0.19 s"
        canEarlier
        canLater
        onEarlier={fn()}
        onLater={fn()}
        onRemove={fn()}
        drop={drag === 'none' ? undefined : drag === 'over-remove' ? 'over' : 'ready'}
        removeRef={removeRef}
      />
      <ComboStrip {...props} removeTarget={removeRef} onDragChange={setDrag} />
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
