// Apply layout as the Library and the combo and layout page do it: the write,
// or the changed copies of the user's own files. The rules:
// specs/applying-a-layout.md. No component.
import type { Applying } from '../components/ApplyDialog/ConnectedApply.tsx'
import { changePicked, checkPicked, type ApplyLayout } from './applyLayout.ts'
import { applyToGame, readGame } from './gameFolder.ts'
import type { Character } from './knownCharacters.ts'

const GONE = 'This item has no layout any more.'

/** The browser's own screen, in the screen's pixels (decision 0041, row 4). */
export const startScreen = () => ({
  width: Math.round(window.screen.width * window.devicePixelRatio),
  height: Math.round(window.screen.height * window.devicePixelRatio),
  uiScale: 1,
})

/** Applying one layout: none when it is not there any more. */
export function applyingOf(
  layout: ApplyLayout | undefined,
  characters: readonly Character[],
): Omit<Applying, 'startSpacing'> {
  return {
    startScreen,
    readGame,
    onApply: async ({ character, account, ...choices }) => {
      if (!layout) return { kind: 'refused', text: GONE }
      const who = characters.find(({ id }) => id === character)
      return applyToGame({
        ...layout,
        choices,
        character: who && { account: who.account, number: who.number },
        account,
      })
    },
    onCheck: async (kind, file, choices) =>
      layout ? checkPicked(kind, file, layout, choices) : undefined,
    onChange: async (choices, files) =>
      layout ? changePicked(layout, choices, files) : { refused: GONE },
  }
}
