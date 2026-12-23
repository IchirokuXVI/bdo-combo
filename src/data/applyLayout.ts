// What applying a layout writes, worked out from the user's choices: the new
// text of each file, what the dialog can offer, and the changed files to
// download when the game's folder is not connected (decision 0033, point 5).
// No folder and no component. The rules: specs/applying-a-layout.md.
import {
  applyPositions,
  checkAccountFile,
  type GameLayout,
  type Screen,
} from './accountFile.ts'
import {
  applyCooldownSlots,
  applyKeys,
  applyQuickSlots,
  checkCharacterFile,
  layoutNotes,
  noteProblem,
} from './characterFile.ts'
import { fromBytes, toBytes } from './gameFileText.ts'
import { duplicates, type Spacing } from './layoutEditing.ts'
import { skillName, type ComboSource, type Layout } from './researchData.ts'
import { noNumberText, skillsWithNoNumber, type Skills } from './skillNumbers.ts'

/** What the user chose in the dialog. */
export type ApplyChoices = {
  target: GameLayout
  spacing: Spacing
  screen: Screen
  /** Also the skills of the cooldown slots of a character, and the layout's own texts for them. */
  cooldown: boolean
  /** Also the skills of its quick slots, and their keys. */
  quick: boolean
}

/** The layout to apply, with the skills of its class and spec (`skills` of its combos.json). */
export type ApplyLayout = { layout: Layout; skills: Skills }

export type GameTexts = { account: string; character?: string }

/**
 * The new text of the account's file, and of the character's when a choice
 * asks for it. Refused with the reason when any part refuses: then nothing
 * is to be written.
 */
export function newTexts(
  { layout, skills }: ApplyLayout,
  choices: ApplyChoices,
  texts: GameTexts,
): GameTexts | { refused: string } {
  const account = applyPositions(texts.account, layout, choices)
  if ('refused' in account) return account
  if (!choices.cooldown && !choices.quick) return { account: account.text }
  if (texts.character === undefined) return { refused: "The character's file was not read." }

  let character = texts.character
  if (choices.cooldown) {
    const changed = applyCooldownSlots(character, layout, skills)
    if ('refused' in changed) return changed
    character = changed.text
  }
  if (choices.quick) {
    const slots = applyQuickSlots(character, layout, skills)
    if ('refused' in slots) return slots
    const keys = applyKeys(slots.text, layout.keys)
    if ('refused' in keys) return keys
    character = keys.text
  }
  return { account: account.text, character }
}

/** What the dialog says and offers for a layout, before any file is read. */
export type ApplyFacts = {
  /** Slots with a skill, which the positions show. */
  shown: number
  cooldownSlots: number
  quickSlots: number
  /** Quick slots with a key in the layout. */
  keys: number
  /** Cooldown slots with a text the layout sets. */
  texts: number
  /** Why the cooldown slots cannot be written: a skill with no number, or a text the game cannot hold. */
  noCooldown?: string
  /** The same for the quick slots. */
  noQuick?: string
}

export function applyFacts({ layout, skills }: ApplyLayout): ApplyFacts {
  const used = (slots: Layout['cd']) => slots.filter(({ skill }) => skill !== null).length
  const reason = (kind: 'cd' | 'qs') => {
    const [missing] = skillsWithNoNumber(layout[kind], kind, skills)
    return missing === undefined ? undefined : noNumberText(missing, skills)
  }
  const cooldownSlots = used(layout.cd)
  const quickSlots = used(layout.qs)
  return {
    shown: cooldownSlots + quickSlots,
    cooldownSlots,
    quickSlots,
    keys: Object.keys(layout.keys ?? {}).length,
    texts: layoutNotes(layout).length,
    noCooldown: reason('cd') ?? noteProblem(layout, skills),
    noQuick: reason('qs'),
  }
}

/**
 * Why a layout cannot be applied at all: a skill in two or more cooldown
 * slots (decision 0012, point 6), as the Library's card says it (mock 32).
 * `numbers` names the skill numbers of a class with no combos.json.
 */
export function cannotApply(
  { layout, skills }: ApplyLayout,
  numbers?: ComboSource['names'],
): string | undefined {
  const twice = duplicates({ cd: layout.cd, qs: layout.qs })
  if (twice.length === 0) return undefined
  const names = twice.map(({ skill }) => skillName({ file: { skills }, names: numbers }, skill))
  const [{ slots }] = twice
  if (names.length === 1) {
    return `${names[0]} is in ${slots.length === 2 ? 'two' : slots.length} cooldown slots.`
  }
  return `${new Intl.ListFormat('en-GB').format(names)} are each in two or more cooldown slots.`
}

// ---------------------------------------------------------------- by hand

/** Which of the user's own files: the account's, or a character's. */
export type PickedKind = 'account' | 'character'

const fileText = async (file: File) => fromBytes(new Uint8Array(await file.arrayBuffer()))

/**
 * What is wrong with a file the user picked, or nothing. A character's file
 * is checked for the blocks its choices write; with no choice ticked yet, for
 * the blocks of the slots.
 */
export async function checkPicked(
  kind: PickedKind,
  file: File,
  { layout }: ApplyLayout,
  choices: Pick<ApplyChoices, 'cooldown' | 'quick'>,
): Promise<string | undefined> {
  // The download and the steps use the picked file's name, so it has to be
  // the game's own: `gamevariable (1).xml` would be put in place under that name.
  if (file.name.toLowerCase() !== 'gamevariable.xml') {
    return `Choose the file named ${kind === 'account' ? 'gamevariable.xml' : 'gameVariable.xml'}. This one is named ${file.name}.`
  }
  const text = await fileText(file)
  if (kind === 'account') return checkAccountFile(text)[0]?.text
  const both = !choices.cooldown && !choices.quick
  const needed = new Set([
    ...(choices.cooldown || both ? ['SkillCoolTimeSlot', 'SkillCoolTimeMemo'] : []),
    ...(choices.quick || both ? ['QuickSlotData'] : []),
    ...(choices.quick && Object.keys(layout.keys ?? {}).length > 0 ? ['ShortcutKey'] : []),
  ])
  return checkCharacterFile(text).find(({ block }) => needed.has(block))?.text
}

/** Downloads a changed file, as bytes, under the name of the file it replaces. Never a script. */
function download(name: string, text: string) {
  const bytes = toBytes(text)
  const url = URL.createObjectURL(
    new Blob([bytes.buffer as ArrayBuffer], { type: 'application/octet-stream' }),
  )
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  // After the browser has started the download.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/** One of the user's files with the layout in it. Pressing its button downloads it. */
export type ChangedFile = { kind: PickedKind; name: string; onDownload: () => void }

/**
 * Changes copies of the user's own files in the browser. Nothing is
 * downloaded here: each file is downloaded when the user presses its own
 * button, so the two can never be taken for each other. Refused when a part
 * refuses.
 */
export async function changePicked(
  what: ApplyLayout,
  choices: ApplyChoices,
  files: { account: File; character?: File },
): Promise<{ files: ChangedFile[] } | { refused: string }> {
  const changed = newTexts(what, choices, {
    account: await fileText(files.account),
    character: files.character && (await fileText(files.character)),
  })
  if ('refused' in changed) return changed
  const { account, character } = changed
  const ready: ChangedFile[] = [
    { kind: 'account', name: files.account.name, onDownload: () => download(files.account.name, account) },
  ]
  if (character !== undefined && files.character) {
    const { name } = files.character
    ready.push({ kind: 'character', name, onDownload: () => download(name, character) })
  }
  return { files: ready }
}
