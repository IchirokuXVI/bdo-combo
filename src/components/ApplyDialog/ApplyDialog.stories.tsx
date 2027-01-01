import { expect, fn, mocked, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { applyFacts } from '../../data/applyLayout.ts'
import type { Applied } from '../../data/gameFolder.ts'
import { knownNotes } from '../../data/ownSkillTexts.ts'
import { LAYOUTS } from '../../data/researchData.ts'
import { ApplyDialog, type ApplyWay } from './ApplyDialog.tsx'

// The real C1 layout and its skills; the characters, accounts, files and folders are made up.
const layout = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const facts = {
  ...applyFacts({
    layout: {
      ...layout,
      keys: { 1: { keyCode: 49 }, 2: { keyCode: 50 }, 3: { keyCode: 56, alt: true } },
    },
    skills: knownNotes(layout),
  }),
  // The inputs come from the tooltips, which a story does not load.
  texts: 17,
  unsureTexts: [],
  noInputs: undefined,
}
// Only A has, for sure, the class and spec of the layout: B's spec is not known.
const ninjas = ['A', 'B'].map((letter) => ({
  id: letter,
  name: `Sample Ninja ${letter}`,
  detail: letter === 'A' ? 'Ninja, Succession' : 'Ninja',
  account: '1000001',
  exact: letter === 'A',
}))
const groups = [
  { label: 'Ninja', characters: ninjas },
  {
    label: 'Other classes',
    characters: [{ id: 'K', name: 'Sample Kunoichi', detail: 'Kunoichi, Awakening', account: '1000001' }],
  },
]
const COPY = 'bdo-combo-data\\game-backups\\2026-12-22 21-14-05'
const game = { screen: { width: 3440, height: 1440, uiScale: 1 }, accounts: ['1000001'] }

type Folder = Extract<ApplyWay, { by: 'folder' }>
type Hand = Extract<ApplyWay, { by: 'hand' }>

const withFolder = (way: Partial<Folder> = {}): ApplyWay => ({
  by: 'folder',
  game,
  groups,
  onApply: fn(async (): Promise<Applied> => ({ kind: 'applied', account: '1000001', copy: COPY })),
  ...way,
})
const failing = (result: Applied) => withFolder({ onApply: fn(async () => result) })
const downloads = { account: fn(), character: fn() }
const byHand = (way: Partial<Hand> = {}): ApplyWay => ({
  by: 'hand',
  onCheck: fn(async (): Promise<string | undefined> => undefined),
  onChange: fn(async (_, files) => ({
    files: [
      { kind: 'account' as const, name: files.account.name, onDownload: downloads.account },
      ...(files.character
        ? [{ kind: 'character' as const, name: files.character.name, onDownload: downloads.character }]
        : []),
    ],
  })),
  ...way,
})
const file = (name: string) => new File(['<UIData Version="2"/>'], name)
const closed = { name: 'Black Desert is closed' }
const apply = { name: 'Apply layout' }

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
  beforeEach: () => {
    downloads.account.mockClear()
    downloads.character.mockClear()
  },
})

/** Mock 69 as it opens: General, nothing of the character, the tick box not ticked. */
export const WithTheFolder = meta.story({ name: 'With the folder' })

/** Nothing is written until the user says the game is closed. */
export const NotAvailableUntilTheGameIsClosed = meta.story({
  name: 'Not available until the game is closed',
  play: async ({ args, canvas, userEvent }) => {
    const way = args.way as Folder
    await expect(canvas.getByRole('button', apply)).toBeDisabled()
    await expect(way.onApply).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect(way.onApply).toHaveBeenCalledExactlyOnceWith({
      target: 'general',
      spacing: { rows: 0, columns: 0 },
      screen: { width: 3440, height: 1440, uiScale: 1 },
      cooldown: false,
      inputs: false,
      quick: false,
      character: undefined,
      account: '1000001',
    })
    await expect(args.onApplied).toHaveBeenCalledExactlyOnceWith({
      title: 'Applied to General of account 1000001.',
      text: `Start the game to see it. The files as they were are in ${COPY}.`,
    })
  },
})

