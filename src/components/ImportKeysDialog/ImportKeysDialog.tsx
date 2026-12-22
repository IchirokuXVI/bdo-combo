import { ArrowRightIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  characterLabel,
  classText,
  type CharacterGroup,
  type KnownCharacter,
} from '../../data/characterGroups.ts'
import { changesKeys, importRows, leftOutText, type KeysRead } from '../../data/importKeys.ts'
import { slotName, type LayoutSlots } from '../../data/layoutEditing.ts'
import { keyLabel, type SlotKey, type SlotKeys } from '../../data/quickSlotKeys.ts'
import { FacePicture } from '../CharacterCard/FacePicture.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { FileButton } from '../FileButton/FileButton.tsx'
import { Message } from '../Message/Message.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './ImportKeysDialog.module.scss'

/** Where the keys come from. */
export type ImportFrom =
  /** The game's folder is connected: the user picks a character. */
  | {
      by: 'folder'
      /** Every character of the game's folder, in its groups, as in the key picker. */
      groups: readonly CharacterGroup[] | 'reading' | 'failed'
      /** The number of the character chosen at the start; else the first of the list. */
      start?: string
      /** The quick slot keys of one character. It only reads. */
      onRead: (character: KnownCharacter) => Promise<KeysRead>
      readFace: (number: string) => Promise<ImageBitmap | undefined>
    }
  /** No folder: the user picks the character's settings file, read in the browser. */
  | {
      by: 'file'
      onRead: (file: File) => Promise<KeysRead>
      /** The button that connects the folder, when this browser can. */
      connect?: ReactNode
      /**
       * What this dialog had when it was open last, so that it comes back as
       * it was: Connect folder takes its place, and Cancel there brings it
       * back (one dialog at a time). Keep what `onKeep` gives.
       */
      kept?: ImportKept
      onKeep?: (kept: ImportKept) => void
    }

/** The file the user chose, and what was read from it. */
export type ImportKept = { file?: File; read?: Read }

export type ImportKeysDialogProps = {
  /** The quick slots on the layout, with the keys the layout has now. */
  slots: Pick<LayoutSlots, 'qs' | 'keys'>
  /** Quick slot number → its skill, for the slots that have one. */
  skills: Readonly<Record<string, { code: string; name: string; icon?: string } | undefined>>
  from: ImportFrom
  /** Called with the quick slot keys of the character. Take the dialog away then. */
  onImport: (keys: SlotKeys) => void
  onClose: () => void
}

/** What was read last, and from whom: a character's number, or a file. */
type Read = { of: string | File; result: KeysRead | 'failed' }

const keyText = (key: SlotKey | undefined) => (key ? keyLabel(key) : 'No key')

/**
 * Import my keybinds (mocks 28 and 73 to 75; decision 0014, point 3): takes
 * the quick slot keys of one character and shows, for each quick slot on the
 * layout, its key now and after. With the game's folder the user picks a
 * character; without it, the character's settings file. It only reads, and
 * changes nothing until "Import keybinds". To set one key use a `KeyDialog`.
 */
