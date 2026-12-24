// Reads the characters from the game's settings folder, and finds its files.
// Where they are: docs/research/ui-file/format.md. It never writes.
import { placedSkills } from './characterClass.ts'
import { readSlots, shortcutLines, type CharacterSlots } from './characterFile.ts'
import { fileKeys, type KeysRead } from './importKeys.ts'
import type { CharacterKey } from './quickSlotKeys.ts'

/** A character as the game's files know it: no name and no class. */
export type GameCharacter = { account: string; number: string }

/** With the skill numbers placed in its file, which tell its class (decision 0038). */
export type ReadCharacter = GameCharacter & { skills: readonly number[] }

/** Windows does not tell `gameVariable.xml` from `gamevariable.xml`; the browser does. */
export async function child(folder: FileSystemDirectoryHandle, name: string) {
  for await (const [found, handle] of folder.entries()) {
    if (found.toLowerCase() === name.toLowerCase()) return handle
  }
  return undefined
}

export async function childFile(folder: FileSystemDirectoryHandle, name: string) {
  const handle = await child(folder, name)
  return handle?.kind === 'file' ? (handle as FileSystemFileHandle).getFile() : undefined
}

export async function childFolder(folder: FileSystemDirectoryHandle, name: string) {
  const handle = await child(folder, name)
  return handle?.kind === 'directory' ? (handle as FileSystemDirectoryHandle) : undefined
}

/** The folders named with a number: accounts, servers and characters. */
export async function numbered(folder: FileSystemDirectoryHandle) {
  const folders: FileSystemDirectoryHandle[] = []
  for await (const [name, handle] of folder.entries()) {
    if (handle.kind === 'directory' && /^\d+$/.test(name)) {
      folders.push(handle as FileSystemDirectoryHandle)
    }
  }
  return folders
}

/** The character numbers of an account's file, in the game's order. */
export function characterOrder(accountFile: string): string[] {
  const block = /<CharacterOrderList[ >][\s\S]*?<\/CharacterOrderList>/.exec(accountFile)?.[0] ?? ''
  return [...block.matchAll(/CharacterNo="(\d+)" Order="(\d+)"/g)]
    .sort((a, b) => Number(a[2]) - Number(b[2]))
    .map(([, number]) => number)
}

export const isGameFolder = async (folder: FileSystemDirectoryHandle) =>
  (await childFolder(folder, 'UserCache')) !== undefined

/** Every character, in the game's order; the account played last comes first. */
export async function readCharacters(game: FileSystemDirectoryHandle): Promise<ReadCharacter[]> {
  const userCache = await childFolder(game, 'UserCache')
  const accounts: { played: number; characters: ReadCharacter[] }[] = []
  for (const account of userCache ? await numbered(userCache) : []) {
    const file = await childFile(account, 'gamevariable.xml')
    if (!file) continue
    const found = new Map<string, number[]>()
    for (const server of await numbered(account)) {
      for (const character of await numbered(server)) {
        const own = await childFile(character, 'gamevariable.xml')
        if (!own) continue
        const skills = placedSkills(await own.text())
        found.set(character.name, [...(found.get(character.name) ?? []), ...skills])
      }
    }
    const ordered = characterOrder(await file.text()).filter((number) => found.has(number))
    accounts.push({
      played: file.lastModified,
      characters: [...new Set([...ordered, ...found.keys()])].map((number) => ({
        account: account.name,
        number,
        skills: found.get(number)!,
      })),
    })
  }
  return accounts.sort((a, b) => b.played - a.played).flatMap(({ characters }) => characters)
}

/** A character's face picture, made small: the file is about 2 MB. Nothing when it has none. */
export async function readFace(
  game: FileSystemDirectoryHandle,
  number: string,
): Promise<ImageBitmap | undefined> {
  const pictures = await childFolder(game, 'FaceTexture')
  const file = pictures && (await childFile(pictures, `${number}.bmp`))
  // Twice the size it is drawn at, for screens with small pixels.
  return file && createImageBitmap(file, { resizeWidth: 224, resizeQuality: 'high' })
}

