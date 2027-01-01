import { useEffect, useRef, useState } from 'react'
import { NOTHING_FOUND, type FoundClass } from '../../data/characterClass.ts'
import { classText } from '../../data/characterGroups.ts'
import { oneSpec, specsOf } from '../../data/classes.ts'
import { knownClass, type SetClass } from '../../data/knownCharacters.ts'
import { Button } from '../Button/Button.tsx'
import { NotSavedMessage, type NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { ClassIcon } from '../ClassIcon/ClassIcon.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { LONGEST_NAME } from '../../data/savedRecords.ts'
import { TextField } from '../TextField/TextField.tsx'
import styles from './CharacterCard.module.scss'
import { FacePicture, type ReadFace } from './FacePicture.tsx'

/** What the user set for a character: each one, or none. */
export type CharacterValues = { name?: string; class?: string; spec?: string }

export type CharacterCardProps = {
  /** What to call it while it has no name and no class, such as "Character 4". */
  label: string
  /** What the user set for it before, when anything. */
  saved?: CharacterValues
  /** The class and spec the app found from its skills; left out with no folder. */
  found?: FoundClass
  /** Every class of the game. */
  classes: readonly string[]
  /** Reads its face picture; left out when there is none to read. */
  readFace?: ReadFace
  /** Saves what the user set, and returns why it could not. */
  onSave: (values: CharacterValues) => NotSavedReason | undefined
  /** How many saved items it is on, with Remove beside it, when it can be removed. */
  removable?: { items: number; onRemove: () => void }
}

const list = new Intl.ListFormat('en-GB')

/**
 * The line under the fields: where the class and spec came from, or what is
 * missing before the character can be picked. Nothing when all is the user's.
 */
function noteOf(set: CharacterValues, found: FoundClass): { text: string; missing?: true } | undefined {
  const known = knownClass(set, found)
  if (known.classes.length !== 1) {
    return {
      text:
        found.classes.length > 1
          ? `Its skills fit ${list.format(found.classes)}. Choose one, so it can be picked.`
          : 'Choose a class, so it can be picked.',
      missing: true,
    }
  }
  if (found.classes.length === 0) return undefined
  const [only] = known.classes
  if (found.classes.length > 1) {
    return { text: `You chose the class. Its skills fit ${list.format(found.classes)}.` }
  }
  if (found.classes[0] !== only) {
    return { text: `You chose the class. Its skills say ${classText(found)}.` }
  }
  if (oneSpec(only)) return { text: `Class found from its skills. ${only} has one spec.` }
  if (!found.spec) {
    return {
      text: known.spec
        ? 'Class found from its skills. You chose the spec.'
        : 'Class found from its skills. They do not tell the spec.',
    }
  }
  return {
    text:
      known.spec === found.spec
        ? 'Class and spec found from its skills.'
        : `You chose the spec. Its skills say ${found.spec}.`,
  }
}

const same = (a: CharacterValues, b: CharacterValues) =>
  a.name === b.name && a.class === b.class && a.spec === b.spec

/**
 * One character in Characters (mock 58): its face picture, an optional name,
 * and its class and spec. The app fills in what the character's skills tell
 * and the user can change both; what the user sets wins (decision 0038). Each
 * change is saved as it is made: a class or spec when chosen, the name when
 * it is left or Enter pressed.
 */
export function CharacterCard({
  label,
  saved,
  found = NOTHING_FOUND,
  classes,
  readFace,
  onSave,
  removable,
}: CharacterCardProps) {
  const [name, setName] = useState(saved?.name ?? '')
  const [chosen, setChosen] = useState<SetClass>({ class: saved?.class, spec: saved?.spec })
  const [reason, setReason] = useState<NotSavedReason>()

  // Changed elsewhere, such as in another tab.
  const [shown, setShown] = useState(saved)
  if (saved && !same(saved, shown ?? {})) {
    setShown(saved)
    setName(saved.name ?? '')
    setChosen({ class: saved.class, spec: saved.spec })
  }

  function save(typed: string, set: SetClass) {
    const values: CharacterValues = {
      ...(typed.trim() && { name: typed.trim() }),
      ...(set.class && { class: set.class }),
      ...(set.spec && { spec: set.spec }),
    }
    if (same(values, saved ?? {})) return
    setReason(onSave(values))
  }

  function choose(set: SetClass) {
    setChosen(set)
    save(name, set)
  }

  // Closing the dialog while the name is being typed does not lose it.
  const onLeave = useRef(() => {})
  useEffect(() => {
    onLeave.current = () => save(name, chosen)
  })
  useEffect(() => () => onLeave.current(), [])

  const known = knownClass(chosen, found)
  const only = known.classes.length === 1 ? known.classes[0] : undefined
  const note = noteOf(chosen, found)
  const title = saved?.name ?? (classText(known) || label)
  return (
    <div
      role="group"
      aria-label={title}
      className={styles.card}
      onKeyDown={(event) => {
        if (event.key === 'Enter' && event.target instanceof HTMLInputElement) save(name, chosen)
      }}
    >
      <FacePicture label={title} read={readFace} />
      <div className={styles.top}>
        <TextField
          label="Name (optional)"
          value={name}
          maxLength={LONGEST_NAME}
          onChange={setName}
          onBlur={() => save(name, chosen)}
        />
        {removable && (
          <div className={styles.status}>
            {removable.items === 0
              ? 'On no saved item'
              : `On ${removable.items} saved item${removable.items === 1 ? '' : 's'}`}
            <Button kind="minor" aria-label={`Remove ${title}`} onClick={removable.onRemove}>
              Remove
            </Button>
          </div>
        )}
      </div>
      <div className={styles.pair}>
        <SelectField
          label="Class"
          fill
          placeholder={known.classes.length > 1 ? known.classes.join(' or ') : 'Choose a class'}
          search="Search classes"
          pictures
          options={classes.map((one) => ({
            value: one,
            label: one,
            picture: <ClassIcon class={one} />,
          }))}
          value={only ?? ''}
          // The spec chosen before was of the other class.
          onChange={(value) => choose({ class: value })}
        />
        <SelectField
          label="Spec"
          fill
          disabled={!only || oneSpec(only) !== undefined}
          placeholder={only ? 'Choose a spec' : 'Choose a class first'}
          options={(only ? specsOf(only) : []).map((one) => ({ value: one, label: one }))}
          value={known.spec ?? ''}
          onChange={(value) => choose({ class: chosen.class, spec: value })}
        />
      </div>
      {note && <p className={note.missing ? `${styles.note} ${styles.missing}` : styles.note}>{note.text}</p>}
      {reason && (
        <div className={styles.notSaved}>
          <NotSavedMessage reason={reason} />
        </div>
      )}
    </div>
  )
}
