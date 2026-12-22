import { useRef, useState, type ReactNode } from 'react'
import { gameLayoutName, type GameLayout, type Screen } from '../../data/accountFile.ts'
import type { ApplyChoices, ApplyFacts, PickedKind } from '../../data/applyLayout.ts'
import type { Applied } from '../../data/gameFolder.ts'
import type { Spacing } from '../../data/layoutEditing.ts'
import { Button } from '../Button/Button.tsx'
import { ChoiceRows } from '../ChoiceRows/ChoiceRows.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { Message } from '../Message/Message.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { Stepper } from '../Stepper/Stepper.tsx'
import { TextField } from '../TextField/TextField.tsx'
import { TickRows } from '../TickRows/TickRows.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'
import styles from './ApplyDialog.module.scss'

export type ApplyCharacter = { id: string; name: string }

/** What the user chose; `character` is the id of the one whose slots are written. */
export type ApplyValues = ApplyChoices & { character?: string }

/** The user's own files, picked to be changed by hand. */
export type PickedFiles = { account: File; character?: File }

/** What the page says once a layout is applied: what happened, then what to do. */
export type AppliedMessage = { title: string; text: string }

export type ApplyWay =
  /** The game's folder is connected: the app writes the files. */
  | {
      by: 'folder'
      /**
       * The game's screen, from its own files. `reading`: not known yet.
       * `unknown`: the files do not say, so the dialog asks.
       */
      screen: Screen | 'reading' | 'unknown'
      /** Those whose slots can be written: the item's own first, then others of the class. */
      characters: readonly ApplyCharacter[]
      onApply: (values: ApplyValues) => Promise<Applied>
    }
  /** No folder: the user picks their own files and downloads the changed ones. */
  | {
      by: 'hand'
      /** What is wrong with a picked file, or nothing. */
      onCheck: (
        kind: PickedKind,
        file: File,
        choices: Pick<ApplyChoices, 'cooldown' | 'quick'>,
      ) => Promise<string | undefined>
      onDownload: (
        values: ApplyChoices,
        files: PickedFiles,
      ) => Promise<{ downloaded: readonly string[] } | { refused: string }>
    }

export type ApplyDialogProps = {
  /** The layout's name. */
  layout: string
  /** The combo whose card the layout is on, when it is applied from a combo. */
  from?: string
  /** What the layout holds, and what cannot be written of it. */
  facts: ApplyFacts
  /** The spacing the layout view had last. */
  startSpacing: Spacing
  /** The screen the fields start on, when the dialog has to ask. */
  startScreen: Screen
  way: ApplyWay
  /** Called once the game's files are written, or already held it all. Take the dialog away then. */
  onApplied: (message: AppliedMessage) => void
  onClose: () => void
}

const targets: readonly GameLayout[] = ['general', 'preset1', 'preset2', 'preset3']

/** The one screen and scale a write was tried on in the game. */
const TRIED: Screen = { width: 3440, height: 1440, uiScale: 1 }

