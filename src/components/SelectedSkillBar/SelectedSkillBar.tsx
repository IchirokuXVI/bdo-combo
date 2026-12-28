import { CopyIcon, TrashIcon } from '@phosphor-icons/react'
import type { Ref } from 'react'
import type { StepEnd } from '../../data/comboTimeline.ts'
import { Button } from '../Button/Button.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import styles from './SelectedSkillBar.module.scss'

/** The hits of the selected skill. */
export type SelectedHits = {
  /** How many it lands now. */
  landed: number
  /** How many it has. */
  of: number
  /** The numbers it can land before the next skill, fewest first; none when it can land only the one. */
  ends?: readonly StepEnd[]
}

export type SelectedSkillBarProps = {
  /**
   * The selected step, such as "7. Black Moonlight", or the dragged one while
   * a skill is dragged; none when there is neither.
   */
  title?: string
  /** How long it takes, such as "Takes 0.62 s, cut short by Ghost Claw (0.96 s in full)". */
  text?: string
  /** None for a skill with no hits, or whose data does not say when they land. */
  hits?: SelectedHits
  /** Called with another number of hits than the skill lands now. */
  onHits: (end: StepEnd) => void
  onClone: () => void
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
 * The hits, Clone and Remove for the selected skill of the combo builder, and
 * what that skill does. Hits offers the lengths the skill's bar in
 * `ComboTimeline` can be dragged to, and is "not available" when the skill
 * has only one. Nothing here ever moves: a long text is cut with dots
 * (decision 0016, point 1). With nothing selected all is "not available".
 */
export function SelectedSkillBar({
  title,
  text,
  hits,
  onHits,
  onClone,
  onRemove,
  drop,
  removeRef,
}: SelectedSkillBarProps) {
  const selected = title !== undefined
  const numbers = hits?.ends ?? (hits ? [{ hits: hits.landed, seconds: undefined }] : [])
  return (
    <div role="toolbar" aria-label="Selected skill" className={styles.bar}>
      <p className={styles.text}>
        <strong className={`${styles.title} ${selected ? '' : styles.quiet}`}>
          {selected ? title : 'No skill selected'}
        </strong>
        <span className={styles.line}>
          {selected ? text : 'Select one to change, clone or remove it.'}
        </span>
      </p>
      <div className={styles.buttons}>
        <span className={styles.hits}>
          <SelectField
            label="Hits"
            beside="always"
            fill
            disabled={!selected || !hits?.ends}
            placeholder="–"
            options={numbers.map(({ hits: landed, seconds }) => ({
              value: String(landed),
              label: `${landed} of ${hits?.of}`,
              detail: seconds === undefined ? undefined : `${seconds.toFixed(2)} s`,
            }))}
            value={hits ? String(hits.landed) : ''}
            onChange={(value) => {
              const end = hits?.ends?.find((one) => String(one.hits) === value)
              if (end && end.hits !== hits?.landed) onHits(end)
            }}
          />
        </span>
        <span className={styles.clone}>
          {selected ? (
            <Button kind="other" onClick={onClone}>
              <CopyIcon weight="bold" aria-hidden />
              Clone
            </Button>
          ) : (
            <Button kind="unavailable">
              <CopyIcon weight="bold" aria-hidden />
              Clone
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
