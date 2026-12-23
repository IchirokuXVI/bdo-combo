import { PlusIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import {
  ApplyDialog,
  type AppliedMessage,
  type ApplyValues,
  type PickedFiles,
} from '../../components/ApplyDialog/ApplyDialog.tsx'
import {
  BackupsDialog,
  type EarlierVersion,
  type ImportRefusal,
} from '../../components/BackupsDialog/BackupsDialog.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { ClassIcon } from '../../components/ClassIcon/ClassIcon.tsx'
import { Card } from '../../components/Card/Card.tsx'
import type { CharacterValues } from '../../components/CharacterCard/CharacterCard.tsx'
import {
  ChangesDialog,
  type BringBackRefusal,
  type Changes,
} from '../../components/ChangesDialog/ChangesDialog.tsx'
import {
  CharactersDialog,
  type FoundCharacter,
  type ListedCharacter,
} from '../../components/CharactersDialog/CharactersDialog.tsx'
import { Dialog } from '../../components/Dialog/Dialog.tsx'
import { ConnectFolderDialog } from '../../components/ConnectFolderDialog/ConnectFolderDialog.tsx'
import {
  DifferenceMessage,
  type Difference,
} from '../../components/DifferenceMessage/DifferenceMessage.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import { FolderBar, type FolderBarState } from '../../components/FolderBar/FolderBar.tsx'
import { LayoutMiniature } from '../../components/LayoutMiniature/LayoutMiniature.tsx'
import { ListSwitch } from '../../components/ListSwitch/ListSwitch.tsx'
import { Menu } from '../../components/Menu/Menu.tsx'
import { Message } from '../../components/Message/Message.tsx'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { RemoveDialog } from '../../components/RemoveDialog/RemoveDialog.tsx'
import {
  SaveDialog,
  type SaveClass,
  type SaveValues,
} from '../../components/SaveDialog/SaveDialog.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { StableLabel } from '../../components/StableLabel/StableLabel.tsx'
import { WrongFolderDialog } from '../../components/WrongFolderDialog/WrongFolderDialog.tsx'
import type { Screen } from '../../data/accountFile.ts'
import type {
  ApplyChoices,
  ApplyFacts,
  ChangedFile,
  PickedKind,
} from '../../data/applyLayout.ts'
import { characterLine, classLine } from '../../data/classLine.ts'
import { useFromFolder } from '../../data/fromFolder.ts'
import type { Applied, ChooseResult, GameRead } from '../../data/gameFolder.ts'
import type { Spacing } from '../../data/layoutEditing.ts'
import { characterGroups, characterLabel, classText } from '../../data/characterGroups.ts'
import { nameOrClass, pickable, type Character } from '../../data/knownCharacters.ts'
import type { Snapshot } from '../../data/snapshots.ts'
import type { BrowseItem } from '../Browse/BrowsePage.tsx'
import styles from './LibraryPage.module.scss'

/** One saved combo, loop or layout, with what its card shows. */
export type LibraryItem = BrowseItem & {
  recordId: string
  /** Whether a combo has a saved layout, or a layout a saved combo. */
  linkedSaved: boolean
  characterIds: readonly string[]
  /** The names of its characters, for the card. */
  characterNames: readonly string[]
  /** The layout Apply layout applies: its own, or the one on a combo's card. None with no layout. */
  apply?: {
    /** The layout's name. */
    layout: string
    /** The combo's name, when the layout is the one on a combo's card. */
    from?: string
    facts: ApplyFacts
    /** Why it cannot be applied: a skill in two cooldown slots (decision 0012, point 6). */
    cannot?: string
  }
}

export type LibraryShow = 'all' | 'combos' | 'layouts'

export type LibraryFilters = {
  show: LibraryShow
  /** A class name, or `''` for all classes. */
  class: string
  /** A character's id, or `''` for all characters. */
  character: string
}

/** The copy in the game's folder, and what is read from it. */
export type LibraryFolder = {
  state: FolderBarState
  /** What was done when the folder and the browser differed, until it is closed. */
  difference?: Difference
  /** How many files in the folder could not be used. */
  unused: number
  onCloseDifference: () => void
  /** Opens the browser's folder window. */
  onChoose: () => Promise<ChooseResult>
  /** Asks for access again, or tries the copy again. */
  onConnectAgain: () => void
  readCharacters: () => Promise<readonly FoundCharacter[]>
  readFace: (number: string) => Promise<ImageBitmap | undefined>
  readVersions: () => Promise<readonly LibraryVersion[]>
}

export type LibraryVersion = EarlierVersion & { snapshot: Snapshot }

export type LibraryBackups = {
  onExport: () => void
  onReadFile: (file: File) => Promise<Snapshot | { refused: ImportRefusal }>
  changesOf: (backup: Snapshot) => Changes
  onBringBack: (
    backup: Snapshot,
    options: { download: boolean },
  ) => Promise<BringBackRefusal | undefined>
}

/** Applying a layout to the game: by the app with the folder, by hand without (decision 0033). */
export type LibraryApplying = {
  /** The Rows and Columns spacing the layout view had last. */
  startSpacing: () => Spacing
  /** The screen the dialog's fields start on, when the game's files do not say it. */
  startScreen: () => Screen
  /** The game's screen and the accounts of its folder, read when the dialog opens. */
  readGame: () => Promise<GameRead>
  /** Writes the game's files. The only thing in the app that does. */
  onApply: (item: LibraryItem, values: ApplyValues) => Promise<Applied>
  /** What is wrong with a file the user picked, or nothing. */
  onCheck: (
    item: LibraryItem,
    kind: PickedKind,
    file: File,
    choices: Pick<ApplyChoices, 'cooldown' | 'quick'>,
  ) => Promise<string | undefined>
  /** Puts the layout into copies of the user's own files; each is downloaded from its own button. */
  onChange: (
    item: LibraryItem,
    values: ApplyChoices,
    files: PickedFiles,
  ) => Promise<{ files: readonly ChangedFile[] } | { refused: string }>
}

export type LibraryPageProps = {
  /** Every saved item, the one changed last first. */
  items: readonly LibraryItem[]
  /** How many saved entries could not be read. */
  unreadable: number
  /**
   * Every character the app knows: those of the folder read last and those
   * with a record, each with the class and spec that count for it.
   */
  characters: readonly Character[]
  /** Every class of the game, for the Class field. */
  classes: readonly string[]
  /** Every class with each of its specs, for a new layout. */
  classSpecs: readonly SaveClass[]
  filters: LibraryFilters
  onFiltersChange: (filters: LibraryFilters) => void
  onGoToBrowse: () => void
  /** Each returns why the change could not be saved. */
  onEdit: (item: LibraryItem, values: SaveValues) => NotSavedReason | undefined
  onRemove: (item: LibraryItem) => NotSavedReason | undefined
  /** Creates an empty layout and opens its page. */
  onCreateLayout: (values: SaveValues) => NotSavedReason | undefined
  /** "New combo": the combo builder with an empty combo. */
  newCombo: {
    /** Whether the builder holds a combo with changes that are not saved: the page asks first. */
    unsaved: () => boolean
    /** Opens the builder with an empty combo of this class and spec. */
    onOpen: (of: SaveClass) => void
  }
  onSaveCharacter: (
    character: ListedCharacter,
    values: CharacterValues,
  ) => NotSavedReason | undefined
  onRemoveCharacter: (character: Character) => NotSavedReason | undefined
  folder: LibraryFolder
  backups: LibraryBackups
  applying: LibraryApplying
}

const showOptions = [
  { id: 'all', label: 'All' },
  { id: 'combos', label: 'Combos' },
  { id: 'layouts', label: 'Layouts' },
] as const

const nouns: Record<LibraryShow, string> = {
  all: 'combos or layouts',
  combos: 'combos',
  layouts: 'layouts',
}

const applyLabels = ['Apply layout', 'No layout to apply'] as const

const itemKind = (item: LibraryItem) => (item.kind === 'layout' ? 'layout' : 'combo')

/** What is open over the page. */
type Open =
  | { dialog: 'edit' | 'remove' | 'apply'; item: LibraryItem }
  | { dialog: 'new layout' }
  | { dialog: 'new combo' }
  | { dialog: 'characters' }
  | { dialog: 'remove character'; character: Character }
  | { dialog: 'backups'; refused?: ImportRefusal }
  | { dialog: 'restore' | 'import'; details: string; backup: Snapshot; changes: Changes }
  // These two go back to the dialog they were opened from, if any.
  | { dialog: 'connect'; back: Open; failed?: boolean }
  | { dialog: 'wrong folder'; back: Open; name: string; inside: boolean }
  | null

function ConnectedCharacters({
  folder,
  ...props
}: { folder: LibraryFolder } & Omit<
  Parameters<typeof CharactersDialog>[0],
  'listed' | 'readFace'
>) {
  const listed = useFromFolder(folder.state.kind, folder.readCharacters)
  return <CharactersDialog {...props} listed={listed} readFace={folder.readFace} />
}

function ConnectedBackups({
  folder,
  onRestore,
  ...props
}: { folder: LibraryFolder; onRestore: (version: LibraryVersion) => void } & Omit<
  Parameters<typeof BackupsDialog>[0],
  'versions' | 'onRestore'
>) {
  const versions = useFromFolder(folder.state.kind, folder.readVersions)
  return (
    <BackupsDialog
      {...props}
      versions={versions}
      onRestore={({ id }) => {
        if (typeof versions !== 'string') onRestore(versions.find((one) => one.id === id)!)
      }}
    />
  )
}

/**
 * Apply layout with the folder's state: the app writes while the folder is
 * connected, and reads the game's screen from it when the dialog opens.
 * Otherwise the user does it by hand.
 */
function ConnectedApply({
  item,
  folder,
  applying,
  characters,
  onApplied,
  onClose,
}: {
  item: LibraryItem
  folder: LibraryFolder
  applying: LibraryApplying
  /** Every character the app knows. */
  characters: readonly Character[]
  onApplied: (message: AppliedMessage) => void
  onClose: () => void
}) {
  const game = useFromFolder(folder.state.kind, applying.readGame)
  // Fixed while the dialog is open: what the page and the browser's screen had when it opened.
  const [start] = useState(() => ({
    spacing: applying.startSpacing(),
    screen: applying.startScreen(),
  }))
  if (!item.apply) return null
  // Every character, grouped as in the key picker, whoever the item is for
  // (owner, 2026-12-22). One is chosen for the user only when it alone has,
  // for sure, the class and spec of the layout.
  const groups = characterGroups(characters, item).map(({ label, characters: inGroup }) => ({
    label,
    characters: inGroup.map((one) => {
      const { id, account } = characters.find(({ number }) => number === one.number)!
      return {
        id,
        account,
        name: characterLabel(one),
        detail: classText(one) || undefined,
        exact:
          one.classes.length === 1 && one.classes[0] === item.class && one.spec === item.spec,
      }
    }),
  }))
  // The accounts of the item's own characters first; none is chosen for the user.
  const first = characters
    .filter(({ id }) => item.characterIds.includes(id))
    .map((one) => one.account)
  const ordered = (accounts: readonly string[]) => [
    ...accounts.filter((number) => first.includes(number)),
    ...accounts.filter((number) => !first.includes(number)),
  ]
  return (
    <ApplyDialog
      layout={item.apply.layout}
      from={item.apply.from}
      facts={item.apply.facts}
      startSpacing={start.spacing}
      startScreen={start.screen}
      way={
        game === 'no folder'
          ? {
              by: 'hand',
              onCheck: (kind, file, choices) => applying.onCheck(item, kind, file, choices),
              onChange: (values, files) => applying.onChange(item, values, files),
            }
          : {
              by: 'folder',
              game:
                typeof game === 'string'
                  ? game
                  : { screen: game.screen, accounts: ordered(game.accounts) },
              groups,
              onApply: (values) => applying.onApply(item, values),
            }
      }
      onApplied={onApplied}
      onClose={onClose}
    />
  )
}

const connectLabels: Partial<Record<FolderBarState['kind'], string>> = {
  off: 'Connect folder',
  ask: 'Allow access',
  failed: 'Try again',
}

/** What removing a character does to its items (mock 45). */
function takenOff(names: readonly string[]): string {
  if (names.length === 0) return 'It is on no saved item.'
  const list = new Intl.ListFormat('en-GB').format(names)
  return names.length === 1
    ? `It is taken off 1 saved item: ${list}. It stays in the Library.`
    : `It is taken off ${names.length} saved items: ${list}. ${names.length === 2 ? 'Both' : 'All'} stay in the Library.`
}

/** The class a new layout starts on: the one filtered by, or the first with skill data. */
function startClass(classSpecs: readonly SaveClass[], chosen: string): SaveClass {
  return (
    classSpecs.find((one) => one.class === chosen) ??
    classSpecs.find((one) => one.class === 'Ninja' && one.spec === 'Succession') ??
    classSpecs[0]
  )
}

/**
 * Everything the user saved, as cards in rows, filtered by list, class and
 * character (mocks 4, 14, 32 and 34). Each can be opened, edited and removed,
 * its layout applied to the game, and an empty layout created. It takes its items and filters from outside and
 * reports changes.
 */
export function LibraryPage({
  items,
  unreadable,
  characters,
  classes,
  classSpecs,
  filters,
  onFiltersChange,
  onGoToBrowse,
  onEdit,
  onRemove,
  onCreateLayout,
  newCombo,
  onSaveCharacter,
  onRemoveCharacter,
  folder,
  backups,
  applying,
}: LibraryPageProps) {
  const [open, setOpen] = useState<Open>(null)
  const [applied, setApplied] = useState<AppliedMessage>()
  const close = () => setOpen(null)

  /** Connect folder explains first; the other two go on at once. */
  function connect(back: Open) {
    if (folder.state.kind === 'off') setOpen({ dialog: 'connect', back })
    else folder.onConnectAgain()
  }
  const connectLabel = connectLabels[folder.state.kind]
  const connectButton = (back: Open) =>
    connectLabel && (
      <Button kind="other" onClick={() => connect(back)}>
        {connectLabel}
      </Button>
    )

  async function choose(back: Open) {
    const result = await folder.onChoose()
    if (result.kind === 'connected') setOpen(back)
    else if (result.kind === 'wrong') setOpen({ dialog: 'wrong folder', back, ...result })
    else if (result.kind === 'failed') setOpen({ dialog: 'connect', back, failed: true })
  }

  async function readFile(file: File) {
    const backup = await backups.onReadFile(file)
    if ('refused' in backup) return setOpen({ dialog: 'backups', refused: backup.refused })
    const changes = backups.changesOf(backup)
    setOpen({ dialog: 'import', details: file.name, backup, changes })
  }

  const itemNames = (id: string) =>
    items.filter((item) => item.characterIds.includes(id)).map((item) => item.name)

  // The button that opened the dialog goes with the removed card, so the
  // focus goes to the list.
  const main = useRef<HTMLElement>(null)
  const [removed, setRemoved] = useState(0)
  useEffect(() => {
    if (removed > 0) main.current?.focus()
  }, [removed])

  const shown = items.filter(
    (item) =>
      (filters.show === 'all' || (filters.show === 'layouts') === (item.kind === 'layout')) &&
      (filters.class === '' || item.class === filters.class) &&
      (filters.character === '' || item.characterIds.includes(filters.character)),
  )

  return (
    <>
      <PageHeader
        title="Library"
        emblem={<Emblem symbol="library" />}
        details={
          <>
            <span className={styles.notPhone}>
              The combos and layouts you saved. They are stored on this PC.
            </span>
            <span className={styles.phoneOnly}>They are stored in this browser.</span>
          </>
        }
        actions={
          <div className={styles.actions}>
            <Button kind="other" onClick={() => setOpen({ dialog: 'characters' })}>
              Characters
            </Button>
            <Button kind="other" onClick={() => setOpen({ dialog: 'backups' })}>
              Backups
            </Button>
            <Menu
              label="Create new"
              look="main"
              button={
                <>
                  <PlusIcon weight="bold" aria-hidden />
                  Create new
                </>
              }
              items={[
                {
                  kind: 'action',
                  label: 'New layout',
                  onSelect: () => setOpen({ dialog: 'new layout' }),
                },
                {
                  kind: 'action',
                  label: 'New combo',
                  onSelect: () =>
                    newCombo.unsaved()
                      ? setOpen({ dialog: 'new combo' })
                      : newCombo.onOpen(startClass(classSpecs, filters.class)),
                },
              ]}
            />
          </div>
        }
      />
      <main ref={main} tabIndex={-1} className={styles.page}>
        <div className={styles.folder}>
          <FolderBar
            state={folder.state}
            onConnect={() => connect(null)}
            onExport={backups.onExport}
          />
          {folder.difference && (
            <DifferenceMessage
              difference={folder.difference}
              onOpenBackups={() => setOpen({ dialog: 'backups' })}
              onClose={folder.onCloseDifference}
            />
          )}
          {folder.unused > 0 && (
            <Message
              kind="information"
              title={`${folder.unused} file${folder.unused === 1 ? '' : 's'} in the game's folder could not be used.`}
            >
              {folder.unused === 1 ? 'It is left as it is' : 'They are left as they are'}. If a newer
              version of the app wrote {folder.unused === 1 ? 'it' : 'them'}, reload the page to get
              that version.
            </Message>
          )}
        </div>

        <div className={styles.filters}>
          <ListSwitch
            label="Show"
            options={showOptions}
            value={filters.show}
            onChange={(id) => onFiltersChange({ ...filters, show: id as LibraryShow })}
          />
          <SelectField
            label="Class"
            search="Search classes"
            pictures
            options={[
              { value: '', label: 'All classes' },
              ...classes.map((name) => ({
                value: name,
                label: name,
                picture: <ClassIcon class={name} />,
              })),
            ]}
            value={filters.class}
            onChange={(value) => onFiltersChange({ ...filters, class: value })}
          />
          <SelectField
            label="Character"
            options={[
              { value: '', label: 'All characters' },
              ...characters
                .filter(({ saved }) => saved)
                .map((one) => ({ value: one.id, label: nameOrClass(one) })),
            ]}
            value={filters.character}
            onChange={(value) => onFiltersChange({ ...filters, character: value })}
          />
        </div>

        {unreadable > 0 && (
          <div className={styles.message}>
            <Message
              kind="information"
              title={`${unreadable} saved item${unreadable === 1 ? '' : 's'} could not be read.`}
            >
              {unreadable === 1 ? 'It is' : 'They are'} kept, not removed. If a newer version of the
              app saved {unreadable === 1 ? 'it' : 'them'}, reload the page to get that version.
            </Message>
          </div>
        )}

        {applied && (
          <div className={styles.message}>
            <Message
              kind="information"
              title={applied.title}
              action={
                <Button kind="minor" onClick={() => setApplied(undefined)}>
                  Close
                </Button>
              }
            >
              {applied.text}
            </Message>
          </div>
        )}

        {shown.length > 0 && (
          <ul className={styles.cards}>
            {shown.map((item) => (
              <li key={item.key}>
                <Card
                  arrangement="row"
                  name={item.name}
                  details={classLine(item)}
                  characters={characterLine(item.characterNames)}
                  problem={
                    item.apply?.cannot
                      ? {
                          what: item.apply.cannot,
                          fix: 'Open it to fix this, then you can apply it.',
                        }
                      : undefined
                  }
                  picture={
                    <LayoutMiniature layout={item.miniature} label={item.layoutName ?? ''} />
                  }
                  href={item.href}
                  actions={
                    <>
                      <Button
                        kind="minor"
                        aria-label={`Edit ${item.name}`}
                        onClick={() => setOpen({ dialog: 'edit', item })}
                      >
                        Edit
                      </Button>
                      <Button
                        kind="minor"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => setOpen({ dialog: 'remove', item })}
                      >
                        Remove
                      </Button>
                      {item.apply && !item.apply.cannot ? (
                        <Button
                          kind="other"
                          aria-label={`Apply layout of ${item.name}`}
                          onClick={() => {
                            setApplied(undefined)
                            setOpen({ dialog: 'apply', item })
                          }}
                        >
                          <StableLabel options={applyLabels} value="Apply layout" />
                        </Button>
                      ) : (
                        <Button kind="unavailable">
                          <StableLabel
                            options={applyLabels}
                            value={item.apply ? 'Apply layout' : 'No layout to apply'}
                          />
                        </Button>
                      )}
                    </>
                  }
                />
              </li>
            ))}
          </ul>
        )}

        {items.length === 0 && (
          <div className={styles.empty}>
            <h2 className={styles.emptyTitle}>Nothing saved yet</h2>
            <p className={styles.emptyText}>
              Save a combo or a layout from Browse, or create a new one.
            </p>
            <Button kind="other" onClick={onGoToBrowse}>
              Go to Browse
            </Button>
          </div>
        )}

        {items.length > 0 && shown.length === 0 && (
          <div className={styles.empty}>
            <h2 className={styles.emptyTitle}>No saved {nouns[filters.show]} match the filters</h2>
            <Button
              kind="other"
              onClick={() => onFiltersChange({ show: 'all', class: '', character: '' })}
            >
              Clear filters
            </Button>
          </div>
        )}
      </main>

      {open?.dialog === 'edit' && (
        <SaveDialog
          task={{
            kind: 'edit',
            item: itemKind(open.item),
            name: open.item.name,
            class: open.item.class,
            characters: open.item.characterIds,
          }}
          characters={pickable(characters)}
          onSave={(values) => onEdit(open.item, values)}
          onClose={close}
        />
      )}
      {open?.dialog === 'apply' && (
        <ConnectedApply
          item={open.item}
          folder={folder}
          applying={applying}
          characters={characters}
          onApplied={(message) => {
            setApplied(message)
            close()
          }}
          onClose={close}
        />
      )}
      {open?.dialog === 'remove' && (
        <RemoveDialog
          name={open.item.name}
          stays={
            !open.item.linkedSaved
              ? 'Nothing else is removed.'
              : itemKind(open.item) === 'combo'
                ? 'Its layouts stay in the Library.'
                : 'Its combos stay in the Library.'
          }
          onRemove={() => {
            const refused = onRemove(open.item)
            if (!refused) setRemoved(removed + 1)
            return refused
          }}
          onClose={close}
        />
      )}
      {open?.dialog === 'new layout' && (
        <SaveDialog
          task={{
            kind: 'new layout',
            classes: classSpecs,
            start: startClass(classSpecs, filters.class),
          }}
          characters={pickable(characters)}
          onSave={onCreateLayout}
          onClose={close}
        />
      )}
      {open?.dialog === 'new combo' && (
        <Dialog
          title="Replace the combo you are building?"
          details="The combo in the combo builder has changes that are not saved. A new combo replaces it."
          action="New combo"
          onAction={() => {
            close()
            newCombo.onOpen(startClass(classSpecs, filters.class))
          }}
          onClose={close}
        />
      )}
      {open?.dialog === 'characters' && (
        <ConnectedCharacters
          folder={folder}
          named={characters
            .filter(({ saved }) => saved)
            .map(({ id, account, number, name, set }) => ({
              id,
              account,
              number,
              name,
              ...set,
              items: itemNames(id).length,
            }))}
          classes={classes}
          connect={connectButton(open)}
          onSave={onSaveCharacter}
          onRemove={({ id }) =>
            setOpen({
              dialog: 'remove character',
              character: characters.find((one) => one.id === id)!,
            })
          }
          onClose={close}
        />
      )}
      {open?.dialog === 'remove character' && (
        <RemoveDialog
          name={nameOrClass(open.character)}
          stays={takenOff(itemNames(open.character.id))}
          onRemove={() => onRemoveCharacter(open.character)}
          onClose={() => setOpen({ dialog: 'characters' })}
        />
      )}
      {open?.dialog === 'backups' && (
        <ConnectedBackups
          folder={folder}
          refused={open.refused}
          connect={connectButton({ dialog: 'backups' })}
          onExport={backups.onExport}
          onImport={(file) => void readFile(file)}
          onRestore={({ at, kind, snapshot }) =>
            setOpen({
              dialog: 'restore',
              details: `${at}. ${kind}.`,
              backup: snapshot,
              changes: backups.changesOf(snapshot),
            })
          }
          onClose={close}
        />
      )}
      {(open?.dialog === 'restore' || open?.dialog === 'import') && (
        <ChangesDialog
          task={open.dialog}
          details={open.details}
          changes={open.changes}
          folder={folder.state.kind === 'connected'}
          onAgree={(options) => backups.onBringBack(open.backup, options)}
          onClose={() => setOpen({ dialog: 'backups' })}
        />
      )}
      {open?.dialog === 'connect' && (
        <ConnectFolderDialog
          failed={open.failed}
          onChoose={() => void choose(open.back)}
          onClose={() => setOpen(open.back)}
        />
      )}
      {open?.dialog === 'wrong folder' && (
        <WrongFolderDialog
          chosen={open.name}
          inside={open.inside}
          onChooseAgain={() => void choose(open.back)}
          onClose={() => setOpen(open.back)}
        />
      )}
    </>
  )
}
