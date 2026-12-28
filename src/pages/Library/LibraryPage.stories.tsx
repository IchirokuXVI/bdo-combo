import { useState } from 'react'
import { expect, fn, mocked, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { CLASS_SPECS, CLASSES, FIRST_CLASS } from '../../data/classes.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import { layoutPageData } from '../../data/comboPage.ts'
import { knownCharacters } from '../../data/knownCharacters.ts'
import { libraryItems } from '../../data/savedItems.ts'
import {
  newLayout,
  saveCombo,
  saveLayout,
  type Making,
  type SavedRecord,
} from '../../data/savedRecords.ts'
import { sampleFace } from '../../components/CharacterCard/sampleFace.ts'
import type { BringBackRefusal } from '../../components/ChangesDialog/ChangesDialog.tsx'
import type { Applied, ChooseResult } from '../../data/gameFolder.ts'
import {
  LibraryPage,
  type LibraryFolder,
  type LibraryGame,
  type LibraryPageProps,
} from './LibraryPage.tsx'

// The real C1, B3 and freestyle layout, saved one minute apart, and an empty
// new layout, for made-up characters.
let count = 0
const next = (): Making => {
  count++
  return { now: new Date(Date.UTC(2026, 11, 19, 10, count)), newId: () => `story-${count}` }
}
const character = (number: string, name: string): SavedRecord => ({
  format: 'bdo-combo-item',
  version: 1,
  id: `character-${number}`,
  kind: 'character',
  updatedAt: '2026-12-19T09:00:00.000Z',
  data: { account: '1', number, name, class: 'Ninja' },
})
const people = ['A', 'B', 'C', 'D', 'E'].map((letter, i) =>
  character(String(i + 1), `Sample Ninja ${letter}`),
)
const combo = (id: string, characters: string[]) => {
  const [source] = COMBO_SOURCES
  const entry = source.file.combos.find((one) => one.id === id)!
  const make = next()
  let part = 0
  return saveCombo(
    [],
    { from: `${source.folder}/${id}`, class: source.class, spec: source.spec, entry },
    LAYOUTS.links,
    { name: entry.name, characters },
    { ...make, newId: () => `${make.newId()}-${part++}` },
  )
}
const freestyle = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:freestyle')!
const all = people.map(({ id }) => id)
// The freestyle layout with the skill of its first cooldown slot in a second one.
const freeSlot = [...Array(20).keys()].find((n) => !freestyle.cd.some(({ slot }) => slot === n))!
const twice = { ...freestyle, cd: [...freestyle.cd, { ...freestyle.cd[0], slot: freeSlot, dx: 0, dy: 0 }] }
const withDuplicate = saveLayout([], twice, { name: 'Layout with a skill twice', characters: [] }, next())
const records: SavedRecord[] = [
  ...people,
  newLayout({ name: 'New layout', class: 'Warrior', spec: 'Awakening', characters: [] }, next()),
  ...combo('B3', []),
  ...saveLayout([], freestyle, { name: freestyle.name, characters: all }, next()),
  ...combo('C1', all.slice(0, 2)),
]

// Keeps the filters, as the app's wrapper does, so a story shows the result.
function Controlled(props: LibraryPageProps) {
  const [filters, setFilters] = useState(props.filters)
  const [items, setItems] = useState(props.items)
  return (
    <LibraryPage
      {...props}
      items={items}
      filters={filters}
      onFiltersChange={(changed) => {
        setFilters(changed)
        props.onFiltersChange(changed)
      }}
      onRemove={(item) => {
        const refused = props.onRemove(item)
        if (!refused) setItems(items.filter((one) => one !== item))
        return refused
      }}
    />
  )
}

// What the skills of the four in the game tell: the user set the class of
// each, and for the first the skills agree.
const found = [
  { account: '1', number: '1', classes: ['Ninja'], spec: 'Succession' },
  { account: '1', number: '2', classes: ['Ninja'] },
  { account: '1', number: '3', classes: ['Kunoichi', 'Ninja'] },
  { account: '1', number: '4', classes: [] },
]

const saves = () => fn((): NotSavedReason | undefined => undefined)

const notConnected: LibraryFolder = {
  state: { kind: 'off' },
  unused: 0,
  onCloseDifference: fn(),
  onChoose: fn(async (): Promise<ChooseResult> => ({ kind: 'connected' })),
  onConnectAgain: fn(),
  // Characters 1 to 4 are in the game; the fifth named one is not any more.
  readCharacters: async () => found,
  readFace: sampleFace,
  readVersions: async () => [
    {
      id: 'one',
      at: '17 December 2026, 19:02',
      kind: 'Start of the day',
      items: 2,
      snapshot: { records: [], unreadable: 0 },
    },
  ],
}
const connected: LibraryFolder = {
  ...notConnected,
  state: { kind: 'connected', lastCopy: 'today at 14:32' },
}

const characters = knownCharacters(records, found)

// The freestyle layout as General of the game, and nothing in the presets.
const game: LibraryGame = {
  layouts: ['General', 'Preset 1', 'Preset 2', 'Preset 3'].map((name, i) => ({
    id: name,
    name,
    inUse: i === 0,
    slots: i === 0 ? layoutPageData(freestyle.id)!.layout!.slots : [],
  })),
  onReadAgain: fn(),
  character: { characters, chosen: '1', onChoose: fn(), readFace: sampleFace },
  onOpen: fn(),
  taskOf: ({ name }) => ({
    kind: 'from game',
    layout: name,
    slots: 33,
    character: {
      id: 'character-1',
      name: 'Sample Ninja A',
      classes: [{ class: 'Ninja', spec: 'Succession' }],
      help: () => '20 cooldown slots, and 13 quick slots.',
    },
    classes: CLASS_SPECS,
    start: { class: 'Ninja', spec: 'Succession' },
  }),
  onSave: fn(() => ({ id: 'story-saved' })),
  onOpenSaved: fn(),
}

const meta = preview.meta({
  component: LibraryPage,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Controlled {...args} />,
  args: {
    items: libraryItems(records, characters),
    layoutOf: () => layoutPageData(freestyle.id)!.layout!,
    unreadable: 0,
    characters,
    classes: CLASSES,
    classSpecs: CLASS_SPECS,
    filters: { ...FIRST_CLASS, show: 'all', character: '' },
    onFiltersChange: fn(),
    onGoToBrowse: fn(),
    onEdit: saves(),
    onRemove: saves(),
    onCreateLayout: saves(),
    newCombo: { unsaved: () => false, onOpen: fn() },
    onSaveCharacter: saves(),
    onRemoveCharacter: saves(),
    folder: notConnected,
    backups: {
      onExport: fn(),
      onReadFile: fn(async (file: File) =>
        file.name.startsWith('bdo-combo-data')
          ? { records: [], unreadable: 0 }
          : { refused: 'other' as const },
      ),
      changesOf: () => ({
        added: ['Boss opener'],
        replaced: ['Community combo'],
        unchanged: ['New layout'],
        unreadable: 0,
      }),
      onBringBack: fn(async (): Promise<BringBackRefusal | undefined> => undefined),
    },
    applying: {
      startSpacing: () => ({ rows: 0, columns: 0 }),
      startScreen: () => ({ width: 2560, height: 1440, uiScale: 1 }),
      readGame: async () => ({
        screen: { width: 3440, height: 1440, uiScale: 1 },
        accounts: ['1'],
      }),
      onApply: fn(
        async (): Promise<Applied> => ({
          kind: 'applied',
          account: '1',
          copy: 'bdo-combo-data\\game-backups\\2026-12-22 21-14-05',
        }),
      ),
      onCheck: fn(async (): Promise<string | undefined> => undefined),
      onChange: fn(async () => ({ files: [] })),
    },
  },
})

/** Mock 4: the item changed last first. */
export const SavedItems = meta.story({ name: 'Saved items' })

/** Mock 14. */
export const NothingSaved = meta.story({
  name: 'Nothing saved',
  args: { items: [], characters: [] },
})

export const FiltersMatchNothing = meta.story({
  name: 'Filters match nothing',
  args: { filters: { ...FIRST_CLASS, show: 'combos', character: 'character-3' } },
})

/** Mock 159: the saved items are of other classes, and the page says which. */
export const NothingForThisClass = meta.story({
  name: 'Nothing saved for this class',
  args: { filters: { class: 'Kunoichi', spec: 'Awakening', show: 'all', character: '' } },
})

export const OneItemNotRead = meta.story({ name: 'One item not read', args: { unreadable: 1 } })

/** Mock 50. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})

/** A character shows every item that has it; another class forgets the character and shows its own items. */
export const FilterByCharacter = meta.story({
  name: 'Filter by character',
  play: async ({ canvas, userEvent }) => {
    const names = () => canvas.queryAllByRole('article').length
    await userEvent.click(canvas.getByRole('combobox', { name: 'Character' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Sample Ninja B' }))
    await expect(names()).toBe(2)
    await userEvent.click(canvas.getByRole('button', { name: 'Combos' }))
    await expect(names()).toBe(1)
    await userEvent.click(canvas.getByRole('button', { name: 'All' }))
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Warrior, Awakening' }))
    await expect(names()).toBe(1)
    await expect(canvas.getByRole('combobox', { name: 'Character' })).toHaveTextContent(
      'All characters',
    )
  },
})

/** Remove asks first; then the card goes and the focus stays on the list. */
export const RemoveAnItem = meta.story({
  name: 'Remove an item',
  play: async ({ canvas, userEvent }) => {
    const open = { name: 'Open Community combo' }
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Community combo' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(canvas.getByRole('link', open)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Community combo' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.queryByRole('link', open)).toBeNull()
    await expect(canvas.getByRole('main')).toHaveFocus()
  },
})

/** Mock 32: a layout with a skill in two cooldown slots says why, and cannot be applied. */
export const LayoutThatCannotBeApplied = meta.story({
  name: 'A layout that cannot be applied',
  args: { items: libraryItems([...records, ...withDuplicate], characters) },
  play: async ({ canvas }) => {
    const card = within(
      canvas.getByRole('heading', { name: 'Layout with a skill twice' }).closest('article')!,
    )
    await expect(card.getByText(/is in two cooldown slots\.$/)).toBeVisible()
    await expect(card.getByRole('button', { name: 'Apply layout' })).toBeDisabled()
  },
})

/** With the folder the app writes the files, and the page says what was applied and where the copy is. */
export const ApplyALayout = meta.story({
  name: 'Apply a layout',
  args: { folder: connected },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: `Apply layout of ${freestyle.name}` }),
    )
    const dialog = within(await canvas.findByRole('dialog', { name: 'Apply layout' }))
    await dialog.findByText('3440 x 1440, interface scale 100%')
    await userEvent.click(dialog.getByRole('switch', { name: /cooldown slots/ }))
    // Five Ninjas with no known spec: none is chosen for the user.
    await userEvent.click(dialog.getByRole('combobox', { name: 'Character' }))
    await userEvent.click(dialog.getByRole('option', { name: /Sample Ninja A/ }))
    await userEvent.click(dialog.getByRole('checkbox', { name: 'Black Desert is closed' }))
    await userEvent.click(dialog.getByRole('button', { name: 'Apply layout' }))
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull())
    await expect(
      canvas.getByText('Applied to General of account 1, and to Sample Ninja A.'),
    ).toBeVisible()
  },
})

