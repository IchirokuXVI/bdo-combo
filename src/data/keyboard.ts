// The drawn keyboard of the key picker: the shape of the game's "Set Hotkey"
// window, with the letters of the user's keyboard (decision 0037;
// app-screens.md, "Quick slot keys"). No component.
import { SLASH } from './quickSlotKeys.ts'

/** What each key types, by its physical code, as the browser's `getLayoutMap()`. */
export type TypedCharacters = ReadonlyMap<string, string>

export type KeyboardChoice = 'automatic' | 'qwerty' | 'azerty' | 'qwertz'

export type DrawnKey = {
  /** The physical key, as `KeyboardEvent.code`. */
  code: string
  label: string
  /** Its width, in keys. */
  width: number
  /** The game's code; none when the game does not accept the key. */
  keyCode?: number
}

/** An empty place of this width, in keys. */
export type Gap = { gap: number }

const QWERTY: TypedCharacters = new Map([
  ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((key) => [`Key${key}`, key.toLowerCase()] as const),
  ['Backquote', '~'],
  ['Minus', '-'],
  ['Equal', '+'],
  ['BracketLeft', '['],
  ['BracketRight', ']'],
  ['Backslash', '\\'],
  ['Semicolon', ';'],
  ['Quote', '"'],
  ['Comma', ','],
  ['Period', '.'],
  ['Slash', '/'],
])

const AZERTY: TypedCharacters = new Map([
  ...QWERTY,
  ['KeyQ', 'a'],
  ['KeyW', 'z'],
  ['KeyA', 'q'],
  ['KeyZ', 'w'],
  ['Semicolon', 'm'],
  ['KeyM', ','],
  ['Comma', ';'],
  ['Period', ':'],
  ['Slash', '!'],
  ['Backquote', '²'],
  ['Minus', ')'],
  ['Equal', '='],
  ['BracketLeft', '^'],
  ['BracketRight', '$'],
  ['Backslash', '*'],
  ['Quote', 'ù'],
])

const QWERTZ: TypedCharacters = new Map([
  ...QWERTY,
  ['KeyY', 'z'],
  ['KeyZ', 'y'],
  ['Backquote', '^'],
  ['Minus', 'ß'],
  ['Equal', '´'],
  ['BracketLeft', 'ü'],
  ['BracketRight', '+'],
  ['Backslash', '#'],
  ['Semicolon', 'ö'],
  ['Quote', 'ä'],
  ['Slash', '-'],
])

const LAYOUTS = { qwerty: QWERTY, azerty: AZERTY, qwertz: QWERTZ }

/** "Automatic" says what the browser told: "Automatic (AZERTY)". */
export function automaticLabel(found: TypedCharacters | undefined): string {
  if (!found) return 'Automatic (not found, QWERTY)'
  const starts = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY'].map((code) => found.get(code))
  const name = starts.join('').toUpperCase()
  return `Automatic (${name in { QWERTY, AZERTY, QWERTZ } ? name : 'your keyboard'})`
}

const fixed = (code: string, label: string, width = 1, keyCode?: number): DrawnKey => ({
  code,
  label,
  width,
  keyCode,
})

const functionKeys = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) =>
    fixed(`F${from + i}`, `F${from + i}`, 1, 111 + from + i),
  )

/** The rows of the keyboard, top to bottom. */
export function drawnKeyboard(
  choice: KeyboardChoice,
  found: TypedCharacters | undefined,
): readonly (readonly (DrawnKey | Gap)[])[] {
  const typed = choice === 'automatic' ? (found ?? QWERTY) : LAYOUTS[choice]
  /** A key whose character depends on the keyboard: a letter's code follows its character. */
  const key = (code: string, width = 1): DrawnKey => {
    const character = typed.get(code) ?? QWERTY.get(code)!
    const letter = /^[a-z]$/i.test(character) ? character.toUpperCase() : undefined
    // The code of `/` is known for the key that types it on a US keyboard only.
    const slash = code === 'Slash' && character === '/' ? SLASH : undefined
    return { code, label: letter ?? character, width, keyCode: letter?.charCodeAt(0) ?? slash }
  }
  const letters = (row: string) => [...row].map((one) => key(`Key${one}`))
  return [
    [
      fixed('Escape', 'Esc'),
      { gap: 0.67 },
      ...functionKeys(1, 4),
      { gap: 0.67 },
      ...functionKeys(5, 8),
      { gap: 0.66 },
      ...functionKeys(9, 12),
    ],
    [
      key('Backquote'),
      // The number row has the same codes on every keyboard.
      ...[...'1234567890'].map((one) => fixed(`Digit${one}`, one, 1, one.charCodeAt(0))),
      key('Minus'),
      key('Equal'),
      fixed('Backspace', 'Backspace', 2),
    ],
    [
      fixed('Tab', 'Tab', 1.5, 9),
      ...letters('QWERTYUIOP'),
      key('BracketLeft'),
      key('BracketRight'),
      key('Backslash', 1.5),
    ],
    [
      fixed('CapsLock', 'Caps Lock', 1.75),
      ...letters('ASDFGHJKL'),
      key('Semicolon'),
      key('Quote'),
      fixed('Enter', 'Enter', 2.25),
    ],
    [
      fixed('ShiftLeft', 'Left Shift', 2.25, 16),
      ...letters('ZXCVBNM'),
      key('Comma'),
      key('Period'),
      key('Slash'),
      fixed('ShiftRight', 'Right Shift', 2.75),
    ],
    [
      fixed('ControlLeft', 'Ctrl', 1.5),
      fixed('MetaLeft', 'Win', 1.25),
      fixed('AltLeft', 'Alt', 1.25),
      fixed('Space', 'Space', 7, 32),
      fixed('AltRight', 'Alt', 1.25),
      fixed('MetaRight', 'Win', 1.25),
      fixed('ControlRight', 'Ctrl', 1.5),
    ],
  ]
}
