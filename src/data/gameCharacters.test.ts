// The `ShortcutKey` block of a character's file (format.md, "The other keys of
// a character"). The lines are made up, in the form of the game's.
import { expect, test } from 'vitest'
import { characterKeys } from './gameCharacters.ts'

const line = (kind: string, action: string, keyCode: number) =>
  `\t<ShortcutKey_${kind} InputType="${action}" Alt="false" IgnoreFuncKey="false" keyCode="${keyCode}"/>`

test("a character's own quick slot keys are not in use: the layout's replace them", () => {
  const file = [
    '<ShortcutKey Version="15">',
    line('Action_Key', 'MoveFront', 87),
    line('Action_Key', 'QuickSlot1', 49),
    line('Action_Key', 'QuickSlot0', 48),
    line('UI_Key', 'Inventory', 73),
    line('UI_Key', 'Memo', 0),
    '</ShortcutKey>',
  ].join('\r\n')
  expect(characterKeys(file)).toEqual([
    { keyCode: 87, action: 'MoveFront' },
    { keyCode: 73, action: 'Inventory' },
  ])
})
