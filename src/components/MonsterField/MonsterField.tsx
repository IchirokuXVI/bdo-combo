import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { wholeNumber } from '../../data/format.ts'
import { zoneSearch, type ZoneChoice } from '../../data/zoneSearch.ts'
import styles from './MonsterField.module.scss'

/** A grind zone as the list shows it (mocks 99 and 100). */
export type MonsterZone = {
  name: string
  /** As shown: "Edania", "Human", "Demihuman", "Kamasylvia" or "Normal". */
  monsterType: string
  /** Shown as "Monster DP". */
  dp: number
  /** Shown as "AP Cap". */
  cap: number
}

/** A zone by its name, a custom monster DP, or nothing chosen. */
export type MonsterValue = { zone: string } | { dp: number } | undefined

export type MonsterFieldProps = {
  /** Every zone that can be chosen, in the order of the list. */
  zones: readonly MonsterZone[]
  value: MonsterValue
  /** Called with the zone or the custom DP the user chooses, and with `undefined` when they empty the field. */
  onChange: (value: MonsterValue) => void
  /**
   * The line under the field (mock 102): "238 AP gets through." and "The
   * next 37 AP count in full, then 5%."; `problem` for "Too weak for this
   * monster." and "Check your AP.".
   */
  line?: { what: string; detail: string; problem?: boolean }
  /**
   * Shown in quiet text while the field is empty: the typical zone, which is
   * used while nothing is chosen, as "Hermesia Castle, monster DP 1,975".
   */
  placeholder?: string
}

/** How many rows a key moves the mark by. Home and End move in the text. */
const MOVES: Readonly<Record<string, number>> = {
  ArrowDown: 1,
  ArrowUp: -1,
  PageDown: 10,
  PageUp: -10,
}

// Heard between the parts of a row, which are on lines of their own.
const pause = <span className={styles.readerOnly}>, </span>

const figures = (zone: MonsterZone) =>
  `Monster DP ${wholeNumber(zone.dp)}, AP Cap ${wholeNumber(zone.cap)}`

/**
 * The Monster field of the Parameters view (mocks 98 to 100, 102 and 103):
 * one box to pick a grind zone from a list or to type a monster DP of one's
 * own, and the line under it. Typing searches the zones as `zoneSearch` says:
 * words find a name or a type of monster, a number a monster DP, and from 100
 * up the first row uses the number as a custom DP. Use a `SelectField` for
 * a list with nothing to type but a search.
 *
 * Keys: the arrows and Page Up and Down move the mark, Enter chooses the
 * marked row, Escape closes the list. Escape, Tab and a press outside keep
 * the choice and put its name back. To go back to nothing chosen, empty the
 * box, then press Enter or leave it: `onChange` gets `undefined`.
 *
 * It does no arithmetic: the page works out `line`. `problem` is for a line
 * that warns; it looks the same, and a screen reader is told at once.
 */
