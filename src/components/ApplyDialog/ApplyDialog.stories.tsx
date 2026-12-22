import { expect, fn, mocked } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { applyFacts } from '../../data/applyLayout.ts'
import type { Applied } from '../../data/gameFolder.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import { ApplyDialog, type ApplyWay } from './ApplyDialog.tsx'

// The real C1 layout and its skills; the characters, files and folders are made up.
const layout = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const facts = applyFacts({
  layout: { ...layout, keys: { 1: { keyCode: 49 }, 2: { keyCode: 50 }, 3: { keyCode: 56, alt: true } } },
  skills: COMBO_SOURCES[0].file.skills,
})
const ninjas = ['A', 'B'].map((letter) => ({ id: letter, name: `Sample Ninja ${letter}` }))
const COPY = 'bdo-combo-data\\game-backups\\2026-12-22 21-14-05'

const withFolder = (way: Partial<Extract<ApplyWay, { by: 'folder' }>> = {}): ApplyWay => ({
  by: 'folder',
  screen: { width: 3440, height: 1440, uiScale: 1 },
  characters: ninjas,
  onApply: fn(async (): Promise<Applied> => ({ kind: 'applied', copy: COPY })),
  ...way,
})
const byHand = (way: Partial<Extract<ApplyWay, { by: 'hand' }>> = {}): ApplyWay => ({
  by: 'hand',
  onCheck: fn(async (): Promise<string | undefined> => undefined),
  onDownload: fn(async (_, files) => ({
    downloaded: [files.account.name, ...(files.character ? [files.character.name] : [])],
  })),
  ...way,
})
const file = (name: string) => new File(['<UIData Version="2"/>'], name)

const meta = preview.meta({
  component: ApplyDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    layout: layout.name,
    from: 'Community combo',
    facts,
    startSpacing: { rows: 0, columns: 0 },
    startScreen: { width: 2560, height: 1440, uiScale: 1 },
    way: withFolder(),
    onApplied: fn(),
    onClose: fn(),
  },
})

/** Mock 69 as it opens: General, nothing of the character, the tick box not ticked. */
export const WithTheFolder = meta.story({ name: 'With the folder' })

/** Nothing is written until the user says the game is closed. */
export const NotAvailableUntilTheGameIsClosed = meta.story({
  name: 'Not available until the game is closed',
  play: async ({ args, canvas, userEvent }) => {
    const way = args.way as Extract<ApplyWay, { by: 'folder' }>
    await expect(canvas.getByRole('button', { name: 'Apply layout' })).toBeDisabled()
    await expect(way.onApply).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Black Desert is closed' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Apply layout' }))
    await expect(way.onApply).toHaveBeenCalledExactlyOnceWith({
      target: 'general',
      spacing: { rows: 0, columns: 0 },
      screen: { width: 3440, height: 1440, uiScale: 1 },
      cooldown: false,
      quick: false,
      character: undefined,
    })
    await expect(args.onApplied).toHaveBeenCalledExactlyOnceWith({
      title: 'Applied to General.',
      text: `Start the game to see it. The files as they were are in ${COPY}.`,
    })
  },
})

/** A choice about the character asks which one, and the summary names what is written. */
export const AlsoTheCharacter = meta.story({
  name: 'Also the slots and keys of a character',
  args: {
    way: withFolder({ screen: { width: 2560, height: 1440, uiScale: 1 } }),
    startSpacing: { rows: 20, columns: 20 },
  },
  play: async ({ args, canvas, userEvent }) => {
    const way = args.way as Extract<ApplyWay, { by: 'folder' }>
    await expect(canvas.queryByRole('combobox', { name: 'Character' })).toBeNull()
    await userEvent.click(canvas.getByRole('radio', { name: 'Preset 1' }))
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.click(canvas.getByRole('switch', { name: /quick slots/ }))
    await userEvent.click(canvas.getByRole('combobox', { name: 'Character' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Sample Ninja B' }))
    await expect(
      canvas.getByText(/^This writes the places of all 40 slots to Preset 1/),
    ).toHaveTextContent(
      `On Sample Ninja B it puts a skill in ${facts.cooldownSlots} cooldown slots and ` +
        `${facts.quickSlots} quick slots, and sets the key of 3 quick slots. ` +
        'Every other slot and key of the character stays as it is.',
    )
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Black Desert is closed' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Apply layout' }))
    await expect(way.onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ target: 'preset1', cooldown: true, quick: true, character: 'B' }),
    )
  },
})

