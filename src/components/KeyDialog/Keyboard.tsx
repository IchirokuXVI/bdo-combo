import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { DrawnKey, Gap } from '../../data/keyboard.ts'
import { Popover } from '../Popover/Popover.tsx'
import styles from './Keyboard.module.scss'

/** A key of the drawn keyboard, as it is now. */
export type KeyState = {
  /** The key with ALT when it is on, such as "ALT + 8". */
  name: string
  /** It cannot be set. */
  unavailable?: boolean
  /**
   * What has it. `mark` is drawn on the key, such as "Q7"; with none, a dot.
   * `by` says each user in words: "Q7, Target Chase", "Sample Ninja A: jumps".
   */
  usedBy?: { mark?: string; by: readonly string[] }
  chosen?: boolean
}

export type KeyboardProps = {
  rows: readonly (readonly (DrawnKey | Gap)[])[]
  stateOf: (key: DrawnKey) => KeyState
  onPress: (key: DrawnKey) => void
}

const wide = (units: number) => ({ '--units': units }) as CSSProperties

/**
 * The drawn keyboard of the `KeyDialog`. One Tab stop; the arrow keys go from
 * key to key and skip those that cannot be set. Pressing a real key does not
 * choose it, so Tab, Space and Escape keep their usual job.
 */
export function Keyboard({ rows, stateOf, onPress }: KeyboardProps) {
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const area = useRef<HTMLDivElement>(null)
  const [reached, setReached] = useState<string>()
  const [pointed, setPointed] = useState<{ code: string; place: CSSProperties }>()

  const keys = rows.map((row) =>
    row.filter((one): one is DrawnKey => 'code' in one && !stateOf(one).unavailable),
  )
  const all = keys.flat()
  const tabStop =
    all.find(({ code }) => code === reached) ?? all.find((key) => stateOf(key).chosen) ?? all[0]
  const pointedKey = all.find(({ code }) => code === pointed?.code)
  const pointedState = pointedKey && stateOf(pointedKey)

  function point(code: string) {
    const key = buttons.current.get(code)!.getBoundingClientRect()
    const { left, top, width } = area.current!.getBoundingClientRect()
    const middle = key.left + key.width / 2 - left
    // Near an edge the details stay inside the keyboard.
    const share = middle / width
    const shift = share < 0.15 ? '0' : share > 0.85 ? '-100%' : '-50%'
    const edge = share < 0.15 ? key.left - left : share > 0.85 ? key.right - left : middle
    setPointed({
      code,
      place: { left: edge, top: key.bottom - top, transform: `translateX(${shift})` },
    })
  }

  function onKeyDown(event: KeyboardEvent, from: DrawnKey) {
    const middle = ({ code }: DrawnKey) => {
      const { left, width } = buttons.current.get(code)!.getBoundingClientRect()
      return left + width / 2
    }
    const rowIndex = keys.findIndex((row) => row.includes(from))
    const row = keys[rowIndex]
    const i = row.indexOf(from)
    /** The key nearest above or below, past rows with none. */
    const nearest = (step: 1 | -1) => {
      let next = rowIndex + step
      while (keys[next]?.length === 0) next += step
      return keys[next]?.toSorted(
        (a, b) => Math.abs(middle(a) - middle(from)) - Math.abs(middle(b) - middle(from)),
      )[0]
    }
    const moves: Readonly<Record<string, () => DrawnKey | undefined>> = {
      ArrowLeft: () => row[i - 1],
      ArrowRight: () => row[i + 1],
      ArrowUp: () => nearest(-1),
      ArrowDown: () => nearest(1),
      Home: () => row[0],
      End: () => row.at(-1),
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    const to = move()
    if (to) buttons.current.get(to.code)?.focus()
  }

  return (
    <div
      ref={area}
      role="group"
      aria-label="Keyboard"
      className={styles.keyboard}
      onPointerLeave={() => setPointed(undefined)}
    >
      {rows.map((row, r) => (
        <div key={r} className={styles.row}>
          {row.map((one, i) => {
            if ('gap' in one) return <span key={i} className={styles.gap} style={wide(one.gap)} />
            const { name, unavailable, usedBy, chosen } = stateOf(one)
            return (
              <button
                key={one.code}
                ref={(element) => {
                  if (element) buttons.current.set(one.code, element)
                  else buttons.current.delete(one.code)
                }}
                type="button"
                disabled={unavailable}
                tabIndex={one.code === tabStop?.code ? 0 : -1}
                // It has what can be read on the key, "8 Q7", in that order.
                aria-label={usedBy ? `${name}, ${usedBy.by.join(', ')}, in use` : name}
                aria-pressed={unavailable ? undefined : chosen === true}
                className={`${styles.key} ${usedBy ? styles.inUse : ''}`}
                style={wide(one.width)}
                onClick={() => onPress(one)}
                onKeyDown={(event) => onKeyDown(event, one)}
                onPointerEnter={() => point(one.code)}
                onFocus={() => {
                  setReached(one.code)
                  point(one.code)
                }}
                onBlur={() => setPointed(undefined)}
              >
                {one.label}{usedBy && ' '}
                {usedBy && <span className={styles.user}>{usedBy.mark ?? '\u25CF'}</span>}
              </button>
            )
          })}
        </div>
      ))}
      {pointed && pointedState?.usedBy && (
        <div className={styles.popover} style={pointed.place}>
          <Popover title={`${pointedState.name} is in use`} lines={pointedState.usedBy.by} />
        </div>
      )}
    </div>
  )
}