export function MonsterField({ zones, value, onChange, line, placeholder }: MonsterFieldProps) {
  const id = useId()
  const listId = `${id}list`
  const asideId = `${id}aside`
  const lineId = `${id}line`
  const rowId = (index: number) => `${id}row${index}`

  // What the user typed since the box last showed the choice; none shows the choice.
  const [typed, setTyped] = useState<string>()
  const [open, setOpen] = useState(false)
  // The marked row, or -1 for none.
  const [active, setActive] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  const chosenZone =
    value && 'zone' in value ? zones.find((zone) => zone.name === value.zone) : undefined
  const chosenText = value === undefined ? '' : 'zone' in value ? value.zone : wholeNumber(value.dp)
  const chosenFigure = chosenZone
    ? `Monster DP ${wholeNumber(chosenZone.dp)}`
    : value && 'dp' in value
      ? 'Custom DP'
      : ''
  // While the user types, the box holds a search and not the choice.
  const aside = typed === undefined ? chosenFigure : ''

  const choices = zoneSearch(zones, typed ?? '')
  const isChosen = (choice: ZoneChoice<MonsterZone>) =>
    'custom' in choice
      ? value !== undefined && 'dp' in value && value.dp === choice.custom
      : choice.zone === chosenZone
  const emptied = typed !== undefined && typed.trim() === ''

  useEffect(() => {
    if (open) document.getElementById(`${id}row${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, id, typed])

  /** Opens the list on the chosen row. Typing then replaces the name in the box. */
  function show() {
    setActive(choices.findIndex(isChosen))
    setOpen(true)
    if (typed === undefined) inputRef.current?.select()
  }

  /** Closes the list and puts the choice back in the box. */
  function close() {
    setOpen(false)
    setTyped(undefined)
  }

  function report(next: MonsterValue) {
    close()
    onChange(next)
  }

  const choose = (choice: ZoneChoice<MonsterZone>) =>
    report('custom' in choice ? { dp: choice.custom } : { zone: choice.zone.name })

  function type(text: string) {
    setTyped(text)
    setOpen(true)
    // The first row is marked, as in a `SelectField` with a search. With no
    // text none is, so that Enter clears the field.
    setActive(text.trim() === '' ? -1 : 0)
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key in MOVES) {
      event.preventDefault()
      if (open) {
        const to = Math.max(-1, active) + MOVES[event.key]
        setActive(Math.min(choices.length - 1, Math.max(0, to)))
      } else {
        show()
      }
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (!open) show()
      else if (choices[active]) choose(choices[active])
      else if (emptied) report(undefined)
    } else if (event.key === 'Escape' && open) {
      event.preventDefault()
      close()
    }
  }

  function onBlur() {
    if (emptied && value !== undefined) report(undefined)
    else close()
  }

  /** A press on the box: its text opens the list, its caret opens and closes it. */
  function onBoxClick(event: MouseEvent) {
    inputRef.current?.focus()
    if (!open) show()
    else if (event.target !== inputRef.current) close()
  }

  const listed = open && choices.length > 0
  const described = [aside && asideId, line && lineId].filter(Boolean)

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        Select a grind zone or input a custom DP
      </label>
      <div className={styles.box}>
        <div
          className={styles.control}
          // Keeps the focus in the box when the caret or the DP is pressed.
          onMouseDown={(event) => {
            if (event.target !== inputRef.current) event.preventDefault()
          }}
          onClick={onBoxClick}
        >
          <input
            ref={inputRef}
            id={id}
            type="text"
            role="combobox"
            className={styles.input}
            autoComplete="off"
            spellCheck={false}
            placeholder={placeholder}
            aria-autocomplete="list"
            aria-expanded={listed}
            aria-controls={listed ? listId : undefined}
            aria-activedescendant={listed && choices[active] ? rowId(active) : undefined}
            aria-describedby={described.length > 0 ? described.join(' ') : undefined}
            value={typed ?? chosenText}
            onChange={(event) => type(event.target.value)}
            onKeyDown={onKeyDown}
            onFocus={(event) => event.currentTarget.select()}
            onBlur={onBlur}
          />
          {aside && (
            <span id={asideId} className={styles.aside}>
              {aside}
            </span>
          )}
          <CaretDownIcon className={styles.caret} weight="bold" aria-hidden />
        </div>
        {open && (
          <div className={styles.popup}>
            {choices.length === 0 ? (
              <p role="status" className={styles.none}>
                None has that name. Type a number to use it as the monster's DP.
              </p>
            ) : (
              <ul id={listId} role="listbox" aria-label="Grind zones" className={styles.list}>
                {choices.map((choice, index) => {
                  const custom = 'custom' in choice
                  const name = custom
                    ? `Use ${wholeNumber(choice.custom)} as a custom DP`
                    : choice.zone.name
                  return (
                    <li
                      key={name}
                      id={rowId(index)}
                      role="option"
                      aria-selected={isChosen(choice)}
                      className={[
                        styles.row,
                        custom && styles.custom,
                        index === active && styles.active,
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      // Keeps the focus in the box, so the list does not close before the click.
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseMove={() => setActive(index)}
                      onClick={() => choose(choice)}
                    >
                      <span className={styles.rowText}>
                        <span className={styles.zone}>
                          <span className={styles.name}>{name}</span>
                          {!custom && (
                            <span className={styles.type}>
                              {pause}
                              {choice.zone.monsterType}
                              {pause}
                            </span>
                          )}
                        </span>
                        {!custom && <span className={styles.figures}>{figures(choice.zone)}</span>}
                      </span>
                      {/* In every row, so the list is as wide whichever is chosen. */}
                      <CheckIcon className={styles.check} weight="bold" aria-hidden />
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )}
      </div>
      {line && (
        <p id={lineId} role={line.problem ? 'alert' : 'status'} className={styles.line}>
          <strong>{line.what}</strong> {line.detail}
        </p>
      )}
    </div>
  )
}
