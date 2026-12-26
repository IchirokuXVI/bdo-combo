import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import type { Style } from '../../data/comboSearch.ts'
import { Button } from '../Button/Button.tsx'
import { Disclosure } from '../Disclosure/Disclosure.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import { SuggestionRow, type SuggestionItem } from './SuggestionRow.tsx'
import styles from './Suggestions.module.scss'

/** An excluded skill that would be among the rows. */
export type ExcludedItem = {
  id: string
  name: string
  icons: readonly { code: string; src?: string }[]
  /** Its cooldown and DPS, such as "Cooldown 8 s. DPS: 134,481". */
  line: string
}

export type SuggestionsState =
  /** `now`: "Best right now", which is there before the others. `text`: what it is doing. */
  | { kind: 'working'; text: string; now?: SuggestionItem }
  | { kind: 'found'; items: readonly SuggestionItem[] }
  /** Why there are no rows, and what to do. */
  | { kind: 'none'; title: string; text: string }

export type SuggestionsProps = {
  open: boolean
  onOpen: (open: boolean) => void
  style: Style
  onStyle: (style: Style) => void
  state: SuggestionsState
  /** The combo is empty: the rows are what to start it with. */
  starts?: boolean
  /** The excluded skills and strings that would be here, best first. */
  excluded?: readonly ExcludedItem[]
  /** One of `excluded` is a string, not a skill. */
  excludedStrings?: boolean
  /** The times of the class are estimates: one more line says so. */
  estimated?: boolean
  /** Adds the skill or string with this id. */
  onAdd: (id: string) => void
  /** Adds the whole sequence of the row with this id. */
  onAddAll: (id: string) => void
  onExclude: (id: string) => void
  onSuggestAgain: (id: string) => void
}

const STYLE_OPTIONS: readonly { value: Style; label: string }[] = [
  { value: 'most-damage', label: 'Most damage' },
  { value: 'flow', label: 'Flow sequences' },
  { value: 'low-apm', label: 'Low APM' },
]
const ROWS = 5

/**
 * What to add next to the combo being built (mocks 144 to 146 and 152): up to
 * 5 skills or strings, each with what can follow it. It keeps its height in
 * every state, so what is under it stays in place. For every skill that can
 * be added use `PickList`.
 */
export function Suggestions({
  open,
  onOpen,
  style,
  onStyle,
  state,
  starts = false,
  excluded = [],
  excludedStrings = false,
  estimated = false,
  onAdd,
  onAddAll,
  onExclude,
  onSuggestAgain,
}: SuggestionsProps) {
  const [detailsOf, setDetailsOf] = useState<string>()
  const [showExcluded, setShowExcluded] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)

  /** The pressed row goes away: the focus stays in the block, not at the top of the page. */
  const act = (change: (id: string) => void, id: string) => {
    bodyRef.current?.focus({ preventScroll: true })
    setDetailsOf(undefined)
    change(id)
  }
  const row = (item: SuggestionItem) => (
    <SuggestionRow
      key={item.id}
      item={item}
      open={detailsOf === item.id}
      onOpen={(next) =>
        // A row that closes late does not close the one opened after it.
        setDetailsOf((now) => (next ? item.id : now === item.id ? undefined : now))
      }
      onAdd={() => act(onAdd, item.id)}
      onAddAll={() => act(onAddAll, item.id)}
      onExclude={() => act(onExclude, item.id)}
    />
  )
  const place = (key: number, text = '') => (
    <li key={`place ${key}`} className={styles.place}>
      {text}
    </li>
  )
  const ExcludedCaret = showExcluded ? CaretUpIcon : CaretDownIcon
  const one = excluded.length === 1
  const what = !excludedStrings
    ? one
      ? 'skill'
      : 'skills'
    : one
      ? 'string'
      : 'skills and strings'

  return (
    <Disclosure
      plain
      title="Suggestions"
      note={open ? undefined : 'Up to 5 skills or strings to add next'}
      open={open}
      onChange={onOpen}
      controls={
        open &&
        state.kind !== 'none' && (
          <SelectField
            label="Style"
            beside="always"
            options={STYLE_OPTIONS}
            value={style}
            onChange={(value) => onStyle(value as Style)}
          />
        )
      }
    >
      <div
        ref={bodyRef}
        tabIndex={-1}
        className={`${styles.body} ${estimated ? styles.withEstimates : ''}`}
      >
        {state.kind === 'none' ? (
          <div className={styles.none}>
            <strong>{state.title}</strong>
            <span>{state.text}</span>
          </div>
        ) : (
          <>
            <div className={styles.columns} aria-hidden="true">
              <span>{starts ? 'Start with' : 'Add next'}</span>
              <span className={styles.length}>Sequence</span>
              <span className={styles.dps}>DPS</span>
            </div>
            <ul
              className={styles.list}
              aria-label="Suggestions"
              aria-busy={state.kind === 'working'}
            >
              {state.kind === 'found'
                ? state.items.map(row)
                : Array.from({ length: ROWS }, (_, i) =>
                    i === 1 && state.now ? row(state.now) : place(i, i === 0 ? state.text : ''),
                  )}
            </ul>
          </>
        )}
        {state.kind !== 'working' && excluded.length > 0 && (
          <>
            <button
              type="button"
              className={styles.excludedRow}
              aria-expanded={showExcluded}
              onClick={() => setShowExcluded(!showExcluded)}
            >
              <span>
                {excluded.length} excluded {what} would be here
              </span>
              <ExcludedCaret className={styles.smallCaret} weight="bold" aria-hidden />
            </button>
            {showExcluded && (
              <ul className={styles.excluded} aria-label="Excluded">
                {excluded.map((item) => (
                  <li key={item.id}>
                    <span className={styles.icons}>
                      {item.icons.map((icon, i) => (
                        <SkillIcon key={i} code={icon.code} src={icon.src} size="list" />
                      ))}
                    </span>
                    <span className={styles.skill}>
                      {item.name}
                      <span className={styles.input}>{item.line}</span>
                    </span>
                    <Button
                      kind="other"
                      aria-label={`Add ${item.name}`}
                      onClick={() => act(onAdd, item.id)}
                    >
                      Add
                    </Button>
                    <Button
                      kind="other"
                      aria-label={`Suggest again: ${item.name}`}
                      onClick={() => act(onSuggestAgain, item.id)}
                    >
                      Suggest again
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
        {estimated && state.kind === 'found' && (
          <p className={styles.estimates}>
            The times of this class are estimates from the game’s files, so the order may be wrong.
          </p>
        )}
      </div>
    </Disclosure>
  )
}
