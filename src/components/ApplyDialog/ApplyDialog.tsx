import { useRef, useState } from 'react'
import { gameLayoutName, type GameLayout, type Screen } from '../../data/accountFile.ts'
import type {
  ApplyChoices,
  ApplyFacts,
  ChangedFile,
  PickedKind,
} from '../../data/applyLayout.ts'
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

export type ApplyCharacter = { id: string; name: string; /** The number of its account. */ account: string }

/**
 * What the user chose. `character` is the id of the one whose slots are
 * written. `account` is the number of the account whose layout is written,
 * when no character says it and the folder has more than one.
 */
export type ApplyValues = ApplyChoices & { character?: string; account?: string }

/** The user's own files, picked to be changed by hand. */
export type PickedFiles = { account: File; character?: File }

/** What the page says once a layout is applied: what happened, then what to do. */
export type AppliedMessage = { title: string; text: string }

export type ApplyWay =
  /** The game's folder is connected: the app writes the files. */
  | {
      by: 'folder'
      /**
       * What the game's folder says: the screen, or none when its files do
       * not say it, so the dialog asks; and the numbers of its accounts, in
       * the order to list them. `reading`: not known yet. `failed`: the
       * folder could not be read.
       */
      game: { screen?: Screen; accounts: readonly string[] } | 'reading' | 'failed'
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
      /** Puts the layout into copies of the picked files, in the browser. It downloads nothing. */
      onChange: (
        values: ApplyChoices,
        files: PickedFiles,
      ) => Promise<{ files: readonly ChangedFile[] } | { refused: string }>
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

type Picked = { file: File; problem?: string; checking?: boolean }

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
  { cooldown, quick }: Pick<ApplyChoices, 'cooldown' | 'quick'>,
  /** "General", or "General of account 1000001". */
  where: string,
  who: string,
  end: string,
): string {
  const hidden = 40 - facts.shown
  // A slot the layout does not use is only hidden: its place stays as it was.
  const sentences = [
    facts.shown === 0
      ? `This hides all 40 slots in ${where}: the layout has a skill in none of them.`
      : `This writes the places of the ${count(facts.shown, 'slot')} the layout uses to ${where}` +
        (hidden > 0 ? `, and hides the other ${hidden}.` : '.'),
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
 * game is closed, and asks again after an attempt that wrote nothing. Without
 * it the user picks their own files, and downloads each changed one from its
 * own button, beside where that file goes. It says exactly what is written.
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
  const game = folder && typeof way.game === 'object' ? way.game : undefined
  const reading = folder && way.game === 'reading'
  const unread = folder && way.game === 'failed'
  const accounts = game?.accounts ?? []
  const several = accounts.length > 1

  const [target, setTarget] = useState<GameLayout>('general')
  const [spacing, setSpacing] = useState(startSpacing)
  const [cooldown, setCooldown] = useState(false)
  const [quick, setQuick] = useState(false)
  const [character, setCharacter] = useState(characters[0]?.id ?? '')
  const [account, setAccount] = useState('')
  const [closed, setClosed] = useState(false)
  const [width, setWidth] = useState(String(startScreen.width))
  const [height, setHeight] = useState(String(startScreen.height))
  const [scale, setScale] = useState(String(Math.round(startScreen.uiScale * 100)))
  const [picked, setPicked] = useState<Partial<Record<PickedKind, Picked>>>({})
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<Problem>()
  const [changed, setChanged] = useState<readonly ChangedFile[]>()
  // The number of the last check of each file: an older one that ends later is not shown.
  const checks = useRef({ account: 0, character: 0 })

  const known = game?.screen
  const asks = !folder || (game !== undefined && !known)
  const screen = known ?? (asks ? typedScreen(width, height, scale) : undefined)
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
  const chosen = contents ? characters.find((one) => one.id === character) : undefined
  // Whose layout is written: the character's account, else the one chosen, else the only one.
  const writes = chosen?.account ?? (several ? account || undefined : accounts[0])

  async function pick(kind: PickedKind, file: File, choices = { cooldown, quick }) {
    if (way.by !== 'hand') return
    const check = ++checks.current[kind]
    const show = (next: Picked) => setPicked((before) => ({ ...before, [kind]: next }))
    show({ file, checking: true })
    const wrong = await way
      .onCheck(kind, file, choices)
      .catch(() => 'The file could not be read. Choose it again.')
    if (check === checks.current[kind]) show({ file, problem: wrong })
  }

  /** Another choice needs other parts of the character's file. */
  function choose(next: { cooldown: boolean; quick: boolean }) {
    setCooldown(next.cooldown)
    setQuick(next.quick)
    setProblem(undefined)
    if (picked.character) void pick('character', picked.character.file, next)
  }

  const usable = (one?: Picked) => one !== undefined && !one.problem && !one.checking
  const ready =
    screen !== undefined &&
    (folder
      ? closed && game !== undefined && (contents ? chosen !== undefined : writes !== undefined)
      : usable(picked.account) && (!contents || usable(picked.character)))

  async function apply(to: Extract<ApplyWay, { by: 'folder' }>, choices: ApplyChoices) {
    const result = await to.onApply({
      ...choices,
      character: chosen?.id,
      account: chosen ? undefined : writes,
    })
    const where = (number: string) => `${gameLayoutName(target)} of account ${number}`
    if (result.kind === 'applied') {
      return onApplied({
        title: `Applied to ${where(result.account)}${chosen ? `, and to ${chosen.name}` : ''}.`,
        text: `Start the game to see it. The files as they were are in ${result.copy}.`,
      })
    }
    if (result.kind === 'same') {
      return onApplied({
        title: `The game's files already hold this layout in ${where(result.account)}.`,
        text: 'Nothing was written.',
      })
    }
    // Nothing was applied: the next write is confirmed anew (decision 0033, point 4).
    setClosed(false)
    if (result.kind === 'refused') {
      setProblem({ title: 'Nothing was written.', text: result.text })
    } else if (result.kind === 'changed') {
      setProblem({
        title: 'The file changed since it was read.',
        text: 'Nothing was written. Close the game and try again.',
      })
    } else if (result.kind === 'no copy') {
      setProblem({ title: 'The copy could not be made.', text: 'Nothing was written. Try again.' })
    } else {
      const before =
        result.written.length > 0
          ? `${upper(result.written.join(' and '))} was written.`
          : 'No other game file was changed.'
      const copies = `The files as they were are in ${result.copy}.`
      setProblem(
        result.unchecked
          ? {
              title: `${upper(result.failed)} was written, but the app could not check it.`,
              text:
                `It may not hold what was meant. ${before} Before you start the game, put the copy back: ` +
                `"${result.copyName}" from ${result.copy}, as "${result.copyName.split(' ').slice(2).join(' ')}" in ${result.home}.`,
            }
          : {
              title: `${upper(result.failed)} could not be written.`,
              text: `It is as it was. ${before} ${copies}`,
            },
      )
    }
  }

  async function act() {
    if (!screen) return
    const choices: ApplyChoices = { target, spacing, screen, cooldown, quick }
    setBusy(true)
    setProblem(undefined)
    try {
      if (way.by === 'folder') await apply(way, choices)
      else if (picked.account) {
        const result = await way.onChange(choices, {
          account: picked.account.file,
          character: contents ? picked.character?.file : undefined,
        })
        if ('refused' in result) {
          setProblem({ title: 'The files were not changed.', text: result.refused })
        } else setChanged(result.files)
      }
    } catch {
      setClosed(false)
      setProblem(
        folder
          ? { title: 'Not applied.', text: "The game's folder could not be read. Try again." }
          : { title: 'The file could not be read.', text: 'Choose it again.' },
      )
    } finally {
      setBusy(false)
    }
  }

  const details = from ? `${layout}, from "${from}"` : layout

  if (changed) {
    const own = changed.find(({ kind }) => kind === 'account')
    const theirs = changed.find(({ kind }) => kind === 'character')
    return (
      <Dialog title="Apply layout" details={details} cancel="Close" onClose={onClose}>
        <p className={styles.text}>
          {theirs ? 'The changed files are' : 'The changed file is'} ready. Nothing on your disk
          has changed yet.
        </p>
        <ol className={styles.steps}>
          <li>Close Black Desert.</li>
          <li>Keep a copy of your own {theirs ? 'two files' : 'file'} somewhere else.</li>
          {own && (
            <li>
              <Button kind="other" onClick={own.onDownload}>
                Download the account's {own.name}
              </Button>
              <span>
                Put it in place of your own <strong>{own.name}</strong>, in the folder named with
                your account number: Documents\Black Desert\UserCache, then that number. If the
                browser gave the download another name, such as one with "(1)", give it the name{' '}
                {own.name} first.
              </span>
            </li>
          )}
          {theirs && (
            <li>
              <Button kind="other" onClick={theirs.onDownload}>
                Download the character's {theirs.name}
              </Button>
              <span>
                Put it in place of the character's <strong>{theirs.name}</strong>, in the folder
                named with the number of that character, two folders further in. Never in the
                folder of the account. If the browser gave the download another name, give it the
                name {theirs.name} first.
              </span>
            </li>
          )}
          <li>Start the game.</li>
        </ol>
      </Dialog>
    )
  }

  const notTriedNote = notTried && (
    <p className={styles.note}>Only 3440 x 1440 at 100% was tried in the game.</p>
  )
  const whichAccount = !several ? '' : ` of ${writes ? `account ${writes}` : 'the account you choose'}`

  return (
    <Dialog
      title="Apply layout"
      details={details}
      action={folder ? 'Apply layout' : 'Prepare the files'}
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
      {game && accounts.length === 0 && (
        <Message kind="problem" title="The game's folder has no account with a settings file.">
          Start the game once, close it, then try again.
        </Message>
      )}
      {unread && (
        <Message kind="problem" title="The game's folder could not be read.">
          Close this and try again. If it keeps failing, connect the folder again.
        </Message>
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

      {asks ? (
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
      ) : (
        <div className={styles.screen}>
          <span className={styles.label}>Screen of the game</span>
          <span>
            {known
              ? `${known.width} x ${known.height}, interface scale ${Math.round(known.uiScale * 100)}%`
              : reading
                ? "Reading it from the game's folder"
                : 'Not known'}
          </span>
          {notTriedNote}
        </div>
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
      {folder && several && !contents && (
        <div className={styles.part}>
          <SelectField
            label="Account"
            fill
            placeholder="Choose an account"
            options={accounts.map((number) => ({ value: number, label: number }))}
            value={account}
            onChange={setAccount}
          />
          <p className={styles.note}>
            The game's folder has {accounts.length} accounts. Each has its own layouts. The number
            is the name of its folder in UserCache.
          </p>
        </div>
      )}

      {!folder && (
        <FileButton
          label="Choose your gamevariable.xml"
          where="It is in Documents\Black Desert\UserCache, in the folder named with your account number."
          picked={picked.account}
          onPick={(file) => void pick('account', file)}
        />
      )}
      {!folder && contents && (
        <FileButton
          label="Choose the character's gameVariable.xml"
          where="It is two folders further in: a folder with a number, then the folder with the number of the character."
          picked={picked.character}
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
          { cooldown, quick },
          `${gameLayoutName(target)}${whichAccount}`,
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
