import { InfoIcon, WarningIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import {
  automaticLabel,
  drawnKeyboard,
  type DrawnKey,
  type KeyboardChoice,
  type TypedCharacters,
} from '../../data/keyboard.ts'
import { slotName } from '../../data/layoutEditing.ts'
import {
  canBeSet,
  keyLabel,
  sameKey,
  slotWithKey,
  type SlotKey,
  type SlotKeys,
} from '../../data/quickSlotKeys.ts'
import { Button } from '../Button/Button.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { InfoPoint } from '../InfoPoint/InfoPoint.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'
import { Keyboard, type KeyState } from './Keyboard.tsx'
import styles from './KeyDialog.module.scss'

/** Which keyboard is drawn. */
export type KeyboardSetting = {
  choice: KeyboardChoice
  /** What the browser tells of the user's keyboard; none when it does not. */
  found?: TypedCharacters
  onChange: (choice: KeyboardChoice) => void
}

export type KeyDialogProps = {
  /** The quick slot, 1 to 20. */
  slot: number
  /** Every key of the layout, this slot's too. */
  keys: SlotKeys
  /** Quick slot number → the name of its skill. */
  skillNames: Readonly<Record<string, string | undefined>>
  keyboard: KeyboardSetting
  /** The chosen key; none for "Not set". */
  onUse: (key: SlotKey | undefined) => void
  onClose: () => void
}

/**
 * Sets the key of a quick slot of an unlocked layout on a drawn keyboard, as
 * the game's "Set Hotkey" window (decision 0037, mocks 55 and 56). A key of
 * another quick slot is red and can be chosen: that slot is left with none,
 * and the dialog says so first. The `SlotBox` and the `SlotList` open it.
 */
export function KeyDialog({ slot, keys, skillNames, keyboard, onUse, onClose }: KeyDialogProps) {
  const current: SlotKey | undefined = keys[slot]
  const [alt, setAlt] = useState(current?.alt ?? false)
  // `null`: Not set was pressed. `undefined`: no key chosen.
  const [picked, setPicked] = useState<number | null | undefined>(current?.keyCode)

  const name = slotName('qs', slot)
  const withAlt = (keyCode: number): SlotKey => ({ keyCode, ...(alt && { alt: true }) })
  const chosen = typeof picked === 'number' ? withAlt(picked) : undefined
  const changed = picked !== undefined && !sameKey(chosen, current)
  const taken = chosen && slotWithKey(keys, chosen, slot)

  function changeAlt(on: boolean) {
    setAlt(on)
    // The chosen key follows, unless Windows needs it together with ALT.
    if (on && typeof picked === 'number' && !canBeSet({ keyCode: picked, alt: true })) {
      setPicked(undefined)
    }
  }

  function stateOf({ keyCode, label }: DrawnKey): KeyState {
    const full = alt ? `ALT + ${label}` : label
    if (keyCode === undefined || !canBeSet(withAlt(keyCode))) return { name: full, unavailable: true }
    const other = slotWithKey(keys, withAlt(keyCode), slot)
    return {
      name: full,
      chosen: keyCode === picked,
      usedBy:
        other === undefined
          ? undefined
          : { slot: slotName('qs', other), skillName: skillNames[other] },
    }
  }

  /** What is chosen, and what it changes. */
  function status(): { title: string; line: string } {
    if (picked === null) {
      return { title: `${name} will have no key`, line: 'You can set one again later.' }
    }
    if (!chosen) return { title: 'No key chosen', line: 'Press a key on this keyboard.' }
    const label = keyLabel(chosen)
    if (!changed) {
      return {
        title: `${name} has ${label}`,
        line: 'Press another key to change it, or Not set to remove it.',
      }
    }
    if (taken !== undefined) {
      const other = slotName('qs', taken)
      const skill = skillNames[taken]
      return {
        title: `${label} is the key of ${skill ? `${other}, ${skill}` : other}`,
        line: `If you use it here, ${other} is left with no key.`,
      }
    }
    return { title: `${label} is free`, line: 'No other quick slot of this layout uses it.' }
  }
  const { title, line } = status()
  const StatusIcon = taken === undefined ? InfoIcon : WarningIcon

  return (
    <Dialog
      wide
      title={`Key for ${name}`}
      details={`Quick slot with ${skillNames[slot] ?? 'no skill yet'}. Choose the key that triggers it.`}
      action="Use key"
      actionUnavailable={!changed}
      otherAction={
        current ? (
          <Button kind="other" pressed={picked === null} onClick={() => setPicked(null)}>
            Not set
          </Button>
        ) : (
          <Button kind="unavailable">Not set</Button>
        )
      }
      onAction={() => onUse(chosen)}
      onClose={onClose}
    >
      <div className={styles.options}>
        <SelectField
          label="Keyboard"
          options={[
            { value: 'automatic', label: automaticLabel(keyboard.found) },
            { value: 'qwerty', label: 'QWERTY' },
            { value: 'azerty', label: 'AZERTY' },
            { value: 'qwertz', label: 'QWERTZ' },
          ]}
          value={keyboard.choice}
          onChange={(choice) => keyboard.onChange(choice as KeyboardChoice)}
        />
        <InfoPoint
          label="About ALT combinations"
          title="The game does not offer keys with ALT"
          lines={[
            'You can set one here, but not in the game.',
            'Its quick slot in the game shows only the key: 8, not ALT + 8.',
            'The game can remove it. If you set 8 for another quick slot in the game, it takes 8 as already used and removes ALT + 8 from this one.',
          ]}
        >
          <Toggle
            label="Use ALT combination"
            help="Not officially supported by the game"
            checked={alt}
            onChange={changeAlt}
          />
        </InfoPoint>
      </div>
      <div>
        <Keyboard
          rows={drawnKeyboard(keyboard.choice, keyboard.found)}
          stateOf={stateOf}
          onPress={({ keyCode }) => setPicked(keyCode)}
        />
        <ul className={styles.legend}>
          <li>Free</li>
          <li className={styles.inUse}>In use</li>
          <li className={styles.unavailable}>Cannot be set</li>
        </ul>
      </div>
      <div
        role="status"
        className={`${styles.status} ${taken !== undefined ? styles.warns : ''}`}
      >
        <StatusIcon className={styles.icon} weight="bold" aria-hidden />
        <div>
          <strong className={styles.title}>{title}</strong>
          <div className={styles.line}>{line}</div>
        </div>
      </div>
    </Dialog>
  )
}
