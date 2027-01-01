import { useState } from 'react'
import { Button } from '../Button/Button.tsx'
import { ChoiceRows } from '../ChoiceRows/ChoiceRows.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { NotSavedMessage, type NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { ClassIcon } from '../ClassIcon/ClassIcon.tsx'
import { Message } from '../Message/Message.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { LONGEST_NAME } from '../../data/savedRecords.ts'
import { TextField } from '../TextField/TextField.tsx'
import { TickRows } from '../TickRows/TickRows.tsx'

export type SaveCharacter = { id: string; name: string; class: string }

export type SaveClass = { class: string; spec: string }

type Item = { item: 'combo' | 'layout'; name: string; class: string }

export type SaveTask =
  /** A ready-made combo or layout goes to the Library. */
  | (Item & { kind: 'save' })
  /** A ready-made layout, or that of a shared link, goes to the Library, to be unlocked there (decision 0015). */
  | (Item & { kind: 'unlock'; item: 'layout'; shared?: boolean })
  /** A saved one gets another name or other characters; `characters` are the ids of its own now. */
  | (Item & { kind: 'edit'; characters: readonly string[] })
  /** A combo built in the combo builder, saved for the first time: it has no name yet. */
  | { kind: 'new combo'; class: string }
  /** An empty layout of a class the user picks. */
  | { kind: 'new layout'; classes: readonly SaveClass[]; start: SaveClass }
  /** An empty layout on the page of a combo, which says the class; no `combo` when the page has none. */
  | { kind: 'new layout here'; combo?: string; class: string }

/** What is saved of a layout from the game. */
export type SavedPart = 'skills' | 'places'

/** A layout from the game goes to the Library (mocks 83, 84 and 87). */
export type GameSaveTask = {
  kind: 'from game'
  /** "Preset 1". */
  layout: string
  /** How many slots it shows. */
  slots: number
  /** The layout of the app with the same places. */
  known?: {
    /** "This layout is already in the app." */
    title: string
    text: string
    /** "Open it instead". */
    onOpen: () => void
  }
  /** It is this ready-made layout: a copy of it is saved, and nothing is asked. */
  copyOf?: { name: string; class: string }
  /** The character whose skills can be saved with the places. */
  character?: {
    /** The id of its record. */
    id: string
    name: string
    /** What its skills can be saved as: one class and spec, or those it may have. */
    classes: readonly SaveClass[]
    /** What is saved with it, and what is left out. `of` is none while it is not chosen. */
    help: (of: SaveClass | undefined) => string
  }
  /** Every class with each of its specs, for "Only the places". */
  classes: readonly SaveClass[]
  /** The class that starts chosen. None: the user has to choose. */
  start?: SaveClass
}

export type SaveValues = {
  /** Never empty: the name it had when the user leaves the field empty. */
  name: string
  characters: readonly string[]
  /** The chosen class, for a new layout and one from the game. */
  of?: SaveClass
  /** For a layout from the game that is not a copy of a ready-made one. */
  part?: SavedPart
}

export type SaveDialogProps = {
  task: SaveTask | GameSaveTask
  /** Every character with a name and a class. Those of other classes are not listed. */
  characters: readonly SaveCharacter[]
  /** Saves it, and returns why it could not. The dialog closes when it could. */
  onSave: (values: SaveValues) => NotSavedReason | undefined
  onClose: () => void
}

const className = (of: SaveClass) => `${of.class}, ${of.spec}`

/** "32 slots with no skill." */
const plainSlots = (count: number) => `${count} slot${count === 1 ? '' : 's'} with no skill.`

/** One character starts ticked; of two or more, none does (decision 0034). */
const startTicked = (listed: readonly SaveCharacter[]) =>
  listed.length === 1 ? [listed[0].id] : []

