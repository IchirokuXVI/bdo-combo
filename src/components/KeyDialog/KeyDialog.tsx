import { InfoIcon, WarningIcon } from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import {
  characterLabel,
  classText,
  type CharacterGroup,
} from '../../data/characterGroups.ts'
import { actionsText } from '../../data/gameActions.ts'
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
  keyUse,
  sameKey,
  type CharacterKey,
  type SlotKey,
  type SlotKeys,
} from '../../data/quickSlotKeys.ts'
import { Button } from '../Button/Button.tsx'
import { FacePicture } from '../CharacterCard/FacePicture.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { InfoPoint } from '../InfoPoint/InfoPoint.tsx'
import { Message } from '../Message/Message.tsx'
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

/** Select character: whose keys are shown as in use, beside the layout's own. */
export type CharacterChoice = {
  /**
   * Every character of the game's folder, in its groups. `reading`, `failed`,
   * or `no folder` when it is not connected: then only "No character".
   */
  groups: readonly CharacterGroup[] | 'reading' | 'failed' | 'no folder'
  /** The number of the selected character; `''` for "No character". */
  chosen: string
  onChoose: (number: string) => void
  /** The keys the selected character uses, its quick slots left out. */
  keys?: readonly CharacterKey[] | 'reading' | 'failed'
  readFace: (number: string) => Promise<ImageBitmap | undefined>
  /** The button that connects the folder, when this browser can. */
  connect?: ReactNode
}

export type KeyDialogProps = {
  /** The quick slot, 1 to 20. */
  slot: number
  /** Every key of the layout, this slot's too. */
  keys: SlotKeys
  /** Quick slot number → the name of its skill. */
  skillNames: Readonly<Record<string, string | undefined>>
  keyboard: KeyboardSetting
  character: CharacterChoice
  /** The chosen key; none for "Not set". */
  onUse: (key: SlotKey | undefined) => void
  onClose: () => void
}

/**
 * Sets the key of a quick slot of an unlocked layout on a drawn keyboard, as
 * the game's "Set Hotkey" window (decision 0037, mocks 55 to 57). A key of
 * another quick slot is red and can be chosen: that slot is left with none,
 * and the dialog says so first. With a character selected, the keys it uses
 * for anything else are red too. The `SlotBox` and the `SlotList` open it.
 */
export function KeyDialog({
  slot,
  keys,
  skillNames,
  keyboard,
  character,
  onUse,
  onClose,
}: KeyDialogProps) {
  const current: SlotKey | undefined = keys[slot]
  const [alt, setAlt] = useState(current?.alt ?? false)
  // `null`: Not set was pressed. `undefined`: no key chosen.
  const [picked, setPicked] = useState<number | null | undefined>(current?.keyCode)

  const name = slotName('qs', slot)
  const withAlt = (keyCode: number): SlotKey => ({ keyCode, ...(alt && { alt: true }) })
  const chosen = typeof picked === 'number' ? withAlt(picked) : undefined
  const changed = picked !== undefined && !sameKey(chosen, current)

  const groups = typeof character.groups === 'string' ? [] : character.groups
  const selected = groups
    .flatMap((group) => group.characters)
    .find(({ number }) => number === character.chosen)
  const who = selected && characterLabel(selected)
  const characterKeys = typeof character.keys === 'object' && selected ? character.keys : []
  const usersOf = (key: SlotKey) => keyUse(keys, key, slot, characterKeys)
  const slotText = (other: number) => {
    const skill = skillNames[other]
    return skill ? `${slotName('qs', other)}, ${skill}` : slotName('qs', other)
  }
  const use = changed && chosen ? usersOf(chosen) : undefined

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
    const used = usersOf(withAlt(keyCode))
    return {
      name: full,
      chosen: keyCode === picked,
      usedBy: used && {
        mark: used.slot === undefined ? undefined : slotName('qs', used.slot),
        by: [
          ...(used.slot === undefined ? [] : [slotText(used.slot)]),
          ...(used.actions.length > 0 ? [`${who}: ${actionsText(used.actions)}`] : []),
        ],
      },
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
    if (use?.slot !== undefined) {
      return {
        title: `${label} is the key of ${slotText(use.slot)}`,
        line: `If you use it here, ${slotName('qs', use.slot)} is left with no key.`,
      }
    }
    if (use) {
      return {
        title: `${label} is in use on ${who}: ${actionsText(use.actions)}`,
        line: 'If you use it here, it will do something else on that character.',
      }
    }
    return {
      title: `${label} is free`,
      line:
        who && typeof character.keys === 'object'
          ? `No other quick slot of this layout uses it, and ${who} does not either.`
          : 'No other quick slot of this layout uses it.',
    }
  }
  const { title, line } = status()
  const StatusIcon = use ? WarningIcon : InfoIcon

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
          label="Select character"
          options={[
            { value: '', label: 'No character' },
            ...groups.map((group) => ({
              group: group.label,
              options: group.characters.map((one) => ({
                value: one.number,
                label: characterLabel(one),
                detail: classText(one) || undefined,
                picture: (
                  // The name beside it says who it is.
                  <span className={styles.face} aria-hidden>
                    <FacePicture
                      small
                      label={characterLabel(one)}
                      read={() => character.readFace(one.number)}
                    />
                  </span>
                ),
              })),
            })),
          ]}
          value={selected?.number ?? ''}
          onChange={character.onChoose}
        />
        {character.groups === 'no folder' && character.connect}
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
      {character.groups === 'failed' && (
        <Message kind="problem" title="Your characters could not be read.">
          Check that the game's folder is still there, then open this window again.
        </Message>
      )}
      {selected && character.keys === 'failed' && (
        <Message kind="problem" title={`The keys of ${who} could not be read.`}>
          Only the keys of this layout's other quick slots are marked.
        </Message>
      )}
      <div>
        <Keyboard
          rows={drawnKeyboard(keyboard.choice, keyboard.found)}
          stateOf={stateOf}
          onPress={({ keyCode }) => setPicked(keyCode)}
        />
        <ul className={styles.legend}>
          <li>Free</li>
          <li className={styles.inUse}>In use: the slot that has it, or a dot for the character</li>
          <li className={styles.unavailable}>Cannot be set</li>
        </ul>
      </div>
      <div
        role="status"
        className={`${styles.status} ${use ? styles.warns : ''}`}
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
