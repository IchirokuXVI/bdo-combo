import { CornersOutIcon, PlusIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import type { AppliedMessage } from '../../components/ApplyDialog/ApplyDialog.tsx'
import {
  ConnectedApply,
  type Applying,
  type ApplyTarget,
} from '../../components/ApplyDialog/ConnectedApply.tsx'
import {
  BackupsDialog,
  type EarlierVersion,
  type ImportRefusal,
} from '../../components/BackupsDialog/BackupsDialog.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { ClassField } from '../../components/ClassField/ClassField.tsx'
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
import {
  GameLayouts,
  type GameLayoutItem,
  type GameLayoutsProps,
} from '../../components/GameLayouts/GameLayouts.tsx'
import { LayoutFullScreen } from '../../components/LayoutFullScreen/LayoutFullScreen.tsx'
import { LayoutMiniature } from '../../components/LayoutMiniature/LayoutMiniature.tsx'
import { ListSwitch } from '../../components/ListSwitch/ListSwitch.tsx'
import { Menu } from '../../components/Menu/Menu.tsx'
import { Message } from '../../components/Message/Message.tsx'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { RemoveDialog } from '../../components/RemoveDialog/RemoveDialog.tsx'
import {
  SaveDialog,
  type GameSaveTask,
  type SaveClass,
  type SaveValues,
} from '../../components/SaveDialog/SaveDialog.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { StableLabel } from '../../components/StableLabel/StableLabel.tsx'
import { WrongFolderDialog } from '../../components/WrongFolderDialog/WrongFolderDialog.tsx'
import type { ClassSpec } from '../../data/classes.ts'
import { characterLine, classLine, className, classNames } from '../../data/classLine.ts'
import { useFromFolder } from '../../data/fromFolder.ts'
import type { ChooseResult } from '../../data/gameFolder.ts'
import { nameOrClass, pickable, type Character } from '../../data/knownCharacters.ts'
import type { Snapshot } from '../../data/snapshots.ts'
import type { BrowseItem, ShownLayout } from '../Browse/BrowsePage.tsx'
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
  apply?: ApplyTarget
}

export type LibraryShow = 'all' | 'combos' | 'layouts'