/** Without the folder the same button asks for the user's own file. */
export const ApplyByHand = meta.story({
  name: 'Apply a layout by hand',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: `Apply layout of ${freestyle.name}` }),
    )
    const dialog = within(await canvas.findByRole('dialog', { name: 'Apply layout' }))
    await expect(dialog.getByRole('button', { name: 'Choose your gamevariable.xml' })).toBeVisible()
    await expect(dialog.queryByRole('checkbox', { name: 'Black Desert is closed' })).toBeNull()
  },
})

/** Mock 41. */
export const FolderConnected = meta.story({
  name: 'Folder connected, the two sides had differed',
  args: {
    folder: {
      ...connected,
      difference: { fromFolder: 2, toFolder: 1, replaced: 1 },
      unused: 1,
    },
  },
})

/** Connecting explains first, then says when the wrong folder was chosen. */
export const ConnectTheFolder = meta.story({
  name: 'Connect the folder',
  beforeEach: ({ args }) => {
    mocked(args.folder.onChoose)
      .mockImplementationOnce(async () => ({ kind: 'cancelled' }))
      .mockImplementationOnce(async () => ({ kind: 'wrong', name: 'UserCache', inside: true }))
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect folder' }))
    const choose = canvas.getByRole('button', { name: 'Choose folder' })
    await userEvent.click(choose)
    await expect(choose).toBeVisible()
    await userEvent.click(choose)
    await expect(await canvas.findByRole('alert')).toHaveTextContent('You chose UserCache.')
    await userEvent.click(canvas.getByRole('button', { name: 'Choose again' }))
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull())
  },
})

