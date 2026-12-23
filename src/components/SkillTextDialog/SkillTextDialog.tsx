import { useState } from 'react'
import { shortInput } from '../../data/inputText.ts'
import { LONGEST_NOTE } from '../../data/layoutEditing.ts'
import { ChoiceRows } from '../ChoiceRows/ChoiceRows.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { TextField } from '../TextField/TextField.tsx'

/** The text of a skill on a layout, and what it can be. */
export type SkillText = {
  /** What the layout sets: an input or a note. None: the default. */
  set?: string
  /** What shows when the layout sets nothing; none when the app knows no input. */
  default?: string
  /** Every input the app knows for the skill. */
  known: readonly string[]
}

export type SkillTextDialogProps = {
  /** The skill's name. */
  skill: string
  /** The layout's name. */
  layout: string
  text: SkillText
  /** The chosen input or note; none for the default. */
  onUse: (text: string | undefined) => void
  onClose: () => void
}

const NOTE = 'note'
const DEFAULT = 'default'
const input = (text: string) => `input ${text}`

/**
 * Chooses the text a skill shows on an unlocked layout: the default, another
 * input the app knows for it, or the user's own note. An empty note is the
 * default. Inputs are written short, as the layout draws them; `onUse` gets
 * the long form. The `SlotBox` opens it.
 */
export function SkillTextDialog({ skill, layout, text, onUse, onClose }: SkillTextDialogProps) {
  const { set } = text
  // The default is there once, unless the layout sets that same input.
  const inputs = text.known.filter((one) => one === set || one !== text.default)
  const ownNote = set !== undefined && !inputs.includes(set)
  const [choice, setChoice] = useState(
    set === undefined ? DEFAULT : ownNote ? NOTE : input(set),
  )
  const [note, setNote] = useState(ownNote ? set : '')

  function use() {
    if (choice === NOTE) onUse(note.trim() || undefined)
    else onUse(inputs.find((one) => input(one) === choice))
  }

  return (
    <Dialog
      title={`Text for ${skill}`}
      details={`Shown on every slot with this skill in "${layout}".`}
      action="Use text"
      onAction={use}
      onClose={onClose}
    >
      <ChoiceRows
        label="Text"
        options={[
          {
            id: DEFAULT,
            label: 'Default',
            help: `${text.default ? `Now ${shortInput(text.default)}` : 'No text now'}. Follows the combo on the page.`,
          },
          ...inputs.map((one) => ({ id: input(one), label: shortInput(one), help: 'With every combo.' })),
          { id: NOTE, label: 'My own note' },
        ]}
        value={choice}
        onChange={setChoice}
      />
      <TextField
        label="Note"
        value={note}
        maxLength={LONGEST_NOTE}
        help={`${note.length} of ${LONGEST_NOTE} characters. It does not have to be a key. Left empty, the default shows.`}
        onChange={(value) => {
          setNote(value)
          setChoice(NOTE)
        }}
      />
    </Dialog>
  )
}
