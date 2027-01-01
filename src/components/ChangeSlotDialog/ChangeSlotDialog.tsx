import { InfoIcon, WarningIcon } from '@phosphor-icons/react'
import { useId, useState } from 'react'
import { kindOf, stopsChange } from '../../data/layoutEditing.ts'
import { Dialog } from '../Dialog/Dialog.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import type { ListSlot } from '../SlotList/SlotList.tsx'
import styles from './ChangeSlotDialog.module.scss'

export type ChangeSlotDialogProps = {
  /** The slot that gets another number: C1 to C20, or Q1 to Q20. */
  slot: string
  /** Q1 to Q20, on the layout or not. */
  quickSlots: readonly ListSlot[]
  /** C1 to C20, on the layout or not. */
  cooldownSlots: readonly ListSlot[]
  /** Called with the chosen slot. Take the dialog away then. */
  onMove: (to: string) => void
  onClose: () => void
}

const notFromQuickSlot = (slot: ListSlot) => `${slot.skill?.name} does not work from a quick slot`

/** What the move changes: a title and a line. */
function moveText(from: ListSlot, to: ListSlot): { title: string; line: string } {
  const key = to.hotkey ? `, which has the key ${to.hotkey}` : ''
  if (!to.placed && !to.skill) {
    const left = from.placed ? ' and leaves the layout' : ''
    return {
      title: `${to.name} is free`,
      line: from.skill
        ? `${from.skill.name} moves to ${to.name}${key}. ${from.name} is left with no skill${left}.`
        : `This slot becomes ${to.name}${key}. ${from.name} leaves the layout.`,
    }
  }
  if (!to.skill) return { title: `${to.name} has no skill yet`, line: 'The two slots change places.' }
  const gets = (skill: string, slot: ListSlot) =>
    `${skill} gets ${slot.name}${slot.hotkey ? ` and the key ${slot.hotkey}` : ''}`
  return {
    title: `${to.name} has ${to.skill.name}`,
    line:
      (from.skill
        ? `The two skills change places: ${gets(from.skill.name, to)}, ${gets(to.skill.name, from)}.`
        : `The two slots change places: ${gets(to.skill.name, from)}.`) +
      // Only the numbers change, so it is still not on the layout.
      (to.placed ? '' : ` ${to.skill.name} is still not shown on the layout.`),
  }
}

/**
 * Moves the skill of one slot of an unlocked layout to another slot number
 * (decision 0095, rows 8 to 12; screens 216 and 217). It shows all 40 slots;
 * a slot with a skill changes places with this one, and one where a skill
 * would come to a quick slot it does not work from cannot be chosen. Icons and
 * keys stay where they are. The number in a `SlotBox` and "Move to another
 * slot" in a `SkillDialog` open it. To choose another skill for the slot use a
 * `SkillDialog`.
 */
export function ChangeSlotDialog({
  slot,
  quickSlots,
  cooldownSlots,
  onMove,
  onClose,
}: ChangeSlotDialogProps) {
  const id = useId()
  const [picked, setPicked] = useState<string>()
  const all = [...quickSlots, ...cooldownSlots]
  const from = all.find(({ name }) => name === slot) ?? { name: slot }
  const to = all.find(({ name }) => name === picked)

  const { title, line } = to
    ? moveText(from, to)
    : { title: 'No slot chosen', line: 'Press the slot to move to.' }
  const warns = to?.skill !== undefined
  const StatusIcon = warns ? WarningIcon : InfoIcon

  function tile(one: ListSlot) {
    const now = one.name === slot
    const stopping = now ? undefined : stopsChange(from, one)
    const held = one.skill?.name ?? 'No skill'
    const look = now ? styles.now : stopping ? styles.no : one.name === picked ? styles.chosen : ''
    return (
      <button
        key={one.name}
        type="button"
        className={`${styles.tile} ${look}`}
        title={held}
        aria-label={[
          // First what is drawn, in its order.
          // A skill with no icon has its number drawn.
          !one.skill?.icon && one.skill?.code,
          one.name,
          now ? 'now' : one.hotkey,
          held,
          stopping && `cannot be chosen: ${notFromQuickSlot(stopping)}`,
        ]
          .filter(Boolean)
          .join(', ')}
        aria-pressed={one.name === picked}
        aria-disabled={now || stopping !== undefined}
        onClick={() => {
          if (!now && !stopping) setPicked(one.name)
        }}
      >
        {one.skill ? (
          // The space keeps the number of a skill with no icon apart. It is not drawn.
          <>
            <SkillIcon code={one.skill.code} src={one.skill.icon} size="list" />{' '}
          </>
        ) : (
          <span className={styles.hole} />
        )}
        <span className={styles.tileText}>
          <span className={styles.tileName}>{one.name}</span>{' '}
          {(now || kindOf(one.name) === 'qs') && (
            <span className={styles.tileKey}>{now ? 'Now' : one.hotkey}</span>
          )}
        </span>
      </button>
    )
  }

  const group = (name: string, note: string, slots: readonly ListSlot[]) => (
    <section className={styles.group} aria-labelledby={`${id}${name}`}>
      <h3 id={`${id}${name}`} className={styles.groupTitle}>
        {name}
      </h3>
      <p className={styles.groupNote}>{note}</p>
      <div className={styles.tiles}>{slots.map(tile)}</div>
    </section>
  )

  return (
    <Dialog
      wide
      title={`Move ${slot} to another slot`}
      details={`${kindOf(slot) === 'qs' ? 'Quick slot' : 'Cooldown slot'} with ${
        from.skill
          ? `${from.skill.name}. ${
              from.placed
                ? 'Its icon stays where it is on the layout.'
                : 'It is still not shown on the layout after the move.'
            }`
          : 'no skill yet. Its place on the layout stays.'
      }`}
      action={from.skill ? 'Move skill' : 'Move slot'}
      actionUnavailable={!picked}
      onAction={() => picked && onMove(picked)}
      onClose={onClose}
    >
      <div className={styles.groups}>
        {group(
          'Quick slots',
          kindOf(slot) === 'cd' && from.skill?.quickslot === false
            ? `${notFromQuickSlot(from)}.`
            : 'A key belongs to its quick slot and stays there.',
          quickSlots,
        )}
        {group('Cooldown slots', 'These have no key.', cooldownSlots)}
      </div>
      <ul className={styles.legend}>
        <li>Can be chosen. If it has a skill, the two change places</li>
        <li className={styles.unavailable}>
          Cannot be chosen: one of the two skills does not work from a quick slot
        </li>
      </ul>
      <div role="status" className={`${styles.status} ${warns ? styles.warns : ''}`}>
        <StatusIcon className={styles.icon} weight="bold" aria-hidden />
        <div>
          <strong className={styles.title}>{title}</strong>
          <div className={styles.line}>{line}</div>
        </div>
      </div>
    </Dialog>
  )
}