const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`

const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

type Picked = { file: File; problem?: string }

type Problem = { title: string; text: string }

/** The screen the three fields give, or nothing while one of them is not a size. */
function typedScreen(width: string, height: string, scale: string): Screen | undefined {
  const size = (text: string) => (/^\d+$/.test(text.trim()) ? Number(text) : 0)
  const uiScale = /^\d+(\.\d+)?$/.test(scale.trim()) ? Number(scale) / 100 : 0
  return size(width) > 0 && size(height) > 0 && uiScale > 0
    ? { width: size(width), height: size(height), uiScale }
    : undefined
}

/** Exactly what will be written, in sentences. */
function summary(
  facts: ApplyFacts,
  { target, cooldown, quick }: Pick<ApplyChoices, 'target' | 'cooldown' | 'quick'>,
  who: string,
  end: string,
): string {
  const sentences = [
    `This writes the places of all 40 slots to ${gameLayoutName(target)}: ` +
      `the ${facts.shown} with a skill are shown, the other ${40 - facts.shown} hidden.`,
  ]
  if (cooldown || quick) {
    const slots = [
      ...(cooldown ? [count(facts.cooldownSlots, 'cooldown slot')] : []),
      ...(quick ? [count(facts.quickSlots, 'quick slot')] : []),
    ].join(' and ')
    const keys =
      quick && facts.keys > 0 ? `, and sets the key of ${count(facts.keys, 'quick slot')}` : ''
    sentences.push(
      `${who} it puts a skill in ${slots}${keys}.`,
      `Every other slot${quick ? ' and key' : ''} of the character stays as it is.`,
    )
  }
  return [...sentences, end].join(' ')
}

function FileButton({
  label,
  where,
  picked,
  onPick,
}: {
  label: string
  where: string
  picked?: Picked
  onPick: (file: File) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className={styles.part}>
      <div className={styles.chosen}>
        <Button kind="other" onClick={() => input.current!.click()}>
          {label}
        </Button>
        <input
          ref={input}
          type="file"
          accept=".xml,text/xml"
          hidden
          aria-label={label}
          onChange={(event) => {
            const file = event.target.files?.[0]
            // Empty again, so the same file can be chosen twice.
            event.target.value = ''
            if (file) onPick(file)
          }}
        />
        {picked && (
          <span className={styles.fileName}>
            {picked.file.name}, {Math.max(1, Math.round(picked.file.size / 1024))} KB
          </span>
        )}
      </div>
      <p className={styles.note}>{where}</p>
      {picked?.problem && (
        <Message kind="problem" title="This file cannot be used.">
          {picked.problem}
        </Message>
      )}
    </div>
  )
}

/**
 * Apply layout (mocks 69 to 72): which of the game's layouts to overwrite,
 * with which spacing and on which screen, and whether to also write the
 * cooldown slots, the quick slots and their keys of one character. With the
 * game's folder the app writes the files, only after the user ticks that the
 * game is closed. Without it the user picks their own files, downloads the
 * changed ones and follows the steps shown. It says exactly what is written.
 */
export function ApplyDialog({
  layout,
  from,
  facts,
  startSpacing,
  startScreen,
  way,
  onApplied,
  onClose,
}: ApplyDialogProps) {
  const folder = way.by === 'folder'
  const characters = folder ? way.characters : []

  const [target, setTarget] = useState<GameLayout>('general')
  const [spacing, setSpacing] = useState(startSpacing)
  const [cooldown, setCooldown] = useState(false)
  const [quick, setQuick] = useState(false)
  const [character, setCharacter] = useState(characters[0]?.id ?? '')
  const [closed, setClosed] = useState(false)
  const [width, setWidth] = useState(String(startScreen.width))
  const [height, setHeight] = useState(String(startScreen.height))
  const [scale, setScale] = useState(String(Math.round(startScreen.uiScale * 100)))
  const [account, setAccount] = useState<Picked>()
  const [own, setOwn] = useState<Picked>()
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<Problem>()
  const [downloaded, setDownloaded] = useState<readonly string[]>()

  const known = folder && typeof way.screen === 'object' ? way.screen : undefined
  const reading = folder && way.screen === 'reading'
  const screen = known ?? (reading ? undefined : typedScreen(width, height, scale))
  const notTried =
    screen !== undefined &&
    (screen.width !== TRIED.width ||
      screen.height !== TRIED.height ||
      screen.uiScale !== TRIED.uiScale)

  // With the folder a character is needed; by hand, the picked file is the character.
  const noCharacter =
    folder && characters.length === 0
      ? 'Name a character of this class first, in Characters.'
      : undefined
  const noCooldown = facts.noCooldown ?? noCharacter
  const noQuick = facts.noQuick ?? noCharacter
  const contents = cooldown || quick
  const chosen = characters.find((one) => one.id === character)

  async function pick(kind: PickedKind, file: File, choices = { cooldown, quick }) {
    if (way.by !== 'hand') return
    const set = kind === 'account' ? setAccount : setOwn
    set({ file })
    const wrong = await way.onCheck(kind, file, choices).catch(() => 'The file could not be read.')
    set({ file, problem: wrong })
  }

  /** Another choice needs other parts of the character's file. */
  function choose(next: { cooldown: boolean; quick: boolean }) {
    setCooldown(next.cooldown)
    setQuick(next.quick)
    setProblem(undefined)
    if (own) void pick('character', own.file, next)
  }

  const filesReady =
    account !== undefined &&
    !account.problem &&
    (!contents || (own !== undefined && !own.problem))
  const ready = folder
    ? closed && screen !== undefined && (!contents || chosen !== undefined)
    : screen !== undefined && filesReady

  async function apply(to: Extract<ApplyWay, { by: 'folder' }>, choices: ApplyChoices) {
    const who = contents ? chosen : undefined
    const result = await to.onApply({ ...choices, character: who?.id })
    const where = gameLayoutName(target)
    if (result.kind === 'applied') {
      onApplied({
        title: `Applied to ${where}${who ? `, and to ${who.name}` : ''}.`,
        text: `Start the game to see it. The files as they were are in ${result.copy}.`,
      })
    } else if (result.kind === 'same') {
      onApplied({
        title: `The game's files already hold this layout in ${where}.`,
        text: 'Nothing was written.',
      })
    } else if (result.kind === 'refused') {
      setProblem({ title: 'Nothing was written.', text: result.text })
    } else if (result.kind === 'changed') {
      setProblem({
        title: 'The file changed since it was read.',
        text: 'Nothing was written. Close the game and try again.',
      })
    } else if (result.kind === 'no copy') {
      setProblem({ title: 'The copy could not be made.', text: 'Nothing was written. Try again.' })
    } else {
      const written =
        result.written.length > 0
          ? `${upper(result.written.join(' and '))} was written.`
          : 'No game file was changed.'
      setProblem({
        title: `${upper(result.failed)} could not be written.`,
        text: `${written} The files as they were are in ${result.copy}.`,
      })
    }
  }

  async function act() {
    if (!screen) return
    const choices: ApplyChoices = { target, spacing, screen, cooldown, quick }
    setBusy(true)
    setProblem(undefined)
    try {
      if (way.by === 'folder') await apply(way, choices)
      else if (account) {
        const result = await way.onDownload(choices, {
          account: account.file,
          character: contents ? own?.file : undefined,
        })
        if ('refused' in result) {
          setProblem({ title: 'Nothing was downloaded.', text: result.refused })
        } else setDownloaded(result.downloaded)
      }
    } finally {
      setBusy(false)
    }
  }

  const details = from ? `${layout}, from "${from}"` : layout

  if (downloaded) {
    const [first, second] = downloaded
    const steps: ReactNode[] = [
      'Close Black Desert.',
      `Keep a copy of your own ${second ? 'two files' : 'file'} somewhere else.`,
      <>
        Put the downloaded <strong>{first}</strong> in place of your own, in the folder you took it
        from: Documents\Black Desert\UserCache, then your account number.
      </>,
      ...(second
        ? [
            <>
              Put the downloaded <strong>{second}</strong> in place of the character's, in the
              folder of that character. If the browser added "(1)" to its name, take that out.
            </>,
          ]
        : []),
      'Start the game.',
    ]
    return (
      <Dialog
        title="Apply layout"
        details={details}
        action="Download"
        actionUnavailable={busy}
        cancel="Close"
        onAction={() => void act()}
        onClose={onClose}
      >
        <Message
          kind="information"
          title={second ? '2 files were downloaded.' : '1 file was downloaded.'}
        >
          {downloaded.join(' and ')}. Now put {second ? 'them' : 'it'} in place:
        </Message>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </Dialog>
    )
  }

  const notTriedNote = notTried && (
    <p className={styles.note}>Only 3440 x 1440 at 100% was tried in the game.</p>
  )

  return (
    <Dialog
      title="Apply layout"
      details={details}
      action={folder ? 'Apply layout' : 'Download'}
      actionUnavailable={!ready || busy}
      onAction={() => void act()}
      onClose={onClose}
    >
      {!folder && (
        <p className={styles.text}>
          The game's folder is not connected. The app changes a copy of your own files, and you put
          them in place.
        </p>
      )}

      <div className={styles.part}>
        <ChoiceRows
          label="Which game layout should it overwrite?"
          shown
          beside
          options={targets.map((id) => ({
            id,
            label: id === 'general' ? 'General (in use)' : gameLayoutName(id),
          }))}
          value={target}
          onChange={(id) => setTarget(id as GameLayout)}
        />
        {target !== 'general' && (
          <p className={styles.note}>Writing a preset was not tried in the game yet.</p>
        )}
      </div>

      <div className={styles.spacing}>
        <Stepper
          label="Rows"
          what="space between rows"
          value={spacing.rows}
          onChange={(rows) => setSpacing({ ...spacing, rows })}
        />
        <Stepper
          label="Columns"
          what="space between columns"
          value={spacing.columns}
          onChange={(columns) => setSpacing({ ...spacing, columns })}
        />
      </div>

      {known || reading ? (
        <div className={styles.screen}>
          <span className={styles.label}>Screen of the game</span>
          <span>
            {known
              ? `${known.width} x ${known.height}, interface scale ${Math.round(known.uiScale * 100)}%`
              : "Reading it from the game's folder"}
          </span>
          {notTriedNote}
        </div>
      ) : (
        <fieldset className={styles.part}>
          <legend className={styles.question}>Screen of the game</legend>
          <div className={styles.fields}>
            <TextField label="Width (px)" value={width} onChange={setWidth} maxLength={5} />
            <TextField label="Height (px)" value={height} onChange={setHeight} maxLength={5} />
            <TextField label="Interface scale (%)" value={scale} onChange={setScale} maxLength={5} />
          </div>
          {folder && (
            <p className={styles.note}>
              The game's folder does not say the size of its screen. Type it as the game has it.
            </p>
          )}
          {!screen && <p className={styles.note}>Type whole numbers above 0.</p>}
          {notTriedNote}
        </fieldset>
      )}

      <div className={styles.part}>
        <Toggle
          label="Also overwrite the cooldown slots on my character"
          help={noCooldown}
          checked={cooldown && !noCooldown}
          unavailable={noCooldown !== undefined}
          onChange={(on) => choose({ cooldown: on, quick })}
        />
        <Toggle
          label="Also overwrite the quick slots and their keys"
          help={noQuick}
          checked={quick && !noQuick}
          unavailable={noQuick !== undefined}
          onChange={(on) => choose({ cooldown, quick: on })}
        />
      </div>

      {folder && contents && (
        <SelectField
          label="Character"
          fill
          options={characters.map((one) => ({ value: one.id, label: one.name }))}
          value={character}
          onChange={setCharacter}
        />
      )}

      {!folder && (
        <FileButton
          label="Choose your gamevariable.xml"
          where="It is in Documents\Black Desert\UserCache, in the folder named with your account number."
          picked={account}
          onPick={(file) => void pick('account', file)}
        />
      )}
      {!folder && contents && (
        <FileButton
          label="Choose the character's gameVariable.xml"
          where="It is two folders further in: a folder with a number, then the folder with the number of the character."
          picked={own}
          onPick={(file) => void pick('character', file)}
        />
      )}

      {folder && (
        <TickRows
          question="Is the game closed?"
          options={[{ id: 'closed', label: 'Black Desert is closed' }]}
          ticked={closed ? ['closed'] : []}
          onChange={(ticked) => setClosed(ticked.includes('closed'))}
          help="If the game is open, it writes its own layout over this one when it closes."
        />
      )}

      <p className={styles.note}>
        {summary(
          facts,
          { target, cooldown, quick },
          folder ? `On ${chosen?.name ?? 'the character'}` : "In the character's file",
          folder
            ? 'A copy of each file is kept first, in bdo-combo-data\\game-backups.'
            : 'Nothing on your disk changes until you put the downloaded files in place.',
        )}
      </p>

      {problem && (
        <Message kind="problem" title={problem.title}>
          {problem.text}
        </Message>
      )}
    </Dialog>
  )
}