/** Mock 69: the summary says exactly what the choices write, and to whom. */
export const SummarySaysWhatIsWritten = meta.story({
  name: 'The summary says what is written',
  args: {
    way: withFolder({ game: { ...game, screen: { width: 2560, height: 1440, uiScale: 1 } } }),
    startSpacing: { rows: 20, columns: 20 },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Preset 1' }))
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.click(canvas.getByRole('switch', { name: /quick slots/ }))
    await expect(canvas.getByText(/^This writes the places/)).toHaveTextContent(
      `This writes the places of the ${facts.shown} slots the layout uses to Preset 1, ` +
        `and hides the other ${40 - facts.shown}. ` +
        `On Sample Ninja A it puts a skill in ${facts.cooldownSlots} cooldown slots and ` +
        `${facts.quickSlots} quick slots, and sets the key of 3 quick slots. ` +
        `It empties the other ${20 - facts.cooldownSlots} cooldown slots, and deletes the notes it can find for them. ` +
        'Every other quick slot and key of the character stays as it is.',
    )
  },
})

/** Only the slots of a choice that is on are counted: one of the three here is a cooldown slot. */
export const SummarySaysWhatStaysHidden = meta.story({
  name: 'The summary says which slots stay hidden',
  args: { facts: { ...facts, notShown: { cooldown: 1, quick: 2 } } },
  play: async ({ canvas, userEvent }) => {
    const summary = canvas.getByText(/^This writes the places/)
    await expect(summary).not.toHaveTextContent('hidden')
    await userEvent.click(canvas.getByRole('switch', { name: /quick slots/ }))
    await expect(summary).toHaveTextContent(
      '2 of these slots stay hidden: they are not on the layout.',
    )
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await expect(summary).toHaveTextContent('3 of these slots stay hidden')
  },
})

/** The skill inputs go under the cooldown slots, so they can be chosen only with those. */
export const SkillInputs = meta.story({
  name: 'Skill inputs in the game',
  play: async ({ args, canvas, userEvent }) => {
    const inputs = () => canvas.getByRole('switch', { name: 'Show skill inputs in-game' })
    const cooldown = canvas.getByRole('switch', { name: 'Update the cooldown slots on my character' })
    await expect(inputs()).toBeDisabled()
    await userEvent.click(cooldown)
    await userEvent.click(inputs())
    await expect(canvas.getByText(/^This writes the places/)).toHaveTextContent(
      'It shows the input of 17 skills under their cooldown slots, in place of any note there.',
    )
    await userEvent.click(cooldown)
    await expect(inputs()).toBeDisabled()
    await expect(inputs()).not.toBeChecked()
    await userEvent.click(cooldown)
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect((args.way as Folder).onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ cooldown: true, inputs: true, quick: false }),
    )
  },
})

/** The user's own notes have characters the game does not know: a warning, and the layout is applied anyway. */
export const SkillInputsNotShownProperly = meta.story({
  name: 'Skill inputs the game may not show properly',
  args: {
    startSpacing: { rows: 25, columns: 0 },
    facts: {
      ...facts,
      unsureTexts: [
        { name: 'Fox Claw', text: '⇧ + E' },
        { name: 'Ghost Step', text: '↖ twice' },
      ],
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.click(canvas.getByRole('switch', { name: 'Show skill inputs in-game' }))
    await expect(canvas.queryByText('Fox Claw: ⇧ + E')).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Show texts' }))
    await expect(canvas.getByText('Fox Claw: ⇧ + E')).toBeVisible()
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect((args.way as Folder).onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ cooldown: true, inputs: true }),
    )
  },
})

/** No skill of the cooldown slots has an input: there is nothing to show. */
export const SkillInputsNotAvailable = meta.story({
  name: 'No skill inputs to show',
  args: {
    facts: {
      ...facts,
      texts: 0,
      noInputs: 'The app knows no input of the skills in the cooldown slots.',
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await expect(canvas.getByRole('switch', { name: 'Show skill inputs in-game' })).toBeDisabled()
  },
})

/** The inputs raise Rows to 25% while they are on, and say so. */
export const SkillInputsRaiseRows = meta.story({
  name: 'Skill inputs adjust the row spacing',
  args: { startSpacing: { rows: 10, columns: 5 } },
  play: async ({ args, canvas, userEvent }) => {
    const rows = within(canvas.getByRole('group', { name: 'Rows' }))
    const inputs = canvas.getByRole('switch', { name: 'Show skill inputs in-game' })
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.click(inputs)
    await expect(rows.getByRole('status')).toHaveTextContent('25%')
    await userEvent.click(inputs)
    await expect(rows.getByRole('status')).toHaveTextContent('10%')
    await userEvent.click(inputs)
    await expect(canvas.getByText(/^Your row spacing was adjusted to 25%/)).toBeVisible()
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect((args.way as Folder).onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ inputs: true, spacing: { rows: 25, columns: 5 } }),
    )
  },
})

