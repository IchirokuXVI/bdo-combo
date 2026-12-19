import { PlusIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import { LayoutMiniature } from '../../components/LayoutMiniature/LayoutMiniature.tsx'
import { ListSwitch } from '../../components/ListSwitch/ListSwitch.tsx'
import { Menu } from '../../components/Menu/Menu.tsx'
import { Message } from '../../components/Message/Message.tsx'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { RemoveDialog } from '../../components/RemoveDialog/RemoveDialog.tsx'
import {
  SaveDialog,
  type SaveCharacter,
  type SaveClass,
  type SaveValues,
} from '../../components/SaveDialog/SaveDialog.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { StableLabel } from '../../components/StableLabel/StableLabel.tsx'
import { characterLine, classLine } from '../../data/classLine.ts'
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
}

export type LibraryShow = 'all' | 'combos' | 'layouts'

export type LibraryFilters = {
  show: LibraryShow
  /** A class name, or `''` for all classes. */
  class: string
  /** A character's id, or `''` for all characters. */
  character: string
}

export type LibraryPageProps = {
  /** Every saved item, the one changed last first. */
  items: readonly LibraryItem[]
  /** How many saved entries could not be read. */
  unreadable: number
  characters: readonly SaveCharacter[]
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
  | { dialog: 'edit' | 'remove'; item: LibraryItem }
  | { dialog: 'new layout' }
  | null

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
 * character (mocks 4, 14 and 34). Each can be opened, edited and removed, and
 * an empty layout created. It takes its items and filters from outside and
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
}: LibraryPageProps) {
  const [open, setOpen] = useState<Open>(null)
  const close = () => setOpen(null)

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
        details="The combos and layouts you saved. They are stored on this PC."
        actions={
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
              { kind: 'action', label: 'New combo', unavailable: true },
            ]}
          />
        }
      />
      <main ref={main} tabIndex={-1} className={styles.page}>
        <div className={styles.filters}>
          <ListSwitch
            label="Show"
            options={showOptions}
            value={filters.show}
            onChange={(id) => onFiltersChange({ ...filters, show: id as LibraryShow })}
          />
          <SelectField
            label="Class"
            options={[
              { value: '', label: 'All classes' },
              ...classes.map((name) => ({ value: name, label: name })),
            ]}
            value={filters.class}
            onChange={(value) => onFiltersChange({ ...filters, class: value })}
          />
          <SelectField
            label="Character"
            options={[
              { value: '', label: 'All characters' },
              ...characters.map(({ id, name }) => ({ value: id, label: name })),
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

        {shown.length > 0 && (
          <ul className={styles.cards}>
            {shown.map((item) => (
              <li key={item.key}>
                <Card
                  arrangement="row"
                  name={item.name}
                  details={classLine(item)}
                  characters={characterLine(item.characterNames)}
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
                      <Button kind="unavailable">
                        <StableLabel
                          options={applyLabels}
                          value={item.miniature ? 'Apply layout' : 'No layout to apply'}
                        />
                      </Button>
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
          characters={characters}
          onSave={(values) => onEdit(open.item, values)}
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
          characters={characters}
          onSave={onCreateLayout}
          onClose={close}
        />
      )}
    </>
  )
}
