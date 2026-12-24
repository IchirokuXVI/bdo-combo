import type { CSSProperties } from 'react'
import type { Timeline } from '../../data/skillPage.ts'
import styles from './CancelTimeline.module.scss'

export type CancelTimelineProps = { timeline: Timeline }

/** A bar that starts later than this has its text before it (mock 91). */
const LATE = 0.7

/** "2 skills", "6 skills: Prime: Purge III, …"; one or two are named only. */
const skillsText = (skills: readonly string[]) =>
  skills.length > 2 ? `${skills.length} skills: ${skills.join(', ')}` : skills.join(', ')

/**
 * One start of a skill as a line of frames (mocks 88, 91 and 96): its
 * pieces, where its hits land, and a bar from each frame at which skills can
 * start, dashed when hits are lost there. It is one picture to screen
 * readers: the `CancelList` and the tables near it hold the same facts.
 */
export function CancelTimeline({ timeline }: CancelTimelineProps) {
  const { label, frames, ticks, pieces, hits, hitsLabel, rows } = timeline
  const place = (frame: number) => Math.min(frame / Math.max(frames, 1), 1)
  const at = (frame: number) => ({ '--at': `${place(frame) * 100}%` }) as CSSProperties
  const last = Math.max(...hits)
  return (
    <div role="img" aria-label={label} className={styles.timeline}>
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
      <div className={styles.rows}>
        {rows.map(({ frame, loses, skills }) => (
          <div key={`${frame} ${loses}`} className={styles.row} style={at(frame)}>
            <span className={loses ? `${styles.bar} ${styles.loses}` : styles.bar} />
            <span className={`${styles.text} ${place(frame) > LATE ? styles.before : styles.inside}`}>
              <span className={styles.number}>{frame}</span>{' '}
              <span className={styles.names}>{skillsText(skills)}</span>
              <span className={styles.count}>
                {skills.length > 1 ? `${skills.length} skills` : skills[0]}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