/** "Leave it at 10%" puts Rows back, and it is not raised again. */
export const SkillInputsLeaveRows = meta.story({
  name: 'Skill inputs, row spacing left as it was',
  args: { startSpacing: { rows: 10, columns: 5 } },
  play: async ({ args, canvas, userEvent }) => {
    const inputs = canvas.getByRole('switch', { name: 'Show skill inputs in-game' })
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.click(inputs)
    await userEvent.click(canvas.getByRole('button', { name: 'Leave it at 10%' }))
    await expect(canvas.queryByText(/^Your row spacing was adjusted/)).toBeNull()
    await expect(inputs).toHaveFocus()
    await userEvent.click(inputs)
    await userEvent.click(inputs)
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect((args.way as Folder).onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ inputs: true, spacing: { rows: 10, columns: 5 } }),
    )
  },
})

/** A choice about the character asks which one, and that one's slots are written. */
export const AnotherCharacter = meta.story({
  name: 'Another character',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.click(canvas.getByRole('combobox', { name: 'Character' }))
    await userEvent.click(canvas.getByRole('option', { name: /Sample Ninja B/ }))
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect((args.way as Folder).onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ cooldown: true, character: 'B', account: undefined }),
    )
  },
})

/** Mock 71: with two accounts and no character, the app does not guess: the user chooses. */
export const TwoAccounts = meta.story({
  name: 'Two accounts',
  args: { way: withFolder({ game: { ...game, accounts: ['1000001', '1000002'] } }) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await expect(canvas.getByRole('button', apply)).toBeDisabled()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Account' }))
    await userEvent.click(canvas.getByRole('option', { name: '1000002' }))
    await expect(canvas.getByText(/^This writes the places/)).toHaveTextContent(
      'to General of account 1000002',
    )
    await userEvent.click(canvas.getByRole('button', apply))
    await expect((args.way as Folder).onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ account: '1000002', character: undefined }),
    )
  },
})

/**
 * Two characters have the layout's class and spec, so none is chosen for the
 * user (owner, 2026-12-22), and nothing is applied until one is.
 */
export const NoCharacterChosenAtTheStart = meta.story({
  name: 'No character chosen at the start',
  args: {
    way: withFolder({
      groups: [{ label: 'Ninja', characters: ninjas.map((one) => ({ ...one, exact: true })) }],
    }),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await expect(canvas.getByRole('combobox', { name: 'Character' })).toHaveTextContent(
      'Choose a character',
    )
    await expect(canvas.getByRole('button', apply)).toBeDisabled()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Character' }))
    await userEvent.click(canvas.getByRole('option', { name: /Sample Ninja B/ }))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect((args.way as Folder).onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ character: 'B' }),
    )
  },
})

/** Mock 71: with no character at all, only the places can be applied. */
export const NoCharacterToPick = meta.story({
  name: 'No character to pick',
  args: { way: withFolder({ groups: [] }) },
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
  args: { way: failing({ kind: 'changed' }) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'The file changed since it was read.Nothing was written. Close the game and try again.',
    )
    await expect(args.onApplied).not.toHaveBeenCalled()
  },
})

/** With a choice off, the message says what was not compared, and never that the whole layout is there. */
export const PlacesAlreadyThere = meta.story({
  name: 'The places are already there',
  args: { way: failing({ kind: 'same', account: '1000001' }) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect(args.onApplied).toHaveBeenCalledExactlyOnceWith({
      title: 'Nothing was written: what you chose to apply is already in General of account 1000001.',
      text:
        'Not compared: the cooldown slots and their skill inputs, and the quick slots and their keys. ' +
        'To apply them too, turn on their choice.',
    })
  },
})

/** After an attempt that wrote nothing, the user confirms again that the game is closed. */
export const AsksAgainAfterAFailedAttempt = meta.story({
  name: 'Asks again after a failed attempt',
  args: { way: failing({ kind: 'changed' }) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await canvas.findByRole('alert')
    await expect(canvas.getByRole('checkbox', closed)).not.toBeChecked()
    await expect(canvas.getByRole('button', apply)).toBeDisabled()
  },
})

/** Mock 71: the second file could not be written. The message says which one was, and where the copy is. */
export const WriteFailed = meta.story({
  name: 'The write failed part way',
  args: {
    way: failing({
      kind: 'failed',
      failed: "the character's file",
      unchecked: false,
      written: ["the account's file"],
      copy: COPY,
      copyName: 'character 2000001 gameVariable.xml',
      home: 'the folder of character 2000001, inside UserCache\\1000001',
    }),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      `The character's file could not be written.It is as it was. The account's file was written. The files as they were are in ${COPY}.`,
    )
  },
})

