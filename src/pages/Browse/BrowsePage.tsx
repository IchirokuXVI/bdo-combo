import { Button } from '../../components/Button/Button.tsx'
import { Card, type CardNumber } from '../../components/Card/Card.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import {
  LayoutMiniature,
  type MiniatureLayout,
} from '../../components/LayoutMiniature/LayoutMiniature.tsx'
import { ListSwitch } from '../../components/ListSwitch/ListSwitch.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { Toggle } from '../../components/Toggle/Toggle.tsx'
import styles from './BrowsePage.module.scss'

/** One combo, loop or layout, with what its card shows. */
export type BrowseItem = {
  key: string
  kind: 'combo' | 'loop' | 'layout'
  name: string
  class: string
  spec: string
  /** For a combo, how many layouts it has; for a layout, how many combos. */
  links: number
  /** The name of the layout the miniature shows. */
  layoutName?: string
  /** What the miniature shows, or `null` for a combo with no layout. */
  miniature: MiniatureLayout | null
  numbers: readonly CardNumber[]
}

export type BrowseShow = 'combos' | 'layouts'

export type BrowseFilters = {
  show: BrowseShow
  /** A class name, or `''` for all classes. */
  class: string
  /** Only for combos: show loops only. */
  loopsOnly: boolean
}

export type BrowsePageProps = {
  items: readonly BrowseItem[]
  /** Every class of the game, for the Class field. */
  classes: readonly string[]
  filters: BrowseFilters
  onFiltersChange: (filters: BrowseFilters) => void
}

const showOptions = [
  { id: 'combos', label: 'Combos' },
  { id: 'layouts', label: 'Layouts' },
] as const

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

/** The class line of a card: "Ninja, Succession. Combo with 1 layout". */
function classLine(item: BrowseItem): string {
  const start = `${item.class}, ${item.spec}.`
  if (item.kind === 'layout') {
    return item.links > 0
      ? `${start} Layout for ${plural(item.links, 'combo')}`
      : `${start} Layout`
  }
  const kind = item.kind === 'loop' ? 'Loop' : 'Combo'
  return item.links > 0
    ? `${start} ${kind} with ${plural(item.links, 'layout')}`
    : `${start} ${kind}`
}

function listWords(names: readonly string[]) {
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

/**
 * The landing page: every combo and layout the app ships, as cards,
 * filtered by list, class and loops only (mocks 1, 11, 12 and 15). It takes
 * its items and filters from outside and reports changes.
 */
export function BrowsePage({ items, classes, filters, onFiltersChange }: BrowsePageProps) {
  const combos = filters.show === 'combos'
  const shown = items.filter(
    (item) =>
      (combos ? item.kind !== 'layout' : item.kind === 'layout') &&
      (filters.class === '' || item.class === filters.class) &&
      (!combos || !filters.loopsOnly || item.kind === 'loop'),
  )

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
            options={[
              { value: '', label: 'All classes' },
              ...classes.map((name) => ({ value: name, label: name })),
            ]}
            value={filters.class}
            onChange={(value) => onFiltersChange({ ...filters, class: value })}
          />
          {combos && (
            <Toggle
              label="Loops only"
              checked={filters.loopsOnly}
              onChange={(loopsOnly) => onFiltersChange({ ...filters, loopsOnly })}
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
                  actions={
                    <Button kind="unavailable" aria-label={`Save ${item.name}`}>
                      Save
                    </Button>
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
    </>
  )
}