function textsOf(task: SaveTask | GameSaveTask, of?: SaveClass) {
  if (task.kind === 'from game') {
    const name = task.copyOf?.name ?? task.layout
    const forClass = task.copyOf?.class ?? of?.class
    return {
      title: 'Save layout',
      details: task.copyOf || task.character
        ? `${task.layout}, from the game`
        : `${task.layout}, from the game. ${plainSlots(task.slots)} You choose the skills later.`,
      oldName: name,
      help: `Leave it empty to ${task.copyOf ? 'keep the name' : 'call it'} "${name}".`,
      listed: `Only ${forClass} characters are listed, because this layout is for ${forClass}.`,
      action: 'Save to Library',
    }
  }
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
      ? task.shared
        ? 'It was shared with you and is not saved yet. You edit your own copy.'
        : 'Ready-made layouts stay as they are. You edit your own copy.'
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
 * which also asks for the class (mock 35) unless a combo says it. For a layout
 * from the game it also asks what to save, and the class when it is not sure
 * (mocks 83, 84 and 87). With no character of the class the question about
 * characters is left out.
 */
export function SaveDialog({ task, characters, onSave, onClose }: SaveDialogProps) {
  const game = task.kind === 'from game' ? task : undefined
  const charactersOf = (name: string | undefined) =>
    characters.filter((one) => one.class === name)
  /** The character whose skills are shown will likely use the layout: it starts ticked. */
  const tickedOf = (name: string | undefined) => {
    const shown = charactersOf(name).filter(({ id }) => id === game?.character?.id)
    return startTicked(shown.length > 0 ? shown : charactersOf(name))
  }

  // Asked only when there are skills to save and the layout is not a copy.
  const asked = game?.copyOf ? undefined : game?.character
  const [part, setPart] = useState<SavedPart>(asked ? 'skills' : 'places')
  const withSkills = asked !== undefined && part === 'skills'
  // Of two or more classes the skills may be of, the user chooses.
  const [skillsOf, setSkillsOf] = useState(
    asked?.classes.length === 1 ? asked.classes[0] : undefined,
  )
  const [chosenOf, setChosenOf] = useState(
    task.kind === 'new layout' || task.kind === 'from game' ? task.start : undefined,
  )
  const of = withSkills ? skillsOf : chosenOf
  /** The classes to choose from; none when the class is known. */
  const classes =
    task.kind === 'new layout'
      ? task.classes
      : game && !game.copyOf && !(withSkills && asked.classes.length === 1)
        ? withSkills
          ? asked.classes
          : game.classes
        : undefined

  const [name, setName] = useState(task.kind === 'edit' ? task.name : '')
  const classFor =
    task.kind === 'new layout'
      ? of?.class
      : task.kind === 'from game'
        ? (task.copyOf?.class ?? of?.class)
        : task.class
  const listed = charactersOf(classFor)
  const [ticked, setTicked] = useState<readonly string[]>(
    task.kind === 'edit' ? task.characters : tickedOf(classFor),
  )
  const [reason, setReason] = useState<NotSavedReason>()
  const texts = textsOf(task, of)

  function changeClass(next: SaveClass | undefined) {
    // Another class has other characters; another spec has the same ones.
    if (next?.class !== of?.class) setTicked(tickedOf(next?.class))
  }

  function save() {
    const refused = onSave({
      name: name.trim() || texts.oldName,
      characters: ticked,
      ...(classes || withSkills ? { of } : {}),
      ...(game && !game.copyOf && { part }),
    })
    setReason(refused)
    if (!refused) onClose()
  }

  const classField = classes && (
    <SelectField
      label="Class"
      search="Search classes"
      pictures
      fill={game !== undefined}
      placeholder="Choose a class"
      options={classes.map((one) => ({
        value: className(one),
        label: className(one),
        picture: <ClassIcon class={one.class} />,
      }))}
      value={of ? className(of) : ''}
      onChange={(value) => {
        const next = classes.find((one) => className(one) === value)!
        if (withSkills) setSkillsOf(next)
        else setChosenOf(next)
        changeClass(next)
      }}
    />
  )

  return (
    <Dialog
      title={texts.title}
      details={texts.details}
      action={texts.action}
      actionUnavailable={game !== undefined && !game.copyOf && of === undefined}
      otherAction={
        game?.known && (
          <Button kind="other" onClick={game.known.onOpen}>
            Open it instead
          </Button>
        )
      }
      onAction={save}
      onClose={onClose}
    >
      {game?.known && (
        <Message kind="information" title={game.known.title}>
          {game.known.text}
        </Message>
      )}
      {task.kind === 'new layout' && classField}
      <TextField label="Name (optional)" value={name} onChange={setName} help={texts.help} maxLength={LONGEST_NAME} />
      {asked && game && (
        <ChoiceRows
          label="What should be saved?"
          shown
          options={[
            {
              id: 'skills',
              label: `The places, and the skills of ${asked.name}`,
              help: asked.help(skillsOf),
            },
            {
              id: 'places',
              label: 'Only the places',
              help: `${plainSlots(game.slots)} You choose ${withSkills ? 'the class, and the skills' : 'the skills'} later.`,
            },
          ]}
          value={part}
          onChange={(id) => {
            setPart(id as SavedPart)
            changeClass(id === 'skills' ? skillsOf : chosenOf)
          }}
        />
      )}
      {game && classField}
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
