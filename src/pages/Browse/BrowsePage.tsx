import { CornersOutIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { ClassIcon } from '../../components/ClassIcon/ClassIcon.tsx'
import { Card, type CardNumber } from '../../components/Card/Card.tsx'
import { ComboFilters } from '../../components/ComboFilters/ComboFilters.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import { LayoutFullScreen } from '../../components/LayoutFullScreen/LayoutFullScreen.tsx'
import type { Spacing, ViewSlot } from '../../components/LayoutView/LayoutView.tsx'
import {
  LayoutMiniature,
  type MiniatureLayout,
} from '../../components/LayoutMiniature/LayoutMiniature.tsx'
import { ListSwitch } from '../../components/ListSwitch/ListSwitch.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import {
  SaveDialog,
  type SaveCharacter,
  type SaveValues,
} from '../../components/SaveDialog/SaveDialog.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { StableLabel } from '../../components/StableLabel/StableLabel.tsx'
import { classLine } from '../../data/classLine.ts'
import { filteredCombos, type ComboFilterValues } from '../../data/comboOrder.ts'
import styles from './BrowsePage.module.scss'

/** One combo, loop or layout, with what its card shows. */
export type BrowseItem = {
  key: string
  /** Its id in the data files, such as `ninja-succession/C1`; `saved/<record id>` for a saved one. */
  id: string
  kind: 'combo' | 'loop' | 'layout'
  name: string
  class: string
  spec: string
  /** For a combo, how many layouts it has; for a layout, how many combos. */
  links: number
  /** The address of its page. */
  href: string
  /** The name of the layout the miniature shows. */
  layoutName?: string
  /** What the miniature shows, or `null` for a combo with no layout. */
  miniature: MiniatureLayout | null
  numbers: readonly CardNumber[]
  /** The user's attack speed does not fit the combo (mock 112): "Too fast for this combo.", "You have 75%.". */
  speed?: { what: string; detail: string }
  /** A combo's DPS (`%/s`) and duration (s), for the order; none when not worked out. */
  dps?: number
  duration?: number
}

/** A layout as its full screen shows it, opened from its card. */
export type ShownLayout = {
  slots: readonly ViewSlot[]
  /** The spacing it remembers. */
  spacing?: Spacing
}

export type BrowseShow = 'combos' | 'layouts'

/** Order and loops only are for combos. */
export type BrowseFilters = ComboFilterValues & {
  show: BrowseShow
  /** A class name, or `''` for all classes. */
  class: string
}

export type BrowsePageProps = {
  items: readonly BrowseItem[]
  /** What the full screen of a layout's card shows. */
  layoutOf: (item: BrowseItem) => ShownLayout | undefined
  /** Every class of the game, for the Class field. */
  classes: readonly string[]
  filters: BrowseFilters
  onFiltersChange: (filters: BrowseFilters) => void
  /** The keys of the items already in the Library. */
  saved: ReadonlySet<string>
  /** Every character, for the save dialog. */
  characters: readonly SaveCharacter[]
  /** Saves an item to the Library, and returns why it could not. */
  onSave: (item: BrowseItem, values: SaveValues) => NotSavedReason | undefined
  /** Opens the saved copy of an item. */
  onOpenSaved: (item: BrowseItem) => void
}

const showOptions = [
  { id: 'combos', label: 'Combos' },
  { id: 'layouts', label: 'Layouts' },
] as const

const saveLabels = ['Save', 'Saved'] as const

function listWords(names: readonly string[]) {
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

/**
 * The landing page: every combo and layout the app ships, as cards,
 * filtered by list, class and loops only (mocks 1, 11, 12 and 15). It takes
 * its items and filters from outside and reports changes. Save asks for a name
 * and characters; on an item already in the Library it says "Saved" and opens
 * the saved copy (decision 0034).
 */
export function BrowsePage({
  items,
  layoutOf,
  classes,
  filters,
  onFiltersChange,
  saved,
  characters,
  onSave,
  onOpenSaved,
}: BrowsePageProps) {
  const [saving, setSaving] = useState<BrowseItem | null>(null)
  const [fullScreen, setFullScreen] = useState<{ item: BrowseItem; layout: ShownLayout }>()
  const combos = filters.show === 'combos'
  const filtered = items.filter(
    (item) =>
      (combos ? item.kind !== 'layout' : item.kind === 'layout') &&
      (filters.class === '' || item.class === filters.class),
  )
  const shown = combos ? filteredCombos(filtered, filters) : filtered

  const withContent = classes.filter((name) =>
    items.some((item) => item.class === name),
  )
  const noun = !combos ? 'layouts' : filters.loopsOnly ? 'loops' : 'combos'

  return (
    <>
      <PageHeader
        title="Combos and layouts"
        emblem={<Emblem symbol="browse" />}
        details="Ready to use. Save the ones you want to keep."
      />
      <main className={styles.page}>
        <div className={styles.filters}>
          <ListSwitch
            label="Show"
            options={showOptions}
            value={filters.show}
            onChange={(id) => onFiltersChange({ ...filters, show: id as BrowseShow })}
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
          {combos && (
            <ComboFilters
              value={filters}
              onChange={(next) => onFiltersChange({ ...filters, ...next })}
            />
          )}
        </div>

        {shown.length > 0 ? (
          <ul className={styles.cards}>
            {shown.map((item) => (
              <li key={item.key} className={styles.cardItem}>
                <Card
                  name={item.name}
                  details={classLine(item)}
                  picture={
                    <LayoutMiniature layout={item.miniature} label={item.layoutName ?? ''} />
                  }
                  numbers={item.numbers}
                  speed={item.speed}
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
                            if (layout) setFullScreen({ item, layout })
                          }}
                        >
                          <CornersOutIcon weight="bold" />
                        </Button>
                      )}
                      {saved.has(item.key) ? (
                        <Button
                          kind="other"
                          aria-label={`Saved: open ${item.name} in the Library`}
                          onClick={() => onOpenSaved(item)}
                        >
                          <StableLabel options={saveLabels} value="Saved" />
                        </Button>
                      ) : (
                        <Button
                          kind="other"
                          aria-label={`Save ${item.name}`}
                          onClick={() => setSaving(item)}
                        >
                          <StableLabel options={saveLabels} value="Save" />
                        </Button>
                      )}
                    </>
                  }
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <h2 className={styles.emptyTitle}>
              {filters.class === ''
                ? `No ${noun} yet`
                : `No ${noun} for ${filters.class} yet`}
            </h2>
            {withContent.length > 0 && (
              <p className={styles.emptyText}>
                {withContent.length === 1
                  ? `${withContent[0]} is the only class with combos and layouts so far.`
                  : `${listWords(withContent)} are the only classes with combos and layouts so far.`}
              </p>
            )}
            <Button
              kind="other"
              onClick={() => onFiltersChange({ ...filters, class: '', loopsOnly: false })}
            >
              Clear filters
            </Button>
          </div>
        )}
      </main>
      {fullScreen && (
        <LayoutFullScreen
          name={fullScreen.item.name}
          details={classLine(fullScreen.item)}
          slots={fullScreen.layout.slots}
          spacing={fullScreen.layout.spacing}
          onClose={() => setFullScreen(undefined)}
        />
      )}
      {saving && (
        <SaveDialog
          task={{
            kind: 'save',
            item: saving.kind === 'layout' ? 'layout' : 'combo',
            name: saving.name,
            class: saving.class,
          }}
          characters={characters}
          onSave={(values) => onSave(saving, values)}
          onClose={() => setSaving(null)}
        />
      )}
    </>
  )
}