/** The class and spec shown, one at a time, and the filters of its items. */
export type LibraryFilters = ClassSpec & {
  show: LibraryShow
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

/** Applying the layout of an item: `Applying`, told which item. */
export type LibraryApplying = Pick<Applying, 'startSpacing' | 'startScreen' | 'readGame'> & {
  [Does in 'onApply' | 'onCheck' | 'onChange']: (
    item: LibraryItem,
    ...args: Parameters<Applying[Does]>
  ) => ReturnType<Applying[Does]>
}

/** The layouts of the game's folder, and saving one (decision 0054). */
export type LibraryGame = Omit<GameLayoutsProps, 'onSave' | 'saved'> & {
  /** What the Save dialog asks for a layout. */
  taskOf: (item: GameLayoutItem) => GameSaveTask
  /** Saves a copy: the id of its record, or why it could not. */
  onSave: (item: GameLayoutItem, values: SaveValues) => { id: string } | { notSaved: NotSavedReason }
  /** Opens a saved copy, by the id of its record. */
  onOpenSaved: (recordId: string) => void
}

export type LibraryPageProps = {
  /** Every saved item, the one changed last first. */
  items: readonly LibraryItem[]
  /** What the full screen of a layout's card shows. */
  layoutOf: (item: LibraryItem) => ShownLayout | undefined
  /** The section "In the game". None while the folder is not connected. */
  game?: LibraryGame
  /** How many saved entries could not be read. */
  unreadable: number
  /**
   * Every character the app knows: those of the folder read last and those
   * with a record, each with the class and spec that count for it.
   */
  characters: readonly Character[]
  /** Every class of the game, for the Class field of Characters. */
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
  | { dialog: 'full screen'; item: LibraryItem; layout: ShownLayout }
  | { dialog: 'save game'; layout: GameLayoutItem; task: GameSaveTask }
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

/**
 * What the user saved for one class and spec, as cards in rows, filtered by
 * list and character (mocks 14, 32, 34 and 159), under the layouts of the game while its
 * folder is connected (mocks 78 to 81). Each can be opened, edited and removed,
 * its layout applied to the game, and an empty layout created. It takes its items and filters from outside and
 * reports changes.
 */
export function LibraryPage({
  items,
  layoutOf,
  game,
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
  const [savedGame, setSavedGame] = useState<{ name: string; id: string }>()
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

  const of: ClassSpec = { class: filters.class, spec: filters.spec }
  const ofClass = items.filter((item) => item.class === of.class && item.spec === of.spec)
  const shown = ofClass.filter(
    (item) =>
      (filters.show === 'all' || (filters.show === 'layouts') === (item.kind === 'layout')) &&
      (filters.character === '' || item.characterIds.includes(filters.character)),
  )

  return (
    <>
      <PageHeader
        title="Saved"
        emblem={<Emblem symbol="library" />}
        fields={
          <ClassField
            value={of}
            // An item has only characters of its own class.
            onChange={(next) =>
              onFiltersChange({
                ...filters,
                ...next,
                character: next.class === of.class ? filters.character : '',
              })
            }
            note={
              <>
                <span className={styles.notPhone}>
                  The combos and layouts you saved. They are stored on this PC.
                </span>
                <span className={styles.phoneOnly}>They are stored in this browser.</span>
              </>
            }
          />
        }
        actions={
          <>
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
                      : newCombo.onOpen(of),
                },
              ]}
            />
          </>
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

        {game && (
          <div className={styles.game}>
            <GameLayouts
              {...game}
              onSave={(layout) => {
                setSavedGame(undefined)
                setOpen({ dialog: 'save game', layout, task: game.taskOf(layout) })
              }}
              saved={
                savedGame && {
                  name: savedGame.name,
                  onOpen: () => game.onOpenSaved(savedGame.id),
                }
              }
            />
          </div>
        )}

        <div className={game ? `${styles.filters} ${styles.besideTitle}` : styles.filters}>
          {game && <h2 className={styles.title}>Saved in the app</h2>}
          <ListSwitch
            label="Show"
            options={showOptions}
            value={filters.show}
            onChange={(id) => onFiltersChange({ ...filters, show: id as LibraryShow })}
          />
          <SelectField
            label="Character"
            options={[
              { value: '', label: 'All characters' },
              ...characters
                .filter((one) => one.saved && one.classes.includes(of.class))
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
                      {item.kind === 'layout' && (
                        <Button
                          kind="other"
                          aria-label={`Full screen, ${item.name}`}
                          title="Full screen"
                          onClick={() => {
                            const layout = layoutOf(item)
                            if (layout) setOpen({ dialog: 'full screen', item, layout })
                          }}
                        >
                          <CornersOutIcon weight="bold" />
                        </Button>
                      )}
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

        {items.length > 0 && ofClass.length === 0 && (
          <div className={styles.empty}>
            <h2 className={styles.emptyTitle}>Nothing saved for {className(of)} yet</h2>
            <p className={styles.emptyText}>You have saved items for {classNames(items)}.</p>
            <Button kind="other" onClick={onGoToBrowse}>
              Go to Browse
            </Button>
          </div>
        )}

        {ofClass.length > 0 && shown.length === 0 && (
          <div className={styles.empty}>
            <h2 className={styles.emptyTitle}>No saved {nouns[filters.show]} match the filters</h2>
            <Button
              kind="other"
              onClick={() => onFiltersChange({ ...of, show: 'all', character: '' })}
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
      {open?.dialog === 'apply' && open.item.apply && (
        <ConnectedApply
          target={open.item.apply}
          item={open.item}
          folder={folder.state.kind}
          applying={{
            ...applying,
            onApply: (...args) => applying.onApply(open.item, ...args),
            onCheck: (...args) => applying.onCheck(open.item, ...args),
            onChange: (...args) => applying.onChange(open.item, ...args),
          }}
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
      {open?.dialog === 'full screen' && (
        <LayoutFullScreen
          name={open.item.name}
          details={classLine(open.item)}
          slots={open.layout.slots}
          spacing={open.layout.spacing}
          onClose={close}
        />
      )}
      {open?.dialog === 'save game' && game && (
        <SaveDialog
          task={open.task}
          characters={pickable(characters)}
          onSave={(values) => {
            const result = game.onSave(open.layout, values)
            if ('notSaved' in result) return result.notSaved
            setSavedGame({ name: values.name, id: result.id })
            return undefined
          }}
          onClose={close}
        />
      )}
      {open?.dialog === 'new layout' && (
        <SaveDialog
          task={{
            kind: 'new layout',
            classes: classSpecs,
            start: of,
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
            newCombo.onOpen(of)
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
