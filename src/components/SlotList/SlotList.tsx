import type { ReactNode } from 'react'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './SlotList.module.scss'

/** A slot of a layout, with its skill when it holds one. */
export type ListSlot = {
  /** C1 to C20, or Q1 to Q20. */
  name: string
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
}

/** "Shift + E, 10 s cooldown"; a skill with no skill data shows its name only. */
function note(skill: NonNullable<ListSlot['skill']>) {
  const parts = [skill.input, skill.cooldown !== undefined ? `${skill.cooldown} s cooldown` : undefined]
  return parts.filter(Boolean).join(', ')
}

/**
 * One kind of slot of a layout, all twenty of them: the skill in each, with
 * its input and cooldown, or "Not used" for a slot the game hides (mock 3).
 * Slots are named as in the layout picture.
 */
export function SlotList({ title, slots, action }: SlotListProps) {
  const used = slots.filter((slot) => slot.skill).length
  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.head}>
        <div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.count}>
            {used} of {slots.length} used.
          </p>
        </div>
        {action}
      </div>
      <ul className={styles.list}>
        {slots.map((slot) => (
          <li key={slot.name} className={`${styles.slot} ${slot.skill ? '' : styles.unused}`}>
            <span className={styles.name}>{slot.name}</span>
            {slot.skill ? (
              <SkillIcon code={slot.skill.code} src={slot.skill.icon} size="list" />
            ) : (
              <span aria-hidden="true" className={styles.empty} />
            )}
            <span className={styles.text}>
              <span>{slot.skill ? slot.skill.name : 'Not used'}</span>
              <span className={styles.note}>{slot.skill ? note(slot.skill) : 'Hidden in game'}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
