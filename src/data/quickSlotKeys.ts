// The keys of a layout's quick slots: which the game accepts, what they are
// called, and which slot has which. No browser and no component. The rules:
// decision 0037, specs/app-screens.md "Quick slot keys", and format.md for
// the codes.

/** A key as the game's file has it: a Windows key code, alone or with ALT. */
export type SlotKey = { keyCode: number; alt?: true }

/** A key a character uses for something else than a quick slot, with its name in the game's file. */
export type CharacterKey = SlotKey & { action: string }

/** Quick slot number, 1 to 20 → its key. A slot with no key has no entry. */
export type SlotKeys = Readonly<Record<string, SlotKey>>

const F1 = 112
const F4 = 115
const TAB = 9
const SHIFT = 16
const SPACE = 32
export const SLASH = 191

const NAMED: Readonly<Record<number, string>> = {
  [TAB]: 'Tab',
  [SHIFT]: 'Shift',
  [SPACE]: 'Space',
  [SLASH]: '/',
}

/** Windows uses these together with ALT: to close or switch windows, and more. */
const NOT_WITH_ALT: readonly number[] = [F4, TAB, SPACE, SHIFT]

/** The name of a key the game's "Set Hotkey" window accepts; none for any other. */
function keyName(keyCode: number): string | undefined {
  const isDigit = keyCode >= 48 && keyCode <= 57
  const isLetter = keyCode >= 65 && keyCode <= 90
  if (isDigit || isLetter) return String.fromCharCode(keyCode)
  if (keyCode >= F1 && keyCode < F1 + 12) return `F${keyCode - F1 + 1}`
  return NAMED[keyCode]
}

/** Whether a quick slot can have this key. */
export function canBeSet({ keyCode, alt }: SlotKey): boolean {
  return keyName(keyCode) !== undefined && !(alt && NOT_WITH_ALT.includes(keyCode))
}

/** "8", or "ALT + 8". */
export function keyLabel({ keyCode, alt }: SlotKey): string {
  const name = keyName(keyCode) ?? String(keyCode)
  return alt ? `ALT + ${name}` : name
}

/** 8 and ALT + 8 are two different keys (decision 0037, point 3). */
export function sameKey(a: SlotKey | undefined, b: SlotKey | undefined): boolean {
  return a?.keyCode === b?.keyCode && (a?.alt ?? false) === (b?.alt ?? false)
}

/** Gives a slot a key, or none. Another slot that had the key is left with none. */
export function withKey(keys: SlotKeys, slot: number, key: SlotKey | undefined): SlotKeys {
  const others = Object.entries(keys).filter(
    ([number, one]) => number !== String(slot) && !(key && sameKey(one, key)),
  )
  return Object.fromEntries(key ? [...others, [slot, key]] : others)
}

/** The other quick slot that has a key, by its number. */
export function slotWithKey(keys: SlotKeys, key: SlotKey, except: number): number | undefined {
  const found = Object.entries(keys).find(
    ([number, one]) => number !== String(except) && sameKey(one, key),
  )
  return found && Number(found[0])
}

/** What uses a key: another quick slot of the layout, and the actions of the character. */
export type KeyUse = { slot?: number; actions: readonly string[] }

/** What a key would be taken from, if the slot `except` got it; nothing when it is free. */
export function keyUse(
  keys: SlotKeys,
  key: SlotKey,
  except: number,
  characterKeys: readonly CharacterKey[] = [],
): KeyUse | undefined {
  const slot = slotWithKey(keys, key, except)
  const actions = characterKeys.filter((one) => sameKey(one, key)).map(({ action }) => action)
  return slot === undefined && actions.length === 0 ? undefined : { slot, actions }
}
