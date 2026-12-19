import { kindOf } from '../../data/layoutEditing.ts'
import { Button } from '../Button/Button.tsx'
import styles from './SlotBox.module.scss'

export type SlotBoxProps = {
  /** C1 to C20, or Q1 to Q20. */
  name: string
  /** The skill in it; none when it has none yet. */
  skillName?: string
  onChooseSkill: () => void
  onRemove: () => void
}

/**
 * The raised box beside the selected slot of an unlocked layout (mock 37):
 * which slot it is, its skill, and the ways to change it. `LayoutView` places
 * it. To choose among the skills use a `SkillDialog`.
 */
export function SlotBox({ name, skillName, onChooseSkill, onRemove }: SlotBoxProps) {
  return (
    <div role="group" aria-label={`Slot ${name}`} className={styles.box}>
      <div className={styles.head}>
        <span className={styles.name}>{name}</span>
        <span className={styles.text}>
          <span>{kindOf(name) === 'cd' ? 'Cooldown slot' : 'Quick slot'}</span>
          <span className={styles.skill}>{skillName ?? 'No skill yet'}</span>
        </span>
      </div>
      <div className={styles.buttons}>
        <Button kind="other" onClick={onChooseSkill}>
          Choose skill
        </Button>
        <Button kind="other" onClick={onRemove}>
          Remove
        </Button>
      </div>
    </div>
  )
}
