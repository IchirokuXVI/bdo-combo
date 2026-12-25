import type { CSSProperties } from 'react'
import type { Timeline, TimelineRow } from '../../data/skillPage.ts'
import styles from './CancelTimeline.module.scss'

export type CancelTimelineProps = {
  timeline: Timeline
  /** The row that is pressed: one of the timeline's own `rows`. */
  chosen?: TimelineRow
  /** Called with the row the user presses, also when it is the chosen one. */
  onPress: (row: TimelineRow) => void
}

/** A bar that starts later than this has its text before it (mock 91). */
const LATE = 0.7

/**
 * "6 skills: Prime: Purge III, …"; one or two are named only. Screen readers
 * hear only the number of a longer row: the table under it names them.
 */
function Skills({ skills }: { skills: TimelineRow['skills'] }) {
  const names = skills.map(({ name }) => name).join(', ')
  if (skills.length <= 2) return names
  return (
    <>
      {skills.length} skills<span aria-hidden="true">: {names}</span>
    </>
  )
}

/**
 * One start of a skill as a line of frames (mocks 88, 91 and 96): its
 * pieces, where its hits land, and a bar from each frame at which skills can
 * start, dashed when hits are lost there. Each of those rows is a button that
 * chooses its skills (mocks 140 to 143), for the `CancelList` under it to put
 * first. The rest is one picture to screen readers: the tables near it hold
 * the same facts.
 */
export function CancelTimeline({ timeline, chosen, onPress }: CancelTimelineProps) {
  const { label, frames, ticks, pieces, hits, hitsLabel, rows } = timeline
  const place = (frame: number) => Math.min(frame / Math.max(frames, 1), 1)
  const at = (frame: number) => ({ '--at': `${place(frame) * 100}%` }) as CSSProperties
  const last = Math.max(...hits)
  return (
    <div className={styles.timeline}>
      <div role="img" aria-label={label}>
      <div className={styles.ticks}>
        {ticks.map((tick) => (
          <span key={tick} className={styles.tick} style={at(tick)}>
            <span
              className={`${styles.frame} ${tick === 0 ? styles.first : place(tick) > 0.97 ? styles.end : ''}`}
            >
              {tick}
            </span>
          </span>
        ))}
      </div>
      <div className={styles.pieces}>
        {pieces.map(({ no, speed, from, to }) => (
          <span
            key={no}
            className={styles.piece}
            style={{ left: `${place(from) * 100}%`, width: `${(place(to) - place(from)) * 100}%` }}
          >
            <span className={styles.pieceText}>
              Piece {no}, {speed}
            </span>
            <span className={styles.pieceNumber}>{no}</span>
          </span>
        ))}
      </div>
      <div className={styles.hits}>
        {[...new Set(hits)].map((hit) => (
          <span key={hit} className={styles.hit} style={at(hit)} />
        ))}
        {hits.length > 0 && (
          <span
            className={`${styles.hitsLabel} ${place(last) > LATE ? styles.before : styles.after}`}
            style={at(place(last) > LATE ? Math.min(...hits) : last)}
          >
            {hitsLabel}
          </span>
        )}
      </div>
      </div>
      <div role="group" aria-label="Skills by the frame they can start at" className={styles.rows}>
        {rows.map((row) => {
          const { frame, loses, skills } = row
          return (
            <button
              key={`${frame} ${loses}`}
              type="button"
              className={styles.row}
              style={at(frame)}
              aria-pressed={row === chosen}
              onClick={() => onPress(row)}
            >
              <span className={loses ? `${styles.bar} ${styles.loses}` : styles.bar} />
              <span
                className={`${styles.text} ${place(frame) > LATE ? styles.before : styles.inside}`}
              >
                <span className={styles.readerOnly}>
                  Frame {frame},{loses && ' hits are lost,'}
                </span>{' '}
                <span aria-hidden="true" className={styles.number}>
                  {frame}
                </span>{' '}
                <span className={styles.names}>
                  <Skills skills={skills} />
                </span>
                <span className={styles.count}>
                  {skills.length > 1 ? `${skills.length} skills` : skills[0].name}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
