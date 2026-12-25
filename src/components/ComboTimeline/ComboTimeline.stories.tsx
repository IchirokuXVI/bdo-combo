import { useState } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { researchedSkills } from '../../data/builderView.ts'
import { buildingOptions, fromSeq, placeWaits, scoreBuilt } from '../../data/comboBuilder.ts'
import { methodOptions } from '../../data/comboFigures.ts'
import { comboTimeline } from '../../data/comboTimeline.ts'
import { methodData } from '../../data/dpsMethod.ts'
import { defaultParameters } from '../../data/parameters.ts'
import { sourceFor, type CombosFile } from '../../data/researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { ComboTimeline, type ComboTimelineProps } from './ComboTimeline.tsx'

const file = combosFile as CombosFile
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills, 'ninja-succession')
const NINJA = { folder: 'ninja-succession', skills: file.skills }
const skills = researchedSkills(sourceFor('Ninja', 'Succession'), data)
const C1 = 'BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM'

/** The timeline of a combo at the parameters of a first visit, as the builder makes it. */
function timelineOf(seq: string, { loop = false, waits = false } = {}) {
  const parameters = defaultParameters()
  let steps = fromSeq(seq)
  if (waits) steps = placeWaits(steps, loop, data, methodOptions(parameters, NINJA))
  const scored = scoreBuilt(steps, loop, data, parameters, NINJA)
  const options = buildingOptions(parameters, NINJA, {}, scored)
  return comboTimeline(scored.result, steps, loop, skills, scored.speed, options)
}

/** The builder keeps the selected step. */
function Controlled({ selected: first, onSelect, ...props }: ComboTimelineProps) {
  const [selected, setSelected] = useState(first)
  return (
    <ComboTimeline
      {...props}
      selected={selected}
      onSelect={(at) => {
        setSelected(at)
        onSelect(at)
      }}
    />
  )
}

const meta = preview.meta({
  component: ComboTimeline,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div style={{ padding: 'var(--space-24)', background: 'var(--color-panel)' }}>
      <Controlled {...args} />
    </div>
  ),
  args: { timeline: timelineOf(C1), selected: 8, onSelect: fn() },
})

/** The community combo: pressing a skill, or Prev. step and Next step, shows its details. */
export const Combo = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('Step 9 of 21')).toBeVisible()
    await expect(canvas.getByText(/^Cut short by Ghost Claw/)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Next step' }))
    await expect(args.onSelect).toHaveBeenLastCalledWith(9)
    await expect(canvas.getByText('Step 10 of 21')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^Step 1, / }))
    await expect(canvas.getByText('No buff is up when it starts')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Prev. step' })).toBeDisabled()
  },
})

/** Times in frames, zoomed in. */
export const FramesAndZoom = meta.story({
  name: 'Frames and zoom',
  args: { selected: 18 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Frames' }))
    await expect(canvas.getByText('Frames, 60 a second')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'More zoom' }))
    await userEvent.click(canvas.getByRole('button', { name: 'More zoom' }))
    await expect(canvas.getByText('300%')).toBeVisible()
    // The selected step, near the end, is brought into view, once the new width is measured.
    await waitFor(async () => {
      const track = canvas.getByRole('group', { name: /^Timeline/ }).getBoundingClientRect()
      const step = canvas.getByRole('button', { name: /^Step 19, / }).getBoundingClientRect()
      await expect(step.left).toBeGreaterThanOrEqual(track.left)
      await expect(step.left).toBeLessThan(track.right)
    })
  },
})

/** A wait in the combo, and only the cooldowns of skills used more than once. */
export const Wait = meta.story({
  args: { timeline: timelineOf('SS FB RR SS SF FC BH BM GC M', { waits: true }), selected: 3 },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/^Wait \d/)).toBeVisible()
    await expect(canvas.getByText('Red Rain')).toBeVisible()
    await userEvent.click(canvas.getByRole('switch', { name: 'Only skills used more than once' }))
    await expect(canvas.queryByText('Red Rain')).toBeNull()
  },
})

/** Steps 4 to 10 are drawn where they would stand, and are not counted. */
export const Breaks = meta.story({
  args: { timeline: timelineOf('SS FB RR SS SF FC BH BM GC M'), selected: 3 },
})

/** The wait back to the start, with the buffs and cooldowns of the pass before. */
export const Loop = meta.story({
  args: {
    timeline: timelineOf('M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM', {
      loop: true,
      waits: true,
    }),
    selected: 0,
  },
})

/** A buff that drops, one that is never applied, and a skill with no timings, which is not drawn. */
export const DropsAndNoTimings = meta.story({
  name: 'Drops and no timings',
  args: {
    timeline: timelineOf('SS SF FC BM GC NS CT DC BS EM HA RR ST M'),
    selected: 5,
  },
})

/** Two skills: the text of the end goes after its line. */
export const Short = meta.story({ args: { timeline: timelineOf('SS FB'), selected: 0 } })

export const Empty = meta.story({ args: { timeline: undefined, selected: undefined } })

/** It starts at 300% and scrolls sideways; the names stay. */
export const Phone = Combo.extend({ globals: { viewport: { value: 'phone' } } })
