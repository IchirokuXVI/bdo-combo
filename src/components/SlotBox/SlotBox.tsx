import { PencilSimpleIcon } from '@phosphor-icons/react'
import { kindOf } from '../../data/layoutEditing.ts'
import { Button } from '../Button/Button.tsx'
import styles from './SlotBox.module.scss'

export type SlotBoxProps = {
  /** C1 to C20, or Q1 to Q20. */
  name: string
  /** The skill in it; none when it has none yet, and then the text cannot be changed. */
  skillName?: string
  /** The text of its skill: an input or a note. None: "No text". */
  text?: string
  /** The text was pressed: opens a `SkillTextDialog`. */
  onChangeText: () => void
  onChooseSkill: () => void
  onRemove: () => void
}

/**
 * The raised box beside the selected slot of an unlocked layout (mock 37):
 * which slot it is, its skill, the skill's text as a button with a pencil, and
 * the ways to change it. It has the same size for every slot and text; a long
 * text is cut. `LayoutView` places it. To choose among the skills use a `SkillDialog`.
 */
export function SlotBox({
  name,
  skillName,
  text,
  onChangeText,
  onChooseSkill,
  onRemove,
}: SlotBoxProps) {
  const shown = text ?? 'No text'
  return (
    <div role="group" aria-label={`Slot ${name}`} className={styles.box}>
      <div className={styles.head}>
        <span className={styles.name}>{name}</span>
        <span className={styles.text}>
          <span>{kindOf(name) === 'cd' ? 'Cooldown slot' : 'Quick slot'}</span>
          <span className={styles.skill}>{skillName ?? 'No skill yet'}</span>
        </span>
      </div>
      <div className={styles.input}>
        {skillName ? (
          <Button kind="other" aria-label={`${shown}, change the text`} onClick={onChangeText}>
            <span className={styles.inputText}>{shown}</span>
            <PencilSimpleIcon aria-hidden weight="bold" />
          </Button>
        ) : (
          <Button kind="unavailable">
            <span className={styles.inputText}>No text</span>
          </Button>
        )}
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
