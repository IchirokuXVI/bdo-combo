// Reads the characters from the game's settings folder, and nothing else of
// it. Where they are: docs/research/ui-file/format.md. It never writes.
import { placedSkills } from './characterClass.ts'
import type { CharacterKey } from './quickSlotKeys.ts'

/** A character as the game's files know it: no name and no class. */
export type GameCharacter = { account: string; number: string }

/** With the skill numbers placed in its file, which tell its class (decision 0038). */
export type ReadCharacter = GameCharacter & { skills: readonly number[] }

/** Windows does not tell `gameVariable.xml` from `gamevariable.xml`; the browser does. */
async function child(folder: FileSystemDirectoryHandle, name: string) {
  for await (const [found, handle] of folder.entries()) {
    if (found.toLowerCase() === name.toLowerCase()) return handle
  }
  return undefined
}

async function childFile(folder: FileSystemDirectoryHandle, name: string) {
  const handle = await child(folder, name)
  return handle?.kind === 'file' ? (handle as FileSystemFileHandle).getFile() : undefined
}

async function childFolder(folder: FileSystemDirectoryHandle, name: string) {
  const handle = await child(folder, name)
  return handle?.kind === 'directory' ? (handle as FileSystemDirectoryHandle) : undefined
}

/** The folders named with a number: accounts, servers and characters. */
async function numbered(folder: FileSystemDirectoryHandle) {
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

/** The only form of the `ShortcutKey` block the app knows (format.md). */
const KEYS_VERSION = '15'

/**
 * The keyboard keys a character's file gives to anything but its quick slots,
 * whose keys a layout replaces. Nothing when the file has no such block, or
 * one of another version: that is "could not be read", not "no keys in use".
 */
export function characterKeys(characterFile: string): CharacterKey[] | undefined {
  const block = /<ShortcutKey Version="(\d+)">([\s\S]*?)<\/ShortcutKey>/.exec(characterFile)
  if (block?.[1] !== KEYS_VERSION) return undefined
  const keys: CharacterKey[] = []
  // `_Pad` lines are the controller's.
  for (const [, attributes] of block[2].matchAll(/<ShortcutKey_(?:Action|UI)_Key\s([^>]*)>/g)) {
    const value = (name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(attributes)?.[1]
    const action = value('InputType')
    const keyCode = Number(value('keyCode'))
    if (!action || !keyCode || /^QuickSlot\d+$/.test(action)) continue
    keys.push({ keyCode, ...(value('Alt') === 'true' && { alt: true as const }), action })
  }
  return keys
}

/** The keys one character uses. Throws when its file is not there or cannot be read. */
export async function readKeys(
  game: FileSystemDirectoryHandle,
  { account, number }: GameCharacter,
): Promise<CharacterKey[]> {
  const userCache = await childFolder(game, 'UserCache')
  const accountFolder = userCache && (await childFolder(userCache, account))
  for (const server of accountFolder ? await numbered(accountFolder) : []) {
    const character = await childFolder(server, number)
    const file = character && (await childFile(character, 'gamevariable.xml'))
    if (!file) continue
    const keys = characterKeys(await file.text())
    if (keys) return keys
    break
  }
  throw new Error(`The keys of character ${number} could not be read`)
}
