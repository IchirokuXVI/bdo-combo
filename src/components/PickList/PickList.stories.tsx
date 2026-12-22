import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { pickListRows, researchedSkills } from '../../data/builderView.ts'
import {
  fromSeq,
  placeWaits,
  skillPicks,
  stringPicks,
} from '../../data/comboBuilder.ts'
import { methodData } from '../../data/dpsMethod.ts'
import { COMBO_SOURCES, type CombosFile } from '../../data/researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { PickList } from './PickList.tsx'

// The real rows, worked out by the app, with Melee AP +20 up for 6 s.
const file = combosFile as CombosFile
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills)
const skills = researchedSkills(COMBO_SOURCES[0], data)
const options = { effectsUp: { AP: 6 } }
function rows(seq: string, kind: 'string' | 'skill', waits = false) {
  let steps = fromSeq(seq)
  if (waits) steps = placeWaits(steps, false, data, options)
  const picks = kind === 'string' ? stringPicks(file) : skillPicks(file, data)
  return pickListRows({ steps, loop: false, waits }, picks, skills, options)
}

const MOCK_5 = 'SS FB RR SF FC BH BM GC SS M'

const meta = preview.meta({
  component: PickList,
  args: { label: 'Single skills', rows: rows(MOCK_5, 'skill'), onAdd: fn() },
})

/**
 * Mock 5: after Shuriken Malice. Evasive Malice and Shadow Stomp are faster,
 * the skills on cooldown say when they are ready, and the movement skills
 * have no timings.
 */
export const SingleSkills = meta.story({
  name: 'Single skills',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Blade Spin/ }))
    await expect(args.onAdd).toHaveBeenCalledWith('BS')
    const fox = canvas.getByRole('button', { name: /^Fox Claw/ })
    await expect(fox).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(fox)
    await expect(args.onAdd).toHaveBeenCalledOnce()
  },
})

/** Mock 5: the strings, each with its icons on a line of their own. */
export const Strings = meta.story({
  args: { label: 'Strings', rows: rows(MOCK_5, 'string') },
})

/** Mock 60: nothing added yet, so every row can be added. */
export const EmptyCombo = meta.story({
  name: 'Empty combo',
  args: { label: 'Strings', rows: rows('', 'string') },
})

/** Mock 63: with waits on, a skill on cooldown adds a wait and can be added. */
export const WaitsOn = meta.story({
  name: 'Waits on',
  args: { rows: rows('SS FB RR SS SF FC BH BM GC M', 'skill', true) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Ghost Claw.*Adds a wait of 10\.9 s/ }))
    await expect(args.onAdd).toHaveBeenCalledWith('GC')
  },
})

/** Mock 66: a class with no data, its skills by name with no timings. */
export const ClassWithoutData = meta.story({
  name: 'A class with no data',
  args: {
    rows: [
      'Access Awakening Requirement',
      'Absolute: Ankle Cutter',
      "Assassin's Trail",
      'Awakening: Crimson Sah Chakram',
      'Absolute: Black Moonlight',
      'Prime: Residual Lightning: High Voltage III',
    ].map((name, i) => ({
      id: String(3100 + i),
      name,
      icons: [{ code: String(3100 + i) }],
      available: true,
    })),
  },
})

/** Mock 68: one column on a phone. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { label: 'Strings', rows: rows(MOCK_5, 'string') },
})