/** Removing a character names its items, and Cancel goes back to Characters. */
export const RemoveACharacter = meta.story({
  name: 'Remove a character',
  args: { folder: connected },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Characters' }))
    const remove = { name: 'Remove Sample Ninja E' }
    await userEvent.click(await canvas.findByRole('button', remove))
    await expect(canvas.getByRole('dialog')).toHaveTextContent(
      'It is taken off 1 saved item: Freestyle: strings in rows, grouped by role.',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await userEvent.click(await canvas.findByRole('button', remove))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(args.onRemoveCharacter).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('dialog', { name: 'Characters' })).toBeVisible()
  },
})

/** A file of another app is refused; a right one, and a version, ask before they change anything. */
export const ImportAndRestore = meta.story({
  name: 'Import and restore',
  args: { folder: connected },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Backups' }))
    const input = () => canvas.getByLabelText('File to import')
    await userEvent.upload(input(), new File(['{}'], 'other.json'))
    await expect(await canvas.findByRole('alert')).toHaveTextContent('That file was not imported.')
    await userEvent.upload(input(), new File(['{}'], 'bdo-combo-data 2026-12-10.json'))
    await canvas.findByRole('dialog', { name: 'Import this file?' })
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(args.backups.onBringBack).not.toHaveBeenCalled()
    await userEvent.click(await canvas.findByRole('button', { name: /^Restore 17 December/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Restore' }))
    await expect(await canvas.findByRole('dialog', { name: 'Backups' })).toBeVisible()
    await expect(args.backups.onBringBack).toHaveBeenCalledOnce()
  },
})

/** New combo opens the builder with an empty combo of the class the Library shows. */
export const NewCombo = meta.story({
  name: 'New combo',
  args: { filters: { class: 'Kunoichi', spec: 'Awakening', show: 'all', character: '' } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Create new' }))
    await userEvent.click(canvas.getByRole('button', { name: 'New combo' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(args.newCombo.onOpen).toHaveBeenCalledWith({
      class: 'Kunoichi',
      spec: 'Awakening',
    })
  },
})

/** The builder holds changes that are not saved: New combo asks before it replaces them. */
export const NewComboAsksFirst = meta.story({
  name: 'New combo, asks first',
  args: { newCombo: { unsaved: () => true, onOpen: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Create new' }))
    await userEvent.click(canvas.getByRole('button', { name: 'New combo' }))
    const dialog = within(
      canvas.getByRole('dialog', { name: 'Replace the combo you are building?' }),
    )
    await expect(args.newCombo.onOpen).not.toHaveBeenCalled()
    await userEvent.click(dialog.getByRole('button', { name: 'New combo' }))
    await expect(args.newCombo.onOpen).toHaveBeenCalledWith({ class: 'Ninja', spec: 'Succession' })
  },
})

/** Mocks 78 and 84: a layout from the game is saved, and the page says how to open the copy. */
export const LayoutsFromTheGame = meta.story({
  name: 'Layouts from the game',
  args: { folder: connected, game },
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Saved in the app' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Save General' }))
    const dialog = within(canvas.getByRole('dialog', { name: 'Save layout' }))
    await userEvent.click(dialog.getByRole('button', { name: 'Save to Library' }))
    await expect(canvas.getByText('Saved to your Library as "General".')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Open it' }))
    await expect(game.onOpenSaved).toHaveBeenCalledWith('story-saved')
  },
})

/** A layout's card opens the layout over the whole window. */
export const FullScreenFromACard = meta.story({
  name: 'Full screen from a card',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: `Full screen, ${freestyle.name}` }))
    await expect(
      canvas.getByRole('dialog', { name: `${freestyle.name}, full screen` }),
    ).toBeVisible()
  },
})
