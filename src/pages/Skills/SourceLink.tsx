import type { SourceText } from '../../data/ourChanges.ts'
import styles from './SkillsPage.module.scss'

/** Where a value comes from: anything on the web is a link, a test in the game is words. */
export function SourceLink({ source }: { source: SourceText }) {
  const text = (
    <>
      {source.text}
      {source.date && (
        <>
          , <span className={styles.date}>{source.date}</span>
        </>
      )}
    </>
  )
  if (!source.href) return text
  return (
    <a href={source.href} target="_blank" rel="noreferrer">
      {text}
    </a>
  )
}
