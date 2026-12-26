import { CaretDownIcon, CheckIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import styles from './SelectField.module.scss'

export type SelectOption = {
  value: string
  label: string
  /** Drawn before the label. Screen readers skip it: say it in `hint`. */
  icon?: ReactNode
  /** Read after the label by screen readers only, such as "highest first". */
  hint?: string
  /**
   * A picture before the label in the list, such as a character's face. It
   * has its own size, unless the field has `pictures`.
   */
  picture?: ReactNode
  /** Quiet text at the right of its row in the list only, such as "Ninja, Succession". */
  detail?: string
  /**
   * Why it cannot be chosen, shown in quiet text at the right of its row,
   * such as "not available": a skill picked in another row. A press does
   * nothing, and the keys and typed letters skip it.
   */
  unavailable?: string
}

/** Options under a title that cannot be chosen, such as "Other classes". */
export type SelectGroup = { group: string; options: readonly SelectOption[] }

export type SelectFieldProps = {
  /** The field's name, shown above it, such as "Class". */
  label: string
  /** Options, and groups of them. Each value is there once. */
  options: readonly (SelectOption | SelectGroup)[]
  /** The value of the chosen option. */
  value: string
  /**
   * Called with the value of the option the user chooses, also when it is
   * the one already chosen (Order by on Browse turns the order round then).
   */
  onChange: (value: string) => void
  /** Shown in quiet text while `value` is none of the options, such as "Choose a class". */
  placeholder?: string
  /** As wide as the place it is in, instead of its longest option. */
  fill?: boolean
  /** The label left of the box, as the combo builder's Class; above it on a phone, unless `always`. */
  beside?: boolean | 'always'
  /**
   * Not available: it shows its value, or the placeholder saying why, and
   * cannot be opened. Such as Spec while no class is chosen.
   */
  disabled?: boolean
  /**
   * For a list with many options: a search field at the top of the list, and
   * what it says it searches, such as "Search classes". Typing leaves the
   * options with those letters anywhere in their label.
   */
  search?: string
  /**
   * The options' `picture`s are icons, such as a `ClassIcon`: 28 px in the
   * list, where a row with none keeps the room, and the chosen one's shows in
   * the field too, 24 px.
   */
  pictures?: boolean
  /**
   * The label is for screen readers only: for a field in a row of fields
   * whose place says what it is, such as the skill of an add-on row.
   */
  labelHidden?: boolean
  /**
   * An amber outline, as a ticked row has: for a field that may stay empty,
   * while something is picked in it (mock 98).
   */
  accent?: boolean
  /** With `fill`: a value too long for the field is cut with dots, as mock 98's skills. */
  dots?: boolean
  /**
   * For a field that can be narrower than its options, as on a phone: the
   * list is as wide as the nearest positioned box around the field, such as
   * the row it is in, and a name too long for that goes on a second line.
   */
  listAcross?: boolean
}

// Letters typed within this time search the options as one word.
const TYPE_AHEAD_MS = 500

/** How many options a key moves the mark by; Home and End reach the ends. */
const MOVES: Readonly<Record<string, number>> = {
  ArrowDown: 1,
  ArrowUp: -1,
  PageDown: 10,
  PageUp: -10,
  Home: -Infinity,
  End: Infinity,
}

/** Whether the search field waits for a press before it takes the focus: a touch screen's keyboard covers the list. */
const onTouch = () => window.matchMedia('(pointer: coarse)').matches

function OptionText({ option, picture }: { option: SelectOption; picture?: boolean }) {
  return (
    <>
      {picture && option.picture && <span className={styles.fieldPicture}>{option.picture}</span>}
      {option.icon && (
        <span className={styles.icon} aria-hidden>
          {option.icon}
        </span>
      )}
      <span className={styles.name} data-label={option.label}>
        {option.label}
      </span>
      {option.hint && <span className={styles.readerOnly}>, {option.hint}</span>}
    </>
  )
}

/**
 * A labelled field with a list of options, one of them chosen, such as the
 * Class filter on Browse. Its width follows the longest option, so choosing
 * another one moves nothing. Options can be in groups with a title, which
 * the keys skip. Use a `ListSwitch` for two lists, and a `Toggle` for on and
 * off. Keys as the ARIA select-only combobox: arrows, Home, End, Page Up and
 * Down, Enter, Space, Escape, Tab and typing letters. `disabled` is for a
 * field with nothing to choose yet, or with one value that cannot change.
 * With `search` (mocks 76 and 77) the list has a search field at its top,
 * which has the focus while the list is open: letters go into it, the arrow
 * keys move the mark, Enter chooses, and Escape or Tab keep the choice.
 * An option with `unavailable` stays in the list and cannot be chosen.
 */
export function SelectField({
  label,
  options: entries,
  value,
  onChange,
  placeholder,
  fill,
  beside,
  disabled,
  search,
  pictures,
  labelHidden,
  accent,
  dots,
  listAcross,
}: SelectFieldProps) {
  // The titles of groups are not options: the keys and the indexes skip them.
  const options = entries.flatMap((entry) => ('group' in entry ? entry.options : [entry]))
  const id = useId()
  const labelId = `${id}label`
  const listId = `${id}list`
  const optionId = (index: number) => `${id}option${index}`
  const groupId = (index: number) => `${id}group${index}`

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [query, setQuery] = useState('')
  const fieldRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const typed = useRef({ text: '', at: 0 })

  const found = options.findIndex((option) => option.value === value)
  const empty = found === -1 && placeholder !== undefined
  const chosenIndex = Math.max(0, found)
  const last = options.length - 1
  const free = (index: number) => options[index]?.unavailable === undefined
  /** That option, or the nearest one that can be chosen: after it first. */
  const nearestFree = (index: number) => {
    if (free(index)) return index
    const after = options.findIndex((_, at) => at > index && free(at))
    if (after !== -1) return after
    const before = options.findLastIndex((_, at) => at < index && free(at))
    return before === -1 ? index : before
  }

  /** The indexes of the options with those letters in their label: all of them for no letters. */
  const matches = (text: string) => {
    const wanted = text.trim().toLowerCase()
    return options.flatMap((option, index) =>
      option.label.toLowerCase().includes(wanted) ? [index] : [],
    )
  }
  // What the list shows; the keys move among those that can be chosen.
  const shown = matches(search === undefined ? '' : query)
  const reach = shown.filter(free)

  useEffect(() => {
    if (open) document.getElementById(`${id}option${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, id, query])

  const searching = open && search !== undefined
  useEffect(() => {
    if (searching && !onTouch()) searchRef.current?.focus()
  }, [searching])

  function show(index = chosenIndex) {
    setQuery('')
    setActive(nearestFree(index))
    setOpen(true)
  }

  /** The search field's text changes: the first option left is marked. */
  function find(text: string) {
    setQuery(text)
    const left = matches(text)
    setActive(left.find(free) ?? left[0] ?? active)
  }

  function close() {
    // The focus goes back from the search field to the field.
    if (document.activeElement === searchRef.current) fieldRef.current?.focus()
    setOpen(false)
  }

  function choose(index: number) {
    if (!free(index)) return
    close()
    onChange(options[index].value)
  }

  /** The shown option `by` places from the marked one, or the first or last. */
  function move(by: number) {
    const at = reach.indexOf(active)
    const to = Math.min(reach.length - 1, Math.max(0, (at === -1 ? 0 : at) + by))
    if (reach.length > 0) setActive(reach[to])
  }

  /** The next option whose label starts with what was typed, or none. */
  function typeAhead(key: string, from: number): number | undefined {
    const now = Date.now()
    const text = now - typed.current.at < TYPE_AHEAD_MS ? typed.current.text + key : key
    typed.current = { text, at: now }
    const wanted = text.toLowerCase()
    // The same letter again moves on to the next match; a word stays on its own.
    const start = text.length === 1 ? from + 1 : from
    for (let step = 0; step < options.length; step++) {
      const index = (start + step) % options.length
      if (free(index) && options[index].label.toLowerCase().startsWith(wanted)) return index
    }
    return undefined
  }

  function onKeyDown(event: KeyboardEvent) {
    const letter =
      event.key.length === 1 && event.key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey
    if (!open) {
      const opensAt: Record<string, number> = {
        ArrowDown: chosenIndex,
        ArrowUp: chosenIndex,
        Enter: chosenIndex,
        ' ': chosenIndex,
        Home: 0,
        End: last,
      }
      if (event.key in opensAt) {
        event.preventDefault()
        show(opensAt[event.key])
      } else if (letter && search !== undefined) {
        // The letter starts the search.
        event.preventDefault()
        show()
        find(event.key)
      } else if (letter) {
        event.preventDefault()
        show(typeAhead(event.key, chosenIndex) ?? chosenIndex)
      }
      return
    }
    if (event.key in MOVES) {
      event.preventDefault()
      move(MOVES[event.key])
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (shown.includes(active)) choose(active)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'Tab') {
      // Keeps the option moved to, then lets focus move on.
      choose(active)
    } else if (letter && search !== undefined) {
      // On a touch screen with keys the field kept the focus.
      event.preventDefault()
      searchRef.current?.focus()
      find(query + event.key)
    } else if (letter) {
      event.preventDefault()
      setActive(typeAhead(event.key, active) ?? active)
    }
  }

  function onSearchKeyDown(event: KeyboardEvent) {
    // Home and End move in the text.
    if (event.key in MOVES && event.key !== 'Home' && event.key !== 'End') {
      event.preventDefault()
      move(MOVES[event.key])
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (shown.includes(active)) choose(active)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    }
    // Tab moves on: the list closes when the focus leaves, and the choice stays.
  }

  function row(option: SelectOption, Tag: 'li' | 'div') {
    const index = options.indexOf(option)
    const said = [option.label, option.detail, option.hint, option.unavailable].filter(Boolean)
    const can = option.unavailable === undefined
    const content = (
      <>
        {pictures ? <span className={styles.rowPicture}>{option.picture}</span> : option.picture}
        <OptionText option={option} />
      </>
    )
    // An option the search left out keeps its width in the list, so the list
    // is as wide whatever is typed.
    if (!shown.includes(index)) {
      return (
        <Tag key={option.value} aria-hidden className={`${styles.option} ${styles.out}`}>
          {content}
        </Tag>
      )
    }
    return (
      <Tag
        key={option.value}
        id={optionId(index)}
        role="option"
        aria-label={said.length > 1 ? said.join(', ') : undefined}
        aria-selected={index === chosenIndex && !empty}
        aria-disabled={can ? undefined : true}
        className={[styles.option, index === active && styles.active, !can && styles.unavailable]
          .filter(Boolean)
          .join(' ')}
        // Keeps focus where it is, so the list does not close before the click.
        onMouseDown={(event) => event.preventDefault()}
        onMouseMove={can ? () => setActive(index) : undefined}
        onClick={() => choose(index)}
      >
        {content}
        {/* The spaces are not seen: they part the words for tools that read the text. */}
        {option.detail && ' '}
        {option.detail && <span className={styles.detail}>{option.detail}</span>}
        {option.unavailable && ' '}
        {option.unavailable && <span className={styles.detail}>{option.unavailable}</span>}
        {/* In every row, so the list is as wide whichever is chosen. */}
        <CheckIcon className={styles.check} weight="bold" aria-hidden />
      </Tag>
    )
  }

  return (
    <div
      className={[
        styles.field,
        fill && styles.fill,
        beside && (beside === 'always' ? styles.alwaysBeside : styles.beside),
        dots && styles.dots,
        listAcross && styles.across,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        id={labelId}
        className={labelHidden ? styles.readerOnly : styles.label}
        onClick={disabled ? undefined : () => fieldRef.current?.focus()}
      >
        {label}
      </span>
      <div
        className={styles.box}
        // The list closes when the focus leaves the field and its search field.
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
      >
        <div
          ref={fieldRef}
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          className={[styles.combobox, disabled && styles.disabled, accent && styles.accent]
            .filter(Boolean)
            .join(' ')}
          aria-disabled={disabled || undefined}
          aria-labelledby={labelId}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open ? optionId(active) : undefined}
          onClick={disabled ? undefined : () => (open ? setOpen(false) : show())}
          onKeyDown={disabled ? undefined : onKeyDown}
        >
          {/* Every option sits in the same place, so the field is as wide as
              the longest one; only the chosen one shows. */}
          <span className={styles.value}>
            {empty && <span className={`${styles.text} ${styles.placeholder}`}>{placeholder}</span>}
            {options.map((option, index) =>
              index === chosenIndex && !empty ? (
                <span key={option.value} className={styles.text}>
                  <OptionText option={option} picture={pictures} />
                </span>
              ) : (
                <span key={option.value} className={`${styles.text} ${styles.sizer}`} aria-hidden>
                  <OptionText option={option} picture={pictures} />
                </span>
              ),
            )}
          </span>
          {!disabled && <CaretDownIcon className={styles.caret} weight="bold" aria-hidden />}
        </div>
        {open && (
          <div className={styles.popup}>
            {search !== undefined && (
              <div className={styles.search}>
                <label className={styles.searchBox}>
                  <MagnifyingGlassIcon className={styles.glass} weight="bold" aria-hidden />
                  <input
                    ref={searchRef}
                    className={styles.searchInput}
                    type="text"
                    aria-label={search}
                    placeholder={search}
                    aria-controls={listId}
                    aria-activedescendant={shown.includes(active) ? optionId(active) : undefined}
                    autoComplete="off"
                    spellCheck={false}
                    value={query}
                    onChange={(event) => find(event.target.value)}
                    onKeyDown={onSearchKeyDown}
                  />
                </label>
              </div>
            )}
            {shown.length === 0 && (
              <p role="status" className={styles.none}>
                None has that name.
              </p>
            )}
            <ul
              id={listId}
              role="listbox"
              aria-labelledby={labelId}
              className={shown.length === 0 ? `${styles.list} ${styles.noRows}` : styles.list}
            >
              {entries.map((entry, at) =>
                'group' in entry ? (
                  <li
                    key={`group ${entry.group}`}
                    role="group"
                    aria-labelledby={groupId(at)}
                    className={
                      entry.options.some((option) => shown.includes(options.indexOf(option)))
                        ? styles.group
                        : `${styles.group} ${styles.out}`
                    }
                  >
                    <div id={groupId(at)} role="presentation" className={styles.groupTitle}>
                      {entry.group}
                    </div>
                    {entry.options.map((option) => row(option, 'div'))}
                  </li>
                ) : (
                  row(entry, 'li')
                ),
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
