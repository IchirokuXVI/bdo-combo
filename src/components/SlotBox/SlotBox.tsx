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
  /** The key of a quick slot, "ALT + 8". None: "Set key". */
  hotkey?: string
  /** The text of a cooldown slot was pressed: opens a `SkillTextDialog`. */
  onChangeText: () => void
  /** The key of a quick slot was pressed: opens a `KeyDialog`. */
  onChangeKey: () => void
  onChooseSkill: () => void
  onRemove: () => void
}

/**
 * The raised box beside the selected slot of an unlocked layout (mock 37):
 * which slot it is, its skill, a button with a pencil for the skill's text or
 * the key of a quick slot, and the ways to change it. It has the same size for
 * every slot and text; a long text is cut. `LayoutView` places it. To choose
 * among the skills use a `SkillDialog`.
 */
export function SlotBox({
  name,
  skillName,
  text,
  hotkey,
  onChangeText,
  onChangeKey,
  onChooseSkill,
  onRemove,
}: SlotBoxProps) {
  const isQuick = kindOf(name) === 'qs'
  const shown = isQuick ? (hotkey ?? 'Set key') : (text ?? 'No text')
  return (
    <div role="group" aria-label={`Slot ${name}`} className={styles.box}>
      <div className={styles.head}>
        <span className={styles.name}>{name}</span>
        <span className={styles.text}>
          <span>{isQuick ? 'Quick slot' : 'Cooldown slot'}</span>
          <span className={styles.skill}>{skillName ?? 'No skill yet'}</span>
        </span>
      </div>
      <div className={styles.input}>
        {isQuick || skillName ? (
          <Button
            kind="other"
            aria-label={
              isQuick ? (hotkey ? `${shown}, change the key` : shown) : `${shown}, change the text`
            }
            onClick={isQuick ? onChangeKey : onChangeText}
          >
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