export function ImportKeysDialog({ slots, skills, from, onImport, onClose }: ImportKeysDialogProps) {
  const folder = from.by === 'folder'
  const groups = folder && typeof from.groups === 'object' ? from.groups : []
  const everyone = groups.flatMap((group) => group.characters)
  const [picked, setPicked] = useState<string>()
  const start = from.by === 'file' ? from.kept : undefined
  const [file, setFile] = useState(start?.file)
  const [read, setRead] = useState(start?.read)

  const number = picked ?? (folder ? from.start : undefined)
  const character = everyone.find((one) => one.number === number) ?? everyone.at(0)
  const source = folder ? character?.number : file

  const fromNow = useRef(from)
  const everyoneNow = useRef(everyone)
  useEffect(() => {
    fromNow.current = from
    everyoneNow.current = everyone
  })
  useEffect(() => {
    const way = fromNow.current
    if (way.by === 'file') way.onKeep?.({ file, read })
  }, [file, read])
  useEffect(() => {
    if (source === undefined) return
    let closed = false
    const show = (result: Read['result']) => {
      if (!closed) setRead({ of: source, result })
    }
    const way = fromNow.current
    const whose = everyoneNow.current.find((one) => one.number === source)
    const reading =
      way.by === 'file' && source instanceof File
        ? way.onRead(source)
        : way.by === 'folder' && whose
          ? way.onRead(whose)
          : undefined
    reading?.then(show, () => show('failed'))
    return () => {
      closed = true
    }
  }, [source])

  const result = source !== undefined && read?.of === source ? read.result : undefined
  const reading = source !== undefined && result === undefined
  const keys = typeof result === 'object' && 'keys' in result ? result.keys : undefined
  const refused = typeof result === 'object' && 'refused' in result ? result.refused : undefined
  const who = character && characterLabel(character)
  const none = slots.qs.length === 0

  const rows = keys ? importRows(slots, keys) : []
  const leftOut = rows.flatMap((row) => leftOutText(row) ?? [])
  const changes = keys !== undefined && changesKeys(slots, keys)

  return (
    <Dialog
      title="Import my keybinds"
      details="Uses the quick slot keys you set in the game."
      action="Import keybinds"
      // With no quick slot there is nothing to import, whatever keys the layout holds.
      actionUnavailable={none || !changes}
      onAction={() => keys && onImport(keys)}
      onClose={onClose}
    >
      {none && (
        <p className={styles.text}>
          This layout has no quick slot yet. Add one to the layout first: the import sets the keys
          of the quick slots that are on it.
        </p>
      )}
      {!none && folder && from.groups === 'failed' && (
        <Message kind="problem" title="Your characters could not be read.">
          Check that the game's folder is still there, then open this window again.
        </Message>
      )}
      {!none && folder && typeof from.groups === 'object' && everyone.length === 0 && (
        <Message kind="problem" title="The game's folder has no character.">
          Start the game once with a character, close it, then open this window again.
        </Message>
      )}
      {!none && folder && (from.groups === 'reading' || everyone.length > 0) && (
        <SelectField
          label="Character"
          fill
          disabled={from.groups === 'reading'}
          placeholder="Reading your characters"
          options={groups.map((group) => ({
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
                    read={() => from.readFace(one.number)}
                  />
                </span>
              ),
            })),
          }))}
          value={character?.number ?? ''}
          onChange={setPicked}
        />
      )}
      {!none && !folder && (
        <>
          <p className={styles.text}>
            The game's folder is not connected. Choose the settings file of a character, and the
            app reads its quick slot keys from it.
          </p>
          <FileButton
            label="Choose the character's gameVariable.xml"
            where="It is in Documents\Black Desert\UserCache, in the folder named with your account number, then a folder with a number, then the folder with the number of the character."
            chosen={file}
            problem={
              result === 'failed' ? 'The file could not be read. Choose it again.' : refused
            }
            onPick={setFile}
          />
          {from.connect && (
            <div className={styles.connect}>
              <span className={styles.note}>Or pick a character by its name:</span>
              {from.connect}
            </div>
          )}
        </>
      )}

      {!none && reading && (
        <p className={styles.note} role="status">
          {who ? `Reading the keys of ${who}` : 'Reading the file'}
        </p>
      )}
      {!none && folder && who && (result === 'failed' || refused) && (
        <Message kind="problem" title={`The keys of ${who} could not be read.`}>
          {refused ?? "Its settings file is not in the game's folder any more."}
        </Message>
      )}

      {!none && keys && (
        <div>
          <h3 className={styles.heading}>Keys of the quick slots on this layout</h3>
          <ul className={styles.rows}>
            {rows.map(({ slot, now, after }) => {
              const skill = skills[slot]
              return (
                <li key={slot} className={styles.row}>
                  <span className={styles.name}>{slotName('qs', slot)}</span>
                  {skill ? (
                    <SkillIcon code={skill.code} src={skill.icon} size="list" />
                  ) : (
                    <span aria-hidden className={styles.empty} />
                  )}
                  <span className={styles.readerOnly}>
                    , {skill?.name ?? 'no skill yet'}: now{' '}
                  </span>
                  <span className={styles.now}>{keyText(now)}</span>
                  <ArrowRightIcon className={styles.arrow} aria-hidden />
                  <span className={styles.readerOnly}>, after </span>
                  <strong className={styles.after}>{keyText(after)}</strong>
                </li>
              )
            })}
          </ul>
        </div>
      )}
      {leftOut.length > 0 && (
        <Message
          kind="information"
          title={leftOut.length === 1 ? '1 key is left out' : `${leftOut.length} keys are left out`}
        >
          <ul className={styles.leftOut}>
            {leftOut.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </Message>
      )}
      {!none && keys && (
        <p className={styles.note}>
          {changes
            ? 'Only the keys of this layout change. Your game files stay as they are.'
            : 'The layout already has these keys. There is nothing to import.'}
        </p>
      )}
    </Dialog>
  )
}
