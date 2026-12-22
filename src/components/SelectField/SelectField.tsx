import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import styles from './SelectField.module.scss'

export type SelectOption = {
  value: string
  label: string
  /** Drawn before the label. Screen readers skip it: say it in `hint`. */
  icon?: ReactNode
  /** Read after the label by screen readers only, such as "highest first". */
  hint?: string
  /** A picture before the label in the list only, such as a character's face. */
  picture?: ReactNode
  /** Quiet text at the right of its row in the list only, such as "Ninja, Succession". */
  detail?: string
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
  /** The label left of the box, as the combo builder's Class; above it on a phone. */
  beside?: boolean
  /**
   * Not available: it shows its value, or the placeholder saying why, and
   * cannot be opened. Such as Spec while no class is chosen.
   */
  disabled?: boolean
}

// Letters typed within this time search the options as one word.
const TYPE_AHEAD_MS = 500

function OptionText({ option }: { option: SelectOption }) {
  return (
    <>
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
  const fieldRef = useRef<HTMLDivElement>(null)
  const typed = useRef({ text: '', at: 0 })

  const found = options.findIndex((option) => option.value === value)
  const empty = found === -1 && placeholder !== undefined
  const chosenIndex = Math.max(0, found)
  const last = options.length - 1

  useEffect(() => {
    if (open) document.getElementById(`${id}option${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, id])

  function show(index = chosenIndex) {
    setActive(index)
    setOpen(true)
  }

  function choose(index: number) {
    setOpen(false)
    onChange(options[index].value)
  }

  /** The next option whose label starts with what was typed, or none. */
  function search(key: string, from: number): number | undefined {
    const now = Date.now()
    const text = now - typed.current.at < TYPE_AHEAD_MS ? typed.current.text + key : key
    typed.current = { text, at: now }
    const wanted = text.toLowerCase()
    // The same letter again moves on to the next match; a word stays on its own.
    const start = text.length === 1 ? from + 1 : from
    for (let step = 0; step < options.length; step++) {
      const index = (start + step) % options.length
      if (options[index].label.toLowerCase().startsWith(wanted)) return index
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
      } else if (letter) {
        event.preventDefault()
        show(search(event.key, chosenIndex) ?? chosenIndex)
      }
      return
    }
    const movesTo: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      Home: 0,
      End: last,
      PageDown: Math.min(last, active + 10),
      PageUp: Math.max(0, active - 10),
    }
    if (event.key in movesTo) {
      event.preventDefault()
      setActive(movesTo[event.key])
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      choose(active)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
    } else if (event.key === 'Tab') {
      // Keeps the option moved to, then lets focus move on.
      choose(active)
    } else if (letter) {
      event.preventDefault()
      setActive(search(event.key, active) ?? active)
    }
  }

  function row(option: SelectOption, Tag: 'li' | 'div') {
    const index = options.indexOf(option)
    const said = [option.label, option.detail, option.hint].filter(Boolean)
    return (
      <Tag
        key={option.value}
        id={optionId(index)}
        role="option"
        aria-label={said.length > 1 ? said.join(', ') : undefined}
        aria-selected={index === chosenIndex && !empty}
        className={index === active ? `${styles.option} ${styles.active}` : styles.option}
        // Keeps focus on the field, so it does not close before the click.
        onMouseDown={(event) => event.preventDefault()}
        onMouseMove={() => setActive(index)}
        onClick={() => choose(index)}
      >
        {option.picture}
        <OptionText option={option} />
        {option.detail && <span className={styles.detail}>{option.detail}</span>}
        {/* In every row, so the list is as wide whichever is chosen. */}
        <CheckIcon className={styles.check} weight="bold" aria-hidden />
      </Tag>
    )
  }

  return (
    <div
      className={[styles.field, fill && styles.fill, beside && styles.beside]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        id={labelId}
        className={styles.label}
        onClick={disabled ? undefined : () => fieldRef.current?.focus()}
      >
        {label}
      </span>
      <div className={styles.box}>
        <div
          ref={fieldRef}
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          className={disabled ? `${styles.combobox} ${styles.disabled}` : styles.combobox}
          aria-disabled={disabled || undefined}
          aria-labelledby={labelId}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open ? optionId(active) : undefined}
          onClick={disabled ? undefined : () => (open ? setOpen(false) : show())}
          onKeyDown={disabled ? undefined : onKeyDown}
          onBlur={() => setOpen(false)}
        >
          {/* Every option sits in the same place, so the field is as wide as
              the longest one; only the chosen one shows. */}
          <span className={styles.value}>
            {empty && <span className={`${styles.text} ${styles.placeholder}`}>{placeholder}</span>}
            {options.map((option, index) =>
              index === chosenIndex && !empty ? (
                <span key={option.value} className={styles.text}>
                  <OptionText option={option} />
                </span>
              ) : (
                <span key={option.value} className={`${styles.text} ${styles.sizer}`} aria-hidden>
                  <OptionText option={option} />
                </span>
              ),
            )}
          </span>
          {!disabled && <CaretDownIcon className={styles.caret} weight="bold" aria-hidden />}
        </div>
        {open && (
          <ul id={listId} role="listbox" aria-labelledby={labelId} className={styles.list}>
            {entries.map((entry, at) =>
              'group' in entry ? (
                <li
                  key={`group ${entry.group}`}
                  role="group"
                  aria-labelledby={groupId(at)}
                  className={styles.group}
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
        )}
      </div>
    </div>
  )
}
