import { useLayoutEffect, useRef, useState } from 'react'
import { listed } from '../../data/format.ts'
import { kindOf } from '../../data/layoutEditing.ts'
import { miniatureView } from '../../data/miniatureView.ts'
import { Button } from '../Button/Button.tsx'
import { Message } from '../Message/Message.tsx'
import { LayoutMiniature, type MiniatureSlot } from '../LayoutMiniature/LayoutMiniature.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import { TextField } from '../TextField/TextField.tsx'
import { WarningLine } from '../WarningLine/WarningLine.tsx'
import { WideDialog } from '../WideDialog/WideDialog.tsx'
import styles from './SkillDialog.module.scss'

/** A skill a slot can show. */
export type SkillChoice = {
  /** What the slot saves: the skill's number, as text. */
  code: string
  name: string
  /** Without it the code is drawn in its place. */
  icon?: string
  /** Whether the game lets it go in a quickslot. Left out: the app does not know, and lists it. */
  quickslot?: boolean
}

export type SkillDialogProps = {
  /** The slot it is for: C1 to C20, or Q1 to Q20. */
  slot: string
  /** Every slot that is on the layout, for the map and for where each skill is. */
  slots: readonly MiniatureSlot[]
  /** The slots that have a skill but are not on the layout. */
  notShown?: readonly { name: string; skill: string }[]
  /**
   * Every skill of the class. A quickslot lists only those that fit one.
   * Left out while they are still being read, and when that failed.
   */
  skills?: readonly SkillChoice[]
  /** Given when the skills could not be read: the window says so, and "Try again" reads them again. */
  onReadAgain?: () => void
  onChoose: (code: string) => void
  /** Moves the skill to another slot: opens a `ChangeSlotDialog` in place of this one. */
  onChangeSlot: () => void
  /** Puts the slot on the layout: given for one that is not on it. */
  onShow?: () => void
  /** Takes the slot, with its skill, out of the layout. */
  onRemove: () => void
  onClose: () => void
}

const IN_THIS_SLOT = 'In this slot'

/** "In slot C16", "In slot Q14, not shown", "In slots C1 and Q14 (not shown)"; nothing for a skill in no slot. */
function whereIs(
  code: string,
  slot: string,
  slots: readonly { name: string; skill?: string }[],
  notShown: readonly { name: string }[],
) {
  const holding = slots
    .filter(({ skill }) => skill === code)
    .map(({ name }) => name)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  if (holding.includes(slot)) return IN_THIS_SLOT
  if (holding.length === 0) return undefined
  const hidden = (name: string) => notShown.some((one) => one.name === name)
  if (holding.length === 1) return `In slot ${holding[0]}${hidden(holding[0]) ? ', not shown' : ''}`
  return `In slots ${listed(holding.map((name) => (hidden(name) ? `${name} (not shown)` : name)))}`
}

/**
 * Chooses the skill of one slot of an unlocked layout, moves it to another
 * slot, or takes the slot away (mocks 30 and 33): a search, a map with the slot marked, and every skill
 * that fits the slot, with the slots it is already in. A slot that is not on
 * the layout has "Show on the layout", and a warning once it has a skill
 * (screen 219). Where the tooltips do
 * not say which skills fit a quick slot, it lists them all and says that it
 * does not know. While those skills are read it
 * says so, and when that failed it offers to try again.
 */
export function SkillDialog({
  slot,
  slots,
  notShown = [],
  skills,
  onReadAgain,
  onChoose,
  onChangeSlot,
  onShow,
  onRemove,
  onClose,
}: SkillDialogProps) {
  const [search, setSearch] = useState('')
  const quick = kindOf(slot) === 'qs'
  const hidden = notShown.some(({ name }) => name === slot)
  const fitting = (skills ?? []).filter((skill) => !quick || skill.quickslot !== false)
  const notKnown = quick && fitting.some((skill) => skill.quickslot === undefined)
  const wanted = search.trim().toLowerCase()
  const found = fitting.filter(({ name }) => name.toLowerCase().includes(wanted))

  // The list keeps the height it has with every skill, so a search that
  // finds few does not change the dialog's size.
  const list = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const element = list.current!
    element.style.minHeight = `${element.offsetHeight}px`
  }, [])

  return (
    <WideDialog title={`${quick ? 'Quick slot' : 'Cooldown slot'} ${slot}`} onClose={onClose}>
      <div className={styles.head}>
        <div className={styles.search}>
          <p className={styles.details}>
            {onShow ? 'Choose the skill of this slot.' : 'Choose the skill this slot shows.'}
            {quick &&
              fitting.length > 0 &&
              (notKnown
                ? ' The app does not know which of these the game allows in a quick slot.'
                : ' Only skills that work from a quick slot are listed.')}
            {hidden && (
              <span className={styles.warning}>
                <WarningLine>This slot has a skill but is not shown on the layout.</WarningLine>
              </span>
            )}
          </p>
          {fitting.length > 0 && (
            <TextField label="Search skills" value={search} onChange={setSearch} />
          )}
        </div>
        <div className={styles.map}>
          <LayoutMiniature
            label={onShow ? 'Map of the layout' : `Map of the layout, ${slot} marked`}
            // Every slot: the card's rule could leave this one out.
            layout={{ slots, view: miniatureView(slots, { every: true }) }}
            marked={slot}
          />
        </div>
        <div className={styles.buttons}>
          {onShow && (
            <Button kind="other" onClick={onShow}>
              Show on the layout
            </Button>
          )}
          {/* With no skill and no place there is nothing to move or to remove. */}
          {(!onShow || hidden) && (
            <>
              <Button kind="other" onClick={onChangeSlot}>
                Move to another slot
              </Button>
              <Button kind="other" onClick={onRemove}>
                {onShow ? 'Remove skill' : 'Remove slot'}
              </Button>
            </>
          )}
        </div>
      </div>
      <div ref={list}>
        {found.length > 0 ? (
          <ul className={styles.skills} aria-label="Skills">
            {found.map(({ code, name, icon }) => {
              const where = whereIs(code, slot, [...slots, ...notShown], notShown)
              return (
                <li key={code}>
                  <button
                    type="button"
                    className={styles.skill}
                    aria-current={where === IN_THIS_SLOT || undefined}
                    onClick={() => onChoose(code)}
                  >
                    <SkillIcon code={code} src={icon} size="list" />
                    <span className={styles.text}>
                      <span>{name}</span>
                      {where && <span className={styles.where}>{where}</span>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : skills === undefined && onReadAgain ? (
          <Message
            kind="problem"
            title="The skills of this class could not be read."
            action={
              <Button kind="other" onClick={onReadAgain}>
                Try again
              </Button>
            }
          >
            Check your connection, then try again. If it keeps failing, reload the page.
          </Message>
        ) : (
          <p className={styles.none} role="status">
            {skills === undefined
              ? 'Reading the skills of this class'
              : fitting.length === 0
                ? 'No skills for this class yet.'
                : `No skill has "${search.trim()}" in its name.`}
          </p>
        )}
      </div>
    </WideDialog>
  )
}
