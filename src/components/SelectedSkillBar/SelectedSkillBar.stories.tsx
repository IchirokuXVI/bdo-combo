import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SelectedSkillBar } from './SelectedSkillBar.tsx'

// Half Moon Slash of Kunoichi Awakening before Halo.
const HALF_MOON_SLASH = {
  landed: 2,
  of: 2,
  ends: [
    { hits: 0, seconds: 0.08, keeps: 0 },
    { hits: 1, seconds: 0.21, keeps: 1 },
    { hits: 2, seconds: 0.44 },
  ],
}

const meta = preview.meta({
  component: SelectedSkillBar,
  args: {
    title: '1. Half Moon Slash',
    text: 'Takes 0.44 s, cut short by Halo (1.02 s in full)',
    hits: HALF_MOON_SLASH,
    onHits: fn(),
    onClone: fn(),
    onRemove: fn(),
  },
})

/** A skill that the next one can cut short after 0, 1 or all of its hits. */
export const Selected = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const hits = canvas.getByRole('combobox', { name: 'Hits' })
    await expect(hits).toHaveTextContent('2 of 2')
    await userEvent.click(hits)
    // The one it lands already changes nothing.
    await userEvent.click(canvas.getByRole('option', { name: /^2 of 2/ }))
    await expect(args.onHits).not.toHaveBeenCalled()
    await userEvent.click(hits)
    await userEvent.click(canvas.getByRole('option', { name: /^1 of 2/ }))
    await expect(args.onHits).toHaveBeenCalledWith(expect.objectContaining({ keeps: 1 }))

    await userEvent.click(canvas.getByRole('button', { name: 'Clone' }))
    await expect(args.onClone).toHaveBeenCalledOnce()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
  },
})

/** The list of hits, each with the time the skill then takes. */
export const HitsOpen = meta.story({
  name: 'Hits, open',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Hits' }))
    await expect(canvas.getAllByRole('option')).toHaveLength(3)
  },
})

/** Nothing selected, so nothing can be changed, cloned or removed. */
export const NothingSelected = meta.story({
  name: 'Nothing selected',
  args: { title: undefined, text: undefined, hits: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No skill selected')).toBeVisible()
    await expect(canvas.getByRole('combobox', { name: 'Hits' })).toHaveAttribute('aria-disabled', 'true')
    for (const name of ['Clone', 'Remove']) {
      await expect(canvas.getByRole('button', { name })).toBeDisabled()
    }
  },
})

/** The last skill, one before a wait, or one the next skill can follow at one moment only. */
export const OneNumberOfHits = meta.story({
  name: 'Only one number of hits',
  args: { title: '8. Lunar Dash', text: 'Takes 0.71 s', hits: { landed: 3, of: 3 } },
})

/** A skill whose data does not say when its hits land, or that has none. */
export const HitsNotKnown = meta.story({
  name: 'Hits not known',
  args: {
    title: '4. Ghost Step III',
    text: 'No timings. It adds no time and no damage.',
    hits: undefined,
  },
})

/** Mock 20: while a skill is dragged, Remove is where it can be dropped. */
export const DropHere = meta.story({
  name: 'Drop here to remove',
  args: { drop: 'ready' },
})

/** Mock 67: the longest name of the skill table is cut with dots; nothing else moves. */
export const LongestName = meta.story({
  name: 'Longest name',
  args: {
    title: '1. Prime: Residual Lightning: High Voltage III',
    text: 'No timings for this class yet. It adds no time and no damage.',
    hits: { landed: 10, of: 12 },
  },
})

/** On a phone the text is above, then the hits, then the two buttons share a row. */
export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })
