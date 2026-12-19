import { useId, type ReactNode } from 'react'
import { listed } from '../../data/format.ts'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './SlotList.module.scss'

/** A slot of a layout, with its skill when it holds one. */
export type ListSlot = {
  /** C1 to C20, or Q1 to Q20. */
  name: string
  /** It is on the layout. Without a skill it is still hidden in game. */
  placed?: boolean
  /** The other cooldown slots with the same skill. */
  alsoIn?: readonly string[]
  skill?: {
    code: string
    name: string
    icon?: string
    /** What it is pressed with; none on a quickslot, pressed by its own key. */
    input?: string
    /** Seconds; none when unknown. */
    cooldown?: number
  }
}

export type SlotListProps = {
  /** "Cooldown slots" or "Quick slots". */
  title: string
  slots: readonly ListSlot[]
  /** Buttons right of the title, such as "Import my keybinds". */
  action?: ReactNode
  /** While the layout is unlocked: pressing a slot on the layout chooses its skill. */
  editing?: {
    /** The name of the selected slot. */
    selected?: string
    onPress: (name: string) => void
  }
}

/**
 * "Shift + E, 10 s cooldown"; a skill with no skill data shows its name only.
 * A skill that is in another cooldown slot too says where.
 */
function note({ skill, alsoIn = [] }: ListSlot) {
  if (!skill) return 'Hidden in game'
  if (alsoIn.length > 0) return `Also in ${alsoIn.length > 1 ? 'slots' : 'slot'} ${listed(alsoIn)}`
  const parts = [skill.input, skill.cooldown !== undefined ? `${skill.cooldown} s cooldown` : undefined]
  return parts.filter(Boolean).join(', ')
}

/** What a slot holds, and for one that is not on the layout, that it is not used. */
function text(slot: ListSlot, editing: boolean) {
  if (slot.skill) return slot.skill.name
  if (!slot.placed) return 'Not used'
  return editing ? 'Choose a skill' : 'No skill yet'
}

/**
 * One kind of slot of a layout, all twenty of them: the skill in each, with
 * its input and cooldown, or "Not used" for a slot the game hides (mock 3).
 * Slots are named as in the layout picture. With `editing`, the slots on the
 * layout are buttons (mock 37).
 */
export function SlotList({ title, slots, action, editing }: SlotListProps) {
  const id = useId()
  const used = slots.filter((slot) => slot.skill).length
  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.head}>
        <div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.count}>
            {used} of {slots.length} used.{editing && ' Press a slot to choose its skill.'}
          </p>
        </div>
        {action}
      </div>
      <ul className={styles.list}>
        {slots.map((slot) => {
          const content = (
            <>
              {slot.skill ? (
                <SkillIcon code={slot.skill.code} src={slot.skill.icon} size="list" />
              ) : (
                <span aria-hidden="true" className={styles.empty} />
              )}
              <span id={`${id}${slot.name}text`} className={styles.text}>
                <span>{text(slot, editing !== undefined)}</span>
                <span className={styles.note}>{note(slot)}</span>
              </span>
            </>
          )
          return (
            <li key={slot.name} className={`${styles.slot} ${slot.skill ? '' : styles.unused}`}>
              <span id={`${id}${slot.name}`} className={styles.name}>
                {slot.name}
              </span>
              {editing && slot.placed ? (
                <button
                  type="button"
                  className={`${styles.choose} ${slot.alsoIn ? styles.twice : ''}`}
                  aria-current={slot.name === editing.selected || undefined}
                  aria-labelledby={`${id}${slot.name} ${id}${slot.name}text`}
                  onClick={() => editing.onPress(slot.name)}
                >
                  {content}
                </button>
              ) : (
                <span className={styles.content}>{content}</span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