/** A file was put in place and could not be read back: the message does not say it is as it was. */
export const WrittenButNotChecked = meta.story({
  name: 'Written, but not checked',
  args: {
    way: failing({
      kind: 'failed',
      failed: "the account's file",
      unchecked: true,
      written: [],
      copy: COPY,
      copyName: 'account 1000001 gamevariable.xml',
      home: 'UserCache\\1000001',
    }),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', closed))
    await userEvent.click(canvas.getByRole('button', apply))
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      "The account's file was written, but the app could not check it." +
        'It may not hold what was meant. No other game file was changed. Before you start the game, put the copy back: ' +
        `"account 1000001 gamevariable.xml" from ${COPY}, as "gamevariable.xml" in UserCache\\1000001.`,
    )
  },
})

/** The game's folder has no size for the screen: the dialog asks, as by hand. */
export const ScreenNotInTheFolder = meta.story({
  name: 'The screen is not in the folder',
  args: { way: withFolder({ game: { accounts: ['1000001'] } }) },
})

/** The folder could not be read when the dialog opened: it says so, and nothing can be applied. */
export const FolderNotRead = meta.story({
  name: 'The folder could not be read',
  args: { way: withFolder({ game: 'failed' }) },
})

/** Mock 70: no folder. The user picks their own file; nothing is downloaded until its own button is pressed. */
export const ByHand = meta.story({
  name: 'By hand',
  args: { way: byHand() },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Prepare the files' })).toBeDisabled()
    await userEvent.upload(
      canvas.getByLabelText('Choose your gamevariable.xml', { selector: 'input' }),
      file('gamevariable.xml'),
    )
    await canvas.findByText('gamevariable.xml, 1 KB')
    await userEvent.click(canvas.getByRole('button', { name: 'Prepare the files' }))
    const download = await canvas.findByRole('button', {
      name: "Download the account's gamevariable.xml",
    })
    await expect(downloads.account).not.toHaveBeenCalled()
    await userEvent.click(download)
    await expect(downloads.account).toHaveBeenCalledOnce()
  },
})

/** Mock 70: each of the two files has its own button, beside where that file goes. */
export const ByHandTwoFiles = meta.story({
  name: 'By hand, two files',
  args: { way: byHand() },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch', { name: /cooldown slots/ }))
    await userEvent.upload(
      canvas.getByLabelText('Choose your gamevariable.xml', { selector: 'input' }),
      file('gamevariable.xml'),
    )
    await userEvent.upload(
      canvas.getByLabelText("Choose the character's gameVariable.xml", { selector: 'input' }),
      file('gameVariable.xml'),
    )
    await canvas.findByText('gameVariable.xml, 1 KB')
    await userEvent.click(canvas.getByRole('button', { name: 'Prepare the files' }))
    await userEvent.click(
      await canvas.findByRole('button', { name: "Download the character's gameVariable.xml" }),
    )
    await expect(downloads.character).toHaveBeenCalledOnce()
    await expect(downloads.account).not.toHaveBeenCalled()
  },
})

/** Mock 70: a file that is not the character's is refused where it was picked, and nothing can be prepared. */
export const ByHandFileRefused = meta.story({
  name: 'By hand, a file that cannot be used',
  args: { way: byHand() },
  beforeEach: ({ args }) => {
    mocked((args.way as Hand).onCheck).mockImplementation(async (kind) =>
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
    await expect(canvas.getByRole('button', { name: 'Prepare the files' })).toBeDisabled()
  },
})

/** A picked file that can no longer be read says so, in place of doing nothing. */
export const ByHandFileGone = meta.story({
  name: 'By hand, a file that can no longer be read',
  args: {
    way: byHand({
      onChange: fn(async () => {
        throw new DOMException('The file changed on the disk', 'NotReadableError')
      }),
    }),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(
      canvas.getByLabelText('Choose your gamevariable.xml', { selector: 'input' }),
      file('gamevariable.xml'),
    )
    await canvas.findByText('gamevariable.xml, 1 KB')
    await userEvent.click(canvas.getByRole('button', { name: 'Prepare the files' }))
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'The file could not be read.Choose it again.',
    )
  },
})

/** Mock 72: a phone has no folder, so by hand only. */
export const Phone = meta.story({
  args: { way: byHand() },
  globals: { viewport: { value: 'phone' } },
})