/**
 * The keyboard keys a character's file gives to anything but its quick slots,
 * whose keys a layout replaces. Nothing when the file has no such block, or
 * one of another version: that is "could not be read", not "no keys in use".
 */
export function characterKeys(characterFile: string): CharacterKey[] | undefined {
  return shortcutLines(characterFile)
    ?.filter(({ action, keyCode }) => keyCode !== 0 && !/^QuickSlot\d+$/.test(action))
    .map(({ action, keyCode, alt }) => ({ keyCode, ...(alt && { alt: true as const }), action }))
}

/** The text of a character's settings file; nothing when the folder has no such file. */
async function characterText(
  game: FileSystemDirectoryHandle,
  { account, number }: GameCharacter,
): Promise<string | undefined> {
  const userCache = await childFolder(game, 'UserCache')
  const accountFolder = userCache && (await childFolder(userCache, account))
  for (const server of accountFolder ? await numbered(accountFolder) : []) {
    const character = await childFolder(server, number)
    const file = character && (await childFile(character, 'gamevariable.xml'))
    if (file) return file.text()
  }
  return undefined
}

/** The keys one character uses. Throws when its file is not there or cannot be read. */
export async function readKeys(
  game: FileSystemDirectoryHandle,
  character: GameCharacter,
): Promise<CharacterKey[]> {
  const text = await characterText(game, character)
  const keys = text === undefined ? undefined : characterKeys(text)
  if (keys) return keys
  throw new Error(`The keys of character ${character.number} could not be read`)
}

/**
 * The keys of one character's quick slots, for Import my keybinds, or why
 * its file cannot be used. Throws when the file is not there.
 */
export async function readSlotKeys(
  game: FileSystemDirectoryHandle,
  character: GameCharacter,
): Promise<KeysRead> {
  const text = await characterText(game, character)
  if (text === undefined) throw new Error(`Character ${character.number} has no settings file`)
  return fileKeys(text)
}

/**
 * What one character has in its slots, for the layouts from the game. Throws
 * when its file is not there or cannot be read.
 */
export async function readCharacterSlots(
  game: FileSystemDirectoryHandle,
  character: GameCharacter,
): Promise<CharacterSlots> {
  const text = await characterText(game, character)
  const slots = text === undefined ? undefined : readSlots(text)
  if (slots) return slots
  throw new Error(`The skills of character ${character.number} could not be read`)
}

/** The settings file of each account, by the account's number. */
export async function accountFiles(
  game: FileSystemDirectoryHandle,
): Promise<Map<string, FileSystemFileHandle>> {
  const userCache = await childFolder(game, 'UserCache')
  const files = new Map<string, FileSystemFileHandle>()
  for (const account of userCache ? await numbered(userCache) : []) {
    const handle = await child(account, 'gamevariable.xml')
    if (handle?.kind === 'file') files.set(account.name, handle as FileSystemFileHandle)
  }
  return files
}

/**
 * The settings files of one character: one, in the folder of its server.
 * None when the folder no longer has the character, and more than one when
 * it is under several servers.
 */
export async function characterFiles(
  game: FileSystemDirectoryHandle,
  { account, number }: GameCharacter,
): Promise<FileSystemFileHandle[]> {
  const userCache = await childFolder(game, 'UserCache')
  const accountFolder = userCache && (await childFolder(userCache, account))
  const files: FileSystemFileHandle[] = []
  for (const server of accountFolder ? await numbered(accountFolder) : []) {
    const character = await childFolder(server, number)
    const handle = character && (await child(character, 'gamevariable.xml'))
    if (handle?.kind === 'file') files.push(handle as FileSystemFileHandle)
  }
  return files
}

/** The text of `GameOption.txt`, which has the size of the game's screen; nothing with no such file. */
export async function gameOption(game: FileSystemDirectoryHandle): Promise<string | undefined> {
  return (await childFile(game, 'GameOption.txt'))?.text()
}
