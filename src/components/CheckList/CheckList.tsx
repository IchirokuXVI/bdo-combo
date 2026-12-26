import styles from './CheckList.module.scss'

/** One row of Checks. */
export type Check = {
  /** "OK" or "Problem" in front of the title; none for a row that is neither. */
  state?: 'ok' | 'problem'
  /** What is checked, such as "timing" or "Melee AP +20". */
  title: string
  /** What was found, such as "Longest time without renewing it: 4.4 s. It lasts 10 s.". */
  text: string
}

export type CheckListProps = { checks: readonly Check[] }

/**
 * The rows of Checks in the combo builder: each buff, the timing and the
 * loop when they are a problem (decision 0063), skills that cannot be learned
 * together (decision 0066), and the counts of links not
 * seen in footage and of skills with no timings;
 * for a class from the game's files, that its times are estimates and the
 * pairs that are not sure (app-screens.md, "Loops and buffs"). Each row says "OK" or "Problem" in
 * words, never by colour alone. Use `Message` for one thing that happened.
 */
export function CheckList({ checks }: CheckListProps) {
  return (
    <ul className={styles.list}>
      {checks.map((check) => (
        <li key={`${check.title} ${check.text}`} className={styles.row}>
          <strong className={styles.title}>
            {check.state === 'ok' ? 'OK: ' : check.state === 'problem' ? 'Problem: ' : ''}
            {check.title}
          </strong>
          <span className={styles.text}>{check.text}</span>
        </li>
      ))}
    </ul>
  )
}
