import { ArrowLeftIcon, ArrowRightIcon, TrashIcon } from '@phosphor-icons/react'
import type { Ref } from 'react'
import { Button } from '../Button/Button.tsx'
import styles from './SelectedSkillBar.module.scss'

export type SelectedSkillBarProps = {
  /**
   * The selected step, such as "7. Black Moonlight", or the dragged one while
   * a skill is dragged; none when there is neither.
   */
  title?: string
  /** How long it takes, such as "Takes 0.64 s, cut short by Ghost Claw (0.99 s in full)". */
  text?: string
  canEarlier: boolean
  canLater: boolean
  onEarlier: () => void
  onLater: () => void
  onRemove: () => void
  /**
   * While a skill of the combo is dragged, Remove is where it can be dropped
   * (mock 20). `over`: the pointer is on it now.
   */
  drop?: 'ready' | 'over'
  /** The place a dragged skill is dropped to remove it, for `ComboStrip`. */
  removeRef?: Ref<HTMLSpanElement>
}

/**
 * Earlier, Later and Remove for the selected skill of the combo builder, and
 * what that skill does. The buttons never move: a long text is cut with dots
 * (decision 0016, point 1). With nothing selected they are "not available".
 */
export function SelectedSkillBar({
  title,
  text,
  canEarlier,
  canLater,
  onEarlier,
  onLater,
  onRemove,
  drop,
  removeRef,
}: SelectedSkillBarProps) {
  const selected = title !== undefined
  return (
    <div role="toolbar" aria-label="Selected skill" className={styles.bar}>
      <p className={styles.text}>
        <strong className={`${styles.title} ${selected ? '' : styles.quiet}`}>
          {selected ? title : 'No skill selected'}
        </strong>
        <span className={styles.line}>
          {selected ? text : 'Select a skill in the combo to move or remove it.'}
        </span>
      </p>
      <div className={styles.buttons}>
        <span className={styles.move}>
          {selected && canEarlier ? (
            <Button kind="other" onClick={onEarlier}>
              <ArrowLeftIcon weight="bold" aria-hidden />
              Earlier
            </Button>
          ) : (
            <Button kind="unavailable">
              <ArrowLeftIcon weight="bold" aria-hidden />
              Earlier
            </Button>
          )}
        </span>
        <span className={styles.move}>
          {selected && canLater ? (
            <Button kind="other" onClick={onLater}>
              Later
              <ArrowRightIcon weight="bold" aria-hidden />
            </Button>
          ) : (
            <Button kind="unavailable">
              Later
              <ArrowRightIcon weight="bold" aria-hidden />
            </Button>
          )}
        </span>
        <span
          ref={removeRef}
          className={`${styles.remove} ${drop ? styles.drop : ''} ${drop === 'over' ? styles.over : ''}`}
        >
          {selected ? (
            <Button kind="other" onClick={onRemove}>
              <TrashIcon weight="bold" aria-hidden />
              {drop ? 'Drop here to remove' : 'Remove'}
            </Button>
          ) : (
            <Button kind="unavailable">
              <TrashIcon weight="bold" aria-hidden />
              Remove
            </Button>
          )}
        </span>
      </div>
    </div>
  )
}