/** Mock 71: with no character of the class, only the places can be applied. */
export const NoCharacterToPick = meta.story({
  name: 'No character to pick',
  args: { way: withFolder({ characters: [] }) },
})

/** Mock 71: the app has no number for a skill of the quick slots. */
export const SkillWithNoNumber = meta.story({
  name: 'A skill with no number',
  args: {
    facts: { ...facts, noQuick: "The app does not know the game's number of Ghost Step." },
  },
})

/** Mock 71: the game wrote its file after the dialog opened. Nothing is written. */
export const FileChanged = meta.story({
  name: 'The file changed since it was read',
  args: { way: withFolder({ onApply: fn(async (): Promise<Applied> => ({ kind: 'changed' })) }) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Black Desert is closed' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Apply layout' }))
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'The file changed since it was read.Nothing was written. Close the game and try again.',
    )
    await expect(args.onApplied).not.toHaveBeenCalled()
  },
})

/** Mock 71: the second file could not be written. The message says which one was, and where the copy is. */
export const WriteFailed = meta.story({
  name: 'The write failed part way',
  args: {
    way: withFolder({
      onApply: fn(
        async (): Promise<Applied> => ({
          kind: 'failed',
          failed: "the character's file",
          written: ["the account's file"],
          copy: COPY,
        }),
      ),
    }),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Black Desert is closed' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Apply layout' }))
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      `The character's file could not be written.The account's file was written. The files as they were are in ${COPY}.`,
    )
  },
})

/** The game's folder has no size for the screen: the dialog asks, as by hand. */
export const ScreenNotInTheFolder = meta.story({
  name: 'The screen is not in the folder',
  args: { way: withFolder({ screen: 'unknown' }) },
})

/** Mock 70: no folder. The user picks their own file, downloads the changed one and gets the steps. */
export const ByHand = meta.story({
  name: 'By hand',
  args: { way: byHand() },
  play: async ({ args, canvas, userEvent }) => {
    const way = args.way as Extract<ApplyWay, { by: 'hand' }>
    await expect(canvas.getByRole('button', { name: 'Download' })).toBeDisabled()
    await userEvent.upload(
      canvas.getByLabelText('Choose your gamevariable.xml', { selector: 'input' }),
      file('gamevariable.xml'),
    )
    await canvas.findByText('gamevariable.xml, 1 KB')
    await userEvent.click(canvas.getByRole('button', { name: 'Download' }))
    await expect(await canvas.findByRole('status')).toHaveTextContent('1 file was downloaded.')
    await expect(canvas.getByRole('list')).toHaveTextContent('Close Black Desert.')
    await expect(way.onDownload).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible()
  },
})

/** Mock 70: a file that is not the character's is refused where it was picked, and nothing can be downloaded. */
export const ByHandFileRefused = meta.story({
  name: 'By hand, a file that cannot be used',
  args: { way: byHand() },
  beforeEach: ({ args }) => {
    const way = args.way as Extract<ApplyWay, { by: 'hand' }>
    mocked(way.onCheck).mockImplementation(async (kind) =>
      kind === 'character' ? 'The file has no SkillCoolTimeSlot block.' : undefined,
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.upload(
      canvas.getByLabelText('Choose your gamevariable.xml', { selector: 'input' }),
      file('gamevariable.xml'),
    )
    await userEvent.upload(
      canvas.getByLabelText("Choose the character's gameVariable.xml", { selector: 'input' }),
      file('gameVariable_lobby.xml'),
    )
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'This file cannot be used.The file has no SkillCoolTimeSlot block.',
    )
    await expect(canvas.getByRole('button', { name: 'Download' })).toBeDisabled()
  },
})

/** Mock 72: a phone has no folder, so by hand only. */
export const Phone = meta.story({
  args: { way: byHand() },
  globals: { viewport: { value: 'phone' } },
})
