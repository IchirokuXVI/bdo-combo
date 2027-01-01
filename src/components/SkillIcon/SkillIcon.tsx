import styles from './SkillIcon.module.scss'

export type SkillIconProps = {
  /** The skill's number, such as `4719`. Shown when there is no icon. */
  code: string
  /** The icon's address. Without it the number is shown in a box of the same size. */
  src?: string
  /**
   * `list`: 32 px, `strip`: 44 px, the design standard's sizes. `fill`: as
   * large as the box it is placed in, as in the layout miniature.
   */
  size: 'list' | 'strip' | 'fill'
}

/**
 * A skill's icon, or its number in a box of the same size when the app has no
 * icon for it (decision 0027). It is decoration: the text beside it, or the
 * picture it is part of, names the skill.
 */
export function SkillIcon({ code, src, size }: SkillIconProps) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={`${styles.icon} ${styles[size]}`}
        draggable={false}
      />
    )
  }
  return (
    <span aria-hidden="true" className={`${styles.icon} ${styles.code} ${styles[size]}`}>
      <span className={styles.codeText}>{code}</span>
    </span>
  )
}
