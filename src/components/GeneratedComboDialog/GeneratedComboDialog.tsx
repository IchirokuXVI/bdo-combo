import { seconds } from '../../data/format.ts'
import type { GeneratedItem } from '../../data/generatorView.ts'
import { Dialog } from '../Dialog/Dialog.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './GeneratedComboDialog.module.scss'

export type GeneratedComboDialogProps = {
  /** "Combo 1". */
  title: string
  item: GeneratedItem
  /** "Use this combo". */
  onUse: () => void
  onClose: () => void
}

/**
 * The details of a generated combo: the skills the user must have learned,
 * and every skill in order with its time (mocks 155 and 158).
 */
export function GeneratedComboDialog({ title, item, onUse, onClose }: GeneratedComboDialogProps) {
  const { learn, skills } = item
  return (
    <Dialog
      title={title}
      details={item.summary}
      action={item.used ? undefined : 'Use this combo'}
      cancel="Close"
      onAction={onUse}
      onClose={onClose}
    >
      {/* It scrolls, so the keys must reach it. */}
      <div className={styles.scroll} role="region" aria-label={`Skills of ${title}`} tabIndex={0}>
        {learn.length > 0 && (
          <>
            <h3 className={styles.heading}>Skills to learn</h3>
            <ul className={styles.learn}>
              {learn.map(({ code, src, name }) => (
                <li key={code}>
                  <span className={styles.icon}>
                    <SkillIcon code={code} src={src} size="fill" />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </>
        )}
        <h3 className={styles.heading}>
          {skills.length} {skills.length === 1 ? 'skill' : 'skills'}, in order
        </h3>
        <ol className={styles.skills}>
          {skills.map(({ code, src, name, seconds: takes }, i) => (
            <li key={i}>
              <span className={styles.place} aria-hidden="true">
                {i + 1}
              </span>
              <span className={styles.icon}>
                <SkillIcon code={code} src={src} size="fill" />
              </span>
              <span className={styles.name}>{name}</span>
              {takes !== undefined && <span className={styles.time}>{seconds(takes)}</span>}
            </li>
          ))}
        </ol>
      </div>
    </Dialog>
  )
}
