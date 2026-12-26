import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { CurrentMarker } from '../CurrentMarker/CurrentMarker.tsx'
import styles from './Tabs.module.scss'

export type Tab = {
  id: string
  label: string
  /** The label on a phone, for tabs that do not fit there. The tabs are then closer together. */
  short?: string
  /** What the tab shows while it is the current one. */
  content: ReactNode
}

export type TabsProps = {
  /** What the tabs switch between, for screen readers, such as "Details". */
  label: string
  tabs: readonly Tab[]
  /** The tab shown first. Defaults to the first tab. */
  defaultTab?: string
  /**
   * The current tab, when the page sets it, such as from the address. The
   * page then changes it in `onChange`. Left out: the part keeps it itself.
   */
  current?: string
  /** Called with the id of the tab the user chooses. */
  onChange?: (id: string) => void
}

/**
 * Switches between views of one page, such as a combo's Combo and Layout
 * tabs. The current tab is marked like the current page. The arrow keys,
 * Home and End move between tabs. A page that keeps the tab somewhere, such
 * as in the address, gives `current` and changes it in `onChange`. Use the `Navbar` to go to another page,
 * and pressed `Button`s to filter one list.
 */
export function Tabs({ label, tabs, defaultTab, current: fromPage, onChange }: TabsProps) {
  const [own, setOwn] = useState(defaultTab ?? tabs[0]?.id)
  // The page's tab wins, so the tab never disagrees with what the page shows elsewhere.
  const current = fromPage ?? own
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const baseId = useId()

  function choose(id: string) {
    if (id === current) return
    if (fromPage === undefined) setOwn(id)
    onChange?.(id)
  }

  function onKeyDown(event: KeyboardEvent) {
    const index = tabs.findIndex((tab) => tab.id === current)
    const last = tabs.length - 1
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const id = tabs[next].id
    choose(id)
    buttons.current.get(id)?.focus()
  }

  const shown = tabs.find((tab) => tab.id === current)

  return (
    <div>
      <div role="tablist" aria-label={label} className={styles.list} onKeyDown={onKeyDown}>
        {tabs.map((tab) => {
          const selected = tab.id === current
          return (
            <button
              key={tab.id}
              ref={(element) => {
                if (element) buttons.current.set(tab.id, element)
                else buttons.current.delete(tab.id)
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={selected ? `${baseId}-panel` : undefined}
              tabIndex={selected ? 0 : -1}
              // Three names in full fit at 360 px this way.
              className={
                tab.short || tabs.length > 2 ? `${styles.tab} ${styles.tight}` : styles.tab
              }
              onClick={() => choose(tab.id)}
            >
              {tab.short ? (
                <>
                  <span className={styles.long}>{tab.label}</span>
                  <span className={styles.short}>{tab.short}</span>
                </>
              ) : (
                tab.label
              )}
              <CurrentMarker />
            </button>
          )
        })}
      </div>
      {shown && (
        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${shown.id}`}
          tabIndex={0}
          className={styles.panel}
        >
          {shown.content}
        </div>
      )}
    </div>
  )
}
