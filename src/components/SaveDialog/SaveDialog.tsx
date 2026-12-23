import { useState } from 'react'
import { Dialog } from '../Dialog/Dialog.tsx'
import { NotSavedMessage, type NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { ClassIcon } from '../ClassIcon/ClassIcon.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { TextField } from '../TextField/TextField.tsx'
import { TickRows } from '../TickRows/TickRows.tsx'

export type SaveCharacter = { id: string; name: string; class: string }

export type SaveClass = { class: string; spec: string }

type Item = { item: 'combo' | 'layout'; name: string; class: string }

export type SaveTask =
  /** A ready-made combo or layout goes to the Library. */
  | (Item & { kind: 'save' })
  /** A ready-made layout goes to the Library, to be unlocked there (decision 0015). */
  | (Item & { kind: 'unlock'; item: 'layout' })
  /** A saved one gets another name or other characters; `characters` are the ids of its own now. */
  | (Item & { kind: 'edit'; characters: readonly string[] })
  /** A combo built in the combo builder, saved for the first time: it has no name yet. */
  | { kind: 'new combo'; class: string }
  /** An empty layout of a class the user picks. */
  | { kind: 'new layout'; classes: readonly SaveClass[]; start: SaveClass }
  /** An empty layout on the page of a combo, which says the class; no `combo` when the page has none. */
  | { kind: 'new layout here'; combo?: string; class: string }

export type SaveValues = {
  /** Never empty: the name it had when the user leaves the field empty. */
  name: string
  characters: readonly string[]
  /** The chosen class, for a new layout only. */
  of?: SaveClass
}

export type SaveDialogProps = {
  task: SaveTask
  /** Every character with a name and a class. Those of other classes are not listed. */
  characters: readonly SaveCharacter[]
  /** Saves it, and returns why it could not. The dialog closes when it could. */
  onSave: (values: SaveValues) => NotSavedReason | undefined
  onClose: () => void
}

const className = (of: SaveClass) => `${of.class}, ${of.spec}`

/** One character starts ticked; of two or more, none does (decision 0034). */
const startTicked = (listed: readonly SaveCharacter[]) =>
  listed.length === 1 ? [listed[0].id] : []

function textsOf(task: SaveTask) {
  if (task.kind === 'new layout') {
    return {
      title: 'New layout',
      details: 'Starts empty, with no combo assigned.',
      oldName: 'New layout',
      help: 'Leave it empty to call it "New layout".',
      listed: 'Only characters of the class above are listed.',
      action: 'Create layout',
    }
  }
  if (task.kind === 'new combo') {
    return {
      title: 'Save combo',
      details: 'It goes to your Library. You can change it again later.',
      oldName: 'New combo',
      help: 'Leave it empty to call it "New combo".',
      listed: `Only ${task.class} characters are listed, because this combo is for ${task.class}.`,
      action: 'Save to Library',
    }
  }
  if (task.kind === 'new layout here') {
    return {
      title: 'New layout',
      details: task.combo
        ? `Starts empty, assigned to the combo "${task.combo}".`
        : 'Starts empty, with no combo assigned.',
      oldName: 'New layout',
      help: 'Leave it empty to call it "New layout".',
      listed: `Only ${task.class} characters are listed, because this layout is for ${task.class}.`,
      action: 'Create layout',
    }
  }
  const edit = task.kind === 'edit'
  const unlock = task.kind === 'unlock'
  return {
    title: unlock ? 'Save this layout to edit it' : `${edit ? 'Edit' : 'Save'} ${task.item}`,
    details: unlock
      ? 'Ready-made layouts stay as they are. You edit your own copy.'
      : task.name,
    oldName: task.name,
    help: `Leave it empty to keep the name "${task.name}".`,
    listed: `Only ${task.class} characters are listed, because this ${task.item} is for ${task.class}.`,
    action: unlock ? 'Save and unlock' : edit ? 'Save changes' : 'Save to Library',
  }
}

/**
 * Asks for the name and the characters of a combo or layout: when it is saved
 * from Browse (mock 6), when a ready-made layout is unlocked (mock 18), when
 * a saved one is edited, when the combo builder saves a new combo, and for a new layout,
 * which also asks for the class (mock 35) unless a combo says it. With no character of the class the
 * question about characters is left out.
 */
export function SaveDialog({ task, characters, onSave, onClose }: SaveDialogProps) {
  const creating = task.kind === 'new layout'
  const charactersOf = (name: string) => characters.filter((one) => one.class === name)

  const [of, setOf] = useState(creating ? task.start : undefined)
  const [name, setName] = useState(task.kind === 'edit' ? task.name : '')
  const listed = charactersOf(creating ? of!.class : task.class)
  const [ticked, setTicked] = useState<readonly string[]>(
    task.kind === 'edit' ? task.characters : startTicked(listed),
  )
  const [reason, setReason] = useState<NotSavedReason>()
  const texts = textsOf(task)

  function save() {
    const refused = onSave({ name: name.trim() || texts.oldName, characters: ticked, of })
    setReason(refused)
    if (!refused) onClose()
  }

  return (
    <Dialog
      title={texts.title}
      details={texts.details}
      action={texts.action}
      onAction={save}
      onClose={onClose}
    >
      {creating && of && (
        <SelectField
          label="Class"
          search="Search classes"
          pictures
          options={task.classes.map((one) => ({
            value: className(one),
            label: className(one),
            picture: <ClassIcon class={one.class} />,
          }))}
          value={className(of)}
          onChange={(value) => {
            const next = task.classes.find((one) => className(one) === value)!
            setOf(next)
            // Another class has other characters; another spec has the same ones.
            if (next.class !== of.class) setTicked(startTicked(charactersOf(next.class)))
          }}
        />
      )}
      <TextField label="Name (optional)" value={name} onChange={setName} help={texts.help} />
      {listed.length > 0 && (
        <TickRows
          question="Which characters will use it?"
          options={listed.map((one) => ({ id: one.id, label: one.name }))}
          ticked={ticked}
          onChange={setTicked}
          help={texts.listed}
        />
      )}
      {reason && <NotSavedMessage reason={reason} />}
    </Dialog>
  )
}
