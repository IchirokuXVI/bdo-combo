import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { characterGroups } from '../../data/characterGroups.ts'
import { comboPageData } from '../../data/comboPage.ts'
import type { KeysRead } from '../../data/importKeys.ts'
import { slotNumber } from '../../data/layoutEditing.ts'
import type { SlotKeys } from '../../data/quickSlotKeys.ts'
import { LAYOUTS } from '../../data/researchData.ts'
import { Button } from '../Button/Button.tsx'
import { sampleFace } from '../CharacterCard/sampleFace.ts'
import { SAMPLE_NUMBER, sampleCharacters } from '../KeyDialog/sampleCharacters.ts'
import { ImportKeysDialog, type ImportFrom } from './ImportKeysDialog.tsx'

// The quick slots of C1's layout (layouts.json), Q1 to Q13, with their skills.
const shipped = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const skills = Object.fromEntries(
  comboPageData('ninja-succession', 'C1')!.layout!.quickSlots.map(({ name, skill }) => [
    slotNumber(name),
    skill,
  ]),
)

const digit = (slot: number) => ({ keyCode: slot === 10 ? 48 : 48 + slot })

// Story data: the layout has 1 to 0 on Q1 to Q10, as mock 28.
const layoutKeys: SlotKeys = Object.fromEntries(
  Array.from({ length: 10 }, (_, i) => [i + 1, digit(i + 1)]),
)

// Story data: Sample Ninja A has F1 and F2 on Q6 and Q7, and no key on Q10 to Q13.
const keysOfA: SlotKeys = {
  ...Object.fromEntries([1, 2, 3, 4, 5, 8, 9].map((slot) => [slot, digit(slot)])),
  6: { keyCode: 112 },
  7: { keyCode: 113 },
}

// Sample Ninja C: the grave accent (code 192) on Q2, which a quick slot cannot have; 1 on Q1 and on Q3; ALT + F5 on Q4.
const keysOfC: SlotKeys = { 1: digit(1), 2: { keyCode: 192 }, 3: digit(1), 4: { keyCode: 116, alt: true } }

const read = (keys: SlotKeys) => async (): Promise<KeysRead> => ({ keys })

const fromFolder = (more: Partial<Extract<ImportFrom, { by: 'folder' }>> = {}): ImportFrom => ({
  by: 'folder',
  groups: characterGroups(sampleCharacters, { class: 'Ninja', spec: 'Succession' }),
  start: SAMPLE_NUMBER,
  onRead: async ({ number }) => {
    if (number === SAMPLE_NUMBER) return { keys: keysOfA }
    if (number === '1000003') return { keys: keysOfC }
    if (number === '1000002') {
      return { refused: 'The ShortcutKey block is of version 14. The app knows only version 15.' }
    }
    throw new Error('Story data has the keys of three characters')
  },
  readFace: sampleFace,
  ...more,
})

const fromFile = (onRead: (file: File) => Promise<KeysRead>, connect = true): ImportFrom => ({
  by: 'file',
  onRead,
  connect: connect ? <Button kind="other">Connect folder</Button> : undefined,
})

const file = () => new File(['<ShortcutKey Version="15"/>'], 'gameVariable.xml')
const fileInput = "Choose the character's gameVariable.xml"

const meta = preview.meta({
  component: ImportKeysDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    slots: { qs: shipped.qs, keys: layoutKeys },
    skills,
    from: fromFolder(),
    onImport: fn(),
    onClose: fn(),
  },
})

/**
 * Mock 28: Sample Ninja A has F1 and F2 on Q6 and Q7 and no key on Q10, so Q10
 * ends with none. Import keybinds gives the keys of the character.
 */
