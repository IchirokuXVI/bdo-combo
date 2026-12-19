import { useEffect, useRef, useState } from 'react'
import { Button } from '../Button/Button.tsx'
import { NotSavedMessage, type NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { TextField } from '../TextField/TextField.tsx'
import styles from './CharacterCard.module.scss'
import { FacePicture, type ReadFace } from './FacePicture.tsx'

export type CharacterValues = { name: string; class: string }

export type CharacterCardProps = {
  /** What to call it while it has no name, such as "Character 4". */
  label: string
  /** Its saved name and class, when it has them. */
  saved?: CharacterValues
  /** Every class of the game. */
  classes: readonly string[]
  /** Reads its face picture; left out when there is none to read. */
  readFace?: ReadFace
  /** Saves it, and returns why it could not. Never called without a name and a class. */
  onSave: (values: CharacterValues) => NotSavedReason | undefined
  /** How many saved items it is on, with Remove beside it, when it can be removed. */
  removable?: { items: number; onRemove: () => void }
}

function statusOf(name: string, className: string) {
  if (name && className) return 'Can be picked'
  if (name) return 'Choose a class to finish'
  return className ? 'Type a name to finish' : 'Not named'
}

/**
 * One character in Characters: its face picture, and the name and class the
 * user gives it, because the game's files hold neither (decision 0033). It
 * saves itself once it has both: when a class is chosen, and when the name is
 * left or Enter pressed.
 */
export function CharacterCard({
  label,
  saved,
  classes,
  readFace,
  onSave,
  removable,
}: CharacterCardProps) {
  const [name, setName] = useState(saved?.name ?? '')
  const [className, setClassName] = useState(saved?.class ?? '')
  const [reason, setReason] = useState<NotSavedReason>()

  // Changed elsewhere, such as in another tab.
  const [shown, setShown] = useState(saved)
  if (saved && (saved.name !== shown?.name || saved.class !== shown?.class)) {
    setShown(saved)
    setName(saved.name)
    setClassName(saved.class)
  }

  function save(typed: string, chosen: string) {
    const values = { name: typed.trim(), class: chosen }
    if (!values.name || !values.class) return
    if (values.name === saved?.name && values.class === saved.class) return
    setReason(onSave(values))
  }

  // Closing the dialog while the name is being typed does not lose it.
  const onLeave = useRef(() => {})
  useEffect(() => {
    onLeave.current = () => save(name, className)
  })
  useEffect(() => () => onLeave.current(), [])

  const title = saved?.name ?? label
  return (
    <div role="group" aria-label={title} className={styles.card}>
      <FacePicture label={title} read={readFace} />
      <div
        className={styles.fields}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && event.target instanceof HTMLInputElement) {
            save(name, className)
          }
        }}
      >
        <TextField
          label="Name"
          value={name}
          onChange={setName}
          onBlur={() => {
            // A saved character always has a name.
            if (saved && !name.trim()) setName(saved.name)
            else save(name, className)
          }}
        />
        <SelectField
          label="Class"
          fill
          placeholder="Choose a class"
          options={classes.map((one) => ({ value: one, label: one }))}
          value={className}
          onChange={(chosen) => {
            setClassName(chosen)
            save(name, chosen)
          }}
        />
        <div className={styles.status}>
          {removable ? (
            <>
              {removable.items === 0
                ? 'On no saved item'
                : `On ${removable.items} saved item${removable.items === 1 ? '' : 's'}`}
              <Button kind="minor" aria-label={`Remove ${title}`} onClick={removable.onRemove}>
                Remove
              </Button>
            </>
          ) : (
            statusOf(name.trim(), className)
          )}
        </div>
      </div>
      {reason && (
        <div className={styles.notSaved}>
          <NotSavedMessage reason={reason} />
        </div>
      )}
    </div>
  )
}
