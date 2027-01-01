import { useId, type ReactNode } from 'react'
import { listed } from '../../data/format.ts'
import { kindOf } from '../../data/layoutEditing.ts'
import { Button } from '../Button/Button.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './SlotList.module.scss'

/** A slot of a layout, with its skill when it holds one. */
export type ListSlot = {
  /** C1 to C20, or Q1 to Q20. */
  name: string
  /** It is on the layout. Without a skill it is still hidden in game. */
  placed?: boolean
  /** The key of a quick slot, "ALT + 8". */
  hotkey?: string
  /** The other cooldown slots with the same skill. */
  alsoIn?: readonly string[]
  skill?: {
    code: string
    name: string
    icon?: string
    /** What it is pressed with; none on a quick slot, which has its key. */
    input?: string
    /** Seconds; none when unknown. */
    cooldown?: number
    /** Whether the game lets it go in a quick slot. Left out: the app does not know. */
    quickslot?: boolean
  }
}

export type SlotListProps = {
  /** "Cooldown slots" or "Quick slots". */
  title: string
  slots: readonly ListSlot[]
  /** While the layout is unlocked: pressing a slot on the layout chooses its skill. Every quick slot can be given a key. */
  editing?: {
    /** The names of the selected slots. */
    selected?: readonly string[]
    onPress: (name: string) => void
    /** The key of a quick slot was pressed: opens a `KeyDialog`. */
    onPressKey: (name: string) => void
  }
  /** A `Button` at the right of the title, for the whole list: "Import my keybinds". */
  action?: ReactNode
}

/**
 * "SFT+E, 10 s cooldown"; a skill with no skill data shows its name only.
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
 * Slots are named as in the layout picture. Quick slots have their key at the
 * right (mock 54). With `editing`, the slots on the layout are buttons
 * (mock 37), and so is the key of every quick slot. `action` is a button for the whole list (mock 28).
 */
export function SlotList({ title, slots, editing, action }: SlotListProps) {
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
          // A skill with no name of its own shows its code or number as its
          // name: the box beside it stays empty, so it is not there twice.
          const named = slot.skill !== undefined && slot.skill.name !== slot.skill.code
          // With no icon the code or number is drawn in the box: the button's name says it too.
          const drawn = named && !slot.skill?.icon
          const content = (
            <>
              {slot.skill ? (
                // Apart from the skill's name. The space is not drawn.
                <>
                  <SkillIcon code={named ? slot.skill.code : ''} src={slot.skill.icon} size="list" />{' '}
                </>
              ) : (
                <span aria-hidden="true" className={styles.empty} />
              )}
              <span id={`${id}${slot.name}text`} className={styles.text}>
                <span>{text(slot, editing !== undefined)}</span>{' '}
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
                  aria-current={editing.selected?.includes(slot.name) || undefined}
                  // The drawn code is decoration to a screen reader, so the name is
                  // written out with it: "C1 2124 Sah Spree of Sonan IV Also in slot C2".
                  {...(drawn
                    ? {
                        'aria-label': [slot.name, slot.skill?.code, text(slot, true), note(slot)]
                          .filter(Boolean)
                          .join(' '),
                      }
                    : { 'aria-labelledby': `${id}${slot.name} ${id}${slot.name}text` })}
                  onClick={() => editing.onPress(slot.name)}
                >
                  {content}
                </button>
              ) : (
                <span className={styles.content}>{content}</span>
              )}
              {kindOf(slot.name) === 'qs' && (
                <span className={styles.hotkey}>
                  {editing ? (
                    <Button
                      kind="other"
                      aria-label={
                        slot.hotkey
                          ? `${slot.hotkey}, change the key of ${slot.name}`
                          : `Set key of ${slot.name}`
                      }
                      onClick={() => editing.onPressKey(slot.name)}
                    >
                      {slot.hotkey ?? 'Set key'}
                    </Button>
                  ) : (
                    slot.hotkey
                  )}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
