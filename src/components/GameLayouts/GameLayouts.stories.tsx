import { expect, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { layoutPageData } from '../../data/comboPage.ts'
import { sampleFace } from '../CharacterCard/sampleFace.ts'
import { GameLayouts, type GameLayoutItem } from './GameLayouts.tsx'

// Made-up characters on the real layouts of the app (layouts.json).
const slotsOf = (id: string) => layoutPageData(`ninja-succession:${id}`)!.layout!.slots
const named = (slots: GameLayoutItem['slots']): GameLayoutItem['slots'] =>
  slots.map(({ name, dx, dy }) => ({
    name,
    dx,
    dy,
    tile: { text: name, label: 'No character chosen' },
  }))
const sample = (letter: string, number: string) => ({
  account: '1',
  number,
  name: `Sample Ninja ${letter}`,
  classes: ['Ninja'],
  spec: 'Succession',
})

const general: GameLayoutItem = {
  id: 'general',
  name: 'General',
  inUse: true,
  slots: slotsOf('freestyle'),
}
const preset1: GameLayoutItem = {
  id: 'preset1',
  name: 'Preset 1',
  slots: slotsOf('c1'),
  known: { name: 'C1: community combo', saved: false, others: 0, extra: 0 },
}
const preset2: GameLayoutItem = {
  id: 'preset2',
  name: 'Preset 2',
  // An item in a quick slot and a slot with nothing in it.
  slots: slotsOf('c1').map((slot, i) =>
    i < 2
      ? {
          name: slot.name,
          dx: slot.dx,
          dy: slot.dy,
          tile: i === 0 ? { text: 'Item', label: 'Item' } : { text: '', label: 'Empty' },
        }
      : slot,
  ),
  known: { name: 'Boss layout', saved: true, others: 4, extra: 2 },
}
const preset3: GameLayoutItem = { id: 'preset3', name: 'Preset 3', slots: [] }

const meta = preview.meta({
  component: GameLayouts,
  args: {
    layouts: [general, preset1, preset2, preset3],
    onReadAgain: fn(),
    character: {
      characters: [
        sample('A', '1'),
        sample('B', '2'),
        { account: '1', number: '1234567', classes: ['Kunoichi', 'Ninja'] },
      ],
      chosen: '1',
      onChoose: fn(),
      readFace: sampleFace,
    },
    onOpen: fn(),
    onSave: fn(),
  },
  // The width of the page at 1440 px.
  decorators: [(Story) => <div style={{ width: 'var(--width-page)', maxWidth: '100%' }}><Story /></div>],
})

/** Mocks 78 and 79: pressing a small one shows it big, and General takes its place. */
export const ShowAPreset = meta.story({
  name: 'Show a preset',
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole('button', { name: /^Preview Preset 3/ })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: /^Preview Preset 1/ }))
    await expect(canvas.getByRole('heading', { name: 'Preset 1' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Open it, C1: community combo' }))
    await expect(args.onOpen).toHaveBeenCalledWith(preset1)
    await userEvent.click(canvas.getByRole('button', { name: 'Save Preset 1' }))
    await expect(args.onSave).toHaveBeenCalledWith(preset1)
    await userEvent.click(canvas.getByRole('button', { name: /^Preview General/ }))
    await expect(canvas.getByRole('heading', { name: 'General' })).toBeVisible()
  },
})

/** Another character is chosen from the list, where one with no name shows its number. */
export const ChooseACharacter = meta.story({
  name: 'Choose a character',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Show the skills of' }))
    await userEvent.click(canvas.getByRole('option', { name: /Number 1234567/ }))
    await expect(args.character.onChoose).toHaveBeenCalledWith('1234567')
  },
})

/** Mock 82: the full screen shows what a slot holds while it is pointed at. */
export const FullScreen = meta.story({
  name: 'Full screen',
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Full screen, General' }))
    const dialog = within(canvas.getByRole('dialog', { name: 'General, full screen' }))
    const first = general.slots.find(({ name }) => name.startsWith('Q'))!
    await userEvent.hover(dialog.getByRole('img', { name: new RegExp(`^${first.name},`) }))
    await expect(await dialog.findByText(first.skillName!)).toBeVisible()
    await userEvent.click(dialog.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull())
  },
})

/** Mock 80: with no character the slots show their names. */
export const NoCharacterChosen = meta.story({
  name: 'No character chosen',
  args: {
    layouts: [general, preset1, preset2, preset3].map((one) => ({
      ...one,
      slots: named(one.slots),
    })),
    character: {
      characters: [sample('A', '1'), sample('B', '2')],
      chosen: undefined,
      onChoose: fn(),
      readFace: sampleFace,
    },
  },
})

/** The Library has General with the same skills, so there is no Save. Just saved. */
export const JustSaved = meta.story({
  name: 'Just saved',
  args: {
    layouts: [
      {
        ...general,
        known: { name: 'General', saved: true, others: 0, extra: 0 },
        nothingToSave: true,
      },
      preset2,
      preset3,
      { ...preset3, id: 'preset4' },
    ],
    saved: { name: 'General', onOpen: fn() },
  },
})

/** Mock 86. */
export const TwoAccounts = meta.story({
  name: 'Two accounts',
  args: { account: { accounts: ['1234', '5678'], chosen: '1234', onChoose: fn() } },
})

/** Mock 86. */
export const CharacterNotRead = meta.story({
  name: 'Character not read',
  args: {
    layouts: [general, preset1, preset3, preset3].map((one, i) => ({
      ...one,
      id: String(i),
      slots: named(one.slots),
    })),
    character: {
      characters: [sample('A', '1')],
      chosen: '1',
      onChoose: fn(),
      failed: true,
      readFace: sampleFace,
    },
  },
})

/** Mock 86. */
export const NoCharacterFound = meta.story({
  name: 'No character found',
  args: {
    layouts: [general, preset1, preset3, preset3].map((one, i) => ({
      ...one,
      id: String(i),
      slots: named(one.slots),
    })),
    character: { characters: [], chosen: undefined, onChoose: fn(), readFace: sampleFace },
  },
})

/** Mock 86. */
export const Reading = meta.story({ args: { layouts: 'reading' } })

/** Mock 86. */
export const NotRead = meta.story({
  name: 'Not read',
  args: { layouts: { failed: undefined } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }))
    await expect(args.onReadAgain).toHaveBeenCalledOnce()
  },
})
