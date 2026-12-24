import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState } from 'react'
import { searchRows, type SkillRow } from '../../data/skillPage.ts'
import { ChangedMark } from '../ChangedMark/ChangedMark.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './SkillList.module.scss'

export type SkillListProps = {
  /** The class and spec, as it is written: "Hashashin, Succession". */
  of: string
  rows: readonly SkillRow[]
  /** The number of the skill that is shown. */
  current?: string
  /** The address of a skill's icon. */
  iconOf: (no: string) => string | undefined
  /** The address of a skill. */
  hrefOf: (no: string) => string
}

/** Where the rows start: the search field stays over them. */
const rowsStart = (list: HTMLElement) => list.querySelector('ul')?.offsetTop ?? 0

/**
 * Every skill of a class to choose from, one link a row, with a search field
 * (mocks 88 and 95). It scrolls on its own beside the skill, and is as long
 * as its rows on a phone, where it has a page to itself. To add skills to a
 * combo, use a `PickList`.
 */
export function SkillList({ of, rows, current, iconOf, hrefOf }: SkillListProps) {
  const [search, setSearch] = useState('')
  const id = useId()
  const box = useRef<HTMLElement>(null)
  const shown = searchRows(rows, search)

  // The skill of the address can be far down: the list, not the page, scrolls to it.
  useEffect(() => {
    const list = box.current
    const row = list?.querySelector<HTMLElement>('[aria-current]')
    if (!list || !row) return
    const top = row.offsetTop
    const seen = top >= list.scrollTop + rowsStart(list) && top + row.offsetHeight <= list.scrollTop + list.clientHeight
    if (!seen) list.scrollTop = top - list.clientHeight / 2
  }, [current])

  return (
    <section ref={box} aria-label={`Skills of ${of}`} className={styles.panel}>
      <div className={styles.search}>
        <label htmlFor={id} className={styles.label}>
          Search skills
        </label>
        <span className={styles.box}>
          <MagnifyingGlassIcon className={styles.glass} weight="bold" aria-hidden />
          <input
            id={id}
            type="text"
            autoComplete="off"
            spellCheck={false}
            className={styles.input}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </span>
        <p role="status" className={styles.none}>
          {shown.length === 0 && `No skill of ${of} has that name.`}
        </p>
      </div>
      {shown.length > 0 && (
        <ul className={styles.list}>
          {shown.map(({ no, name, line, mark }) => (
            <li key={no}>
              <a
                href={hrefOf(no)}
                aria-current={no === current ? 'true' : undefined}
                className={styles.row}
              >
                <SkillIcon code={no} src={iconOf(no)} size="list" />
                <span className={styles.text}>
                  <span className={styles.name}>{name}</span>
                  <span className={styles.line}>
                    {mark ? (
                      <ChangedMark>{line ? `${mark}, ${line}` : mark}</ChangedMark>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