export const FromACharacter = meta.story({
  name: 'From a character',
  play: async ({ args, canvas, userEvent }) => {
    const q6 = await canvas.findByText(/Malicious Cut: now/)
    await expect(q6.closest('li')).toHaveTextContent('Q6, Prime: Malicious Cut: now 6, after F1')
    const q10 = canvas.getAllByText(/Shuriken Malice IV: now/)[0]
    await expect(q10.closest('li')).toHaveTextContent('Q10, Prime: Shuriken Malice IV: now 0, after No key')
    await userEvent.click(canvas.getByRole('button', { name: 'Import keybinds' }))
    await expect(args.onImport).toHaveBeenCalledWith(keysOfA)
  },
})

/** Every character is listed, whatever its class, in the groups of the key picker. */
export const AnotherCharacter = meta.story({
  name: 'Choose another character',
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(/Malicious Cut: now/)
    await userEvent.click(canvas.getByRole('combobox', { name: 'Character' }))
    await expect(canvas.getByRole('option', { name: 'Sample Witch, Witch, Awakening' })).toBeVisible()
    await userEvent.click(canvas.getByRole('option', { name: 'Sample Ninja C, Ninja, Awakening' }))
    await expect(await canvas.findByText('2 keys are left out')).toBeVisible()
  },
})

/**
 * A key a quick slot cannot have, and a key the character has on two quick
 * slots, are left out: the slot ends with no key, and the dialog says why.
 */
export const KeysLeftOut = meta.story({
  name: 'Keys left out',
  args: { from: fromFolder({ start: '1000003' }) },
})

/** The layout already has the keys of the character: nothing to import. */
export const NothingToImport = meta.story({
  name: 'Nothing to import',
  args: { slots: { qs: shipped.qs, keys: keysOfA } },
})

/** A `ShortcutKey` block of version 14 is refused, with the reason. */
export const KeysNotRead = meta.story({
  name: 'The keys could not be read',
  args: { from: fromFolder({ start: '1000002' }) },
})

/** While the characters of the game's folder are read. */
export const ReadingCharacters = meta.story({
  name: 'Reading the characters',
  args: { from: fromFolder({ groups: 'reading' }) },
})

/** The game's folder could not be read. */
export const CharactersNotRead = meta.story({
  name: 'The characters could not be read',
  args: { from: fromFolder({ groups: 'failed' }) },
})

/** Mock 73: no folder. Nothing is chosen yet, and nothing can be imported. */
export const NoFolder = meta.story({
  name: 'No folder',
  args: { from: fromFile(read(keysOfA)) },
})

/** Mock 73: the user picks the character's file, sees the keys, and imports them. */
export const FromAFile = meta.story({
  name: 'From a file',
  args: { from: fromFile(read(keysOfA), false) },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Import keybinds' })).toBeDisabled()
    await userEvent.upload(canvas.getByLabelText(fileInput, { selector: 'input' }), file())
    await canvas.findByText('gameVariable.xml, 1 KB')
    // The button is there from the start, but cannot be pressed until the file is read.
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Import keybinds' })).toBeEnabled())
    await userEvent.click(canvas.getByRole('button', { name: 'Import keybinds' }))
    await expect(args.onImport).toHaveBeenCalledWith(keysOfA)
  },
})

/** Mock 74: a file with no `ShortcutKey` block is refused, and nothing can be imported. */
export const FileRefused = meta.story({
  name: 'A file that cannot be used',
  args: {
    from: fromFile(async () => ({ refused: 'The file has no ShortcutKey block.' })),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText(fileInput, { selector: 'input' }), file())
    await expect(await canvas.findByText('The file has no ShortcutKey block.')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Import keybinds' })).toBeDisabled()
  },
})

/** No quick slot on the layout: it has those that get a key (decision 0095, row 13). */
export const NoQuickSlot = meta.story({
  name: 'No quick slot on the layout',
  args: { slots: { qs: [] } },
})

/** Mock 75: at the width of a phone the keys are one column. */
export const Phone = meta.story({
  args: { from: fromFile(read(keysOfC), false) },
  globals: { viewport: { value: 'phone' } },
  // Only to reach the state shown: the keys of a chosen file.
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(canvas.getByLabelText(fileInput, { selector: 'input' }), file())
    await canvas.findByText('2 keys are left out')
  },
})
