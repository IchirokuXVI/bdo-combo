import { classIconUrl } from '../../data/classIcons.ts'
import styles from './ClassIcon.module.scss'

export type ClassIconProps = {
  /** The class's name, as in `CLASSES`: "Dark Knight". */
  class: string
}

/**
 * The symbol of a class, as the official site draws it. It fills the box it
 * is put in, and is decoration: the class's name is always beside it. Give it
 * to a `SelectField` as the `picture` of a class option. It draws nothing for
 * a name that is not a class.
 */
export function ClassIcon({ class: name }: ClassIconProps) {
  const url = classIconUrl(name)
  if (!url) return null
  return <img className={styles.icon} src={url} alt="" draggable={false} />
}
