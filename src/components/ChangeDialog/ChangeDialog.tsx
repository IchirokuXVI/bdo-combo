import { useState } from 'react'
import { classLine } from '../../data/classLine.ts'
import { filteredCombos, type ComboFilterValues } from '../../data/comboOrder.ts'
import { Button } from '../Button/Button.tsx'
import { Card, type CardNumber } from '../Card/Card.tsx'
import { ComboFilters } from '../ComboFilters/ComboFilters.tsx'
import { LayoutMiniature, type MiniatureLayout } from '../LayoutMiniature/LayoutMiniature.tsx'
import { ListSwitch } from '../ListSwitch/ListSwitch.tsx'
import { NotSavedMessage, type NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { StableLabel } from '../StableLabel/StableLabel.tsx'
import { WideDialog } from '../WideDialog/WideDialog.tsx'
import styles from './ChangeDialog.module.scss'

/** A combo or layout that can be shown on the page. */
export type ChangeItem = {
  key: string
  /** `ninja-succession/C1`, `saved:<record id>`. */
  id: string
  kind: 'combo' | 'loop' | 'layout'
  name: string
  class: string
  spec: string
  /** For a combo, how many layouts it has; for a layout, how many combos. */
  links: number
  layoutName?: string
  miniature: MiniatureLayout | null
  numbers: readonly CardNumber[]
  /** The short message when the user's attack speed does not fit the combo (mock 112). */
  speed?: { what: string; detail: string }
  dps?: number
  duration?: number
  /** In the Library, not ready-made. */
  saved: boolean
  /** Assigned to the combo or layout it is listed for. */
  assigned: boolean
  /** On the page now. */
  onScreen: boolean
  /** The layout on the card of the combo. */
  onCard: boolean
}

export type ChangeDialogProps = {
  /** What is changed. */
  kind: 'combo' | 'layout'
  /** The name of the layout the combos are for, or of the combo the layouts are for. None: the page has none. */
  of?: string
  /** The class of every item, such as "Ninja". */
  class: string
  items: readonly ChangeItem[]
  /** Shows it on the page. Returns why it could not be saved, when it is also assigned. */
  onUse: (item: ChangeItem) => NotSavedReason | undefined
  /** Takes it off. None for a ready-made combo or layout, which never changes. */
  onUnassign?: (item: ChangeItem) => NotSavedReason | undefined
  /** Puts a layout on the card of its combo. Only for the layouts of a saved combo. */
  onShowOnCard?: (item: ChangeItem) => NotSavedReason | undefined
  /** Opens the dialog for a new layout. Only when layouts are listed. */
  onNewLayout?: () => void
  onClose: () => void
}

const FILTERS: ComboFilterValues = { loopsOnly: false, order: 'dps', direction: 'down' }

/**
 * Change combo and Change layout (mocks 9 and 17): the combos or layouts
 * assigned to what is on the page, or every one of its class, as cards.
 * "Use this" shows one on the page; the same cards unassign one and choose
 * the layout on a combo's card. It opens on the assigned ones, when there
 * are any.
 */
export function ChangeDialog({
  kind,
  of,
  class: className,
  items,
  onUse,
  onUnassign,
  onShowOnCard,
  onNewLayout,
  onClose,
}: ChangeDialogProps) {
  const assigned = items.filter((item) => item.assigned)
  const [all, setAll] = useState(assigned.length === 0)
  const [filters, setFilters] = useState(FILTERS)
  const [refused, setRefused] = useState<NotSavedReason>()

  const listed = all ? items : assigned
  const shown = kind === 'combo' ? filteredCombos(listed, filters) : listed
  const other = kind === 'combo' ? 'layout' : 'combo'
  const use = `Use this ${kind}`
  const noun = filters.loopsOnly ? 'loops' : `${kind}s`

  return (
    <WideDialog title={`Change ${kind}`} onClose={onClose}>
      {of && (
        <p className={styles.details}>
          {kind === 'combo' ? 'Combos' : 'Layouts'} for the {other} "{of}"
        </p>
      )}
      <div className={styles.filters}>
        {of && (
          <ListSwitch
            label="Show"
            options={[
              { id: 'assigned', label: `Assigned to this ${other} (${assigned.length})` },
              { id: 'all', label: `All ${className} ${kind}s` },
            ]}
            value={all ? 'all' : 'assigned'}
            onChange={(id) => setAll(id === 'all')}
          />
        )}
        {kind === 'combo' && <ComboFilters value={filters} onChange={setFilters} />}
        {onNewLayout && (
          <span className={styles.end}>
            <Button kind="other" onClick={onNewLayout}>
              New layout
            </Button>
          </span>
        )}
      </div>
      {refused && (
        <div className={styles.refused}>
          <NotSavedMessage reason={refused} />
        </div>
      )}
      {shown.length > 0 ? (
        <ul className={styles.cards}>
          {shown.map((item) => (
            <li key={item.key} className={styles.item}>
              <Card
                name={item.name}
                details={`${classLine(item)}${item.saved ? '. In your Library' : ''}`}
                picture={<LayoutMiniature layout={item.miniature} label={item.layoutName ?? ''} />}
                numbers={item.numbers}
                speed={item.speed}
                current={item.onScreen}
                actions={
                  <>
                    {item.onScreen ? (
                      <Button kind="unavailable">
                        <StableLabel options={[use, 'On screen now']} value="On screen now" />
                      </Button>
                    ) : (
                      <Button
                        kind="other"
                        aria-label={`${use}: ${item.name}`}
                        onClick={() => setRefused(onUse(item))}
                      >
                        <StableLabel options={[use, 'On screen now']} value={use} />
                      </Button>
                    )}
                    {onShowOnCard &&
                      item.assigned &&
                      (item.onCard ? (
                        <span className={styles.onCard}>Shown on card</span>
                      ) : (
                        <Button
                          kind="minor"
                          aria-label={`Show on card: ${item.name}`}
                          onClick={() => setRefused(onShowOnCard(item))}
                        >
                          <StableLabel options={['Show on card', 'Shown on card']} value="Show on card" />
                        </Button>
                      ))}
                    {onUnassign && item.assigned && (
                      <Button
                        kind="minor"
                        aria-label={`Unassign ${item.name}`}
                        onClick={() => setRefused(onUnassign(item))}
                      >
                        Unassign
                      </Button>
                    )}
                  </>
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.none} role="status">
          {all ? `No ${className} ${noun} yet.` : `No ${noun} assigned to this ${other}.`}
        </p>
      )}
    </WideDialog>
  )
}
