import { useState } from 'react'
import type { Screen } from '../../data/accountFile.ts'
import type { ApplyChoices, ApplyFacts, ChangedFile, PickedKind } from '../../data/applyLayout.ts'
import { characterGroups, characterLabel, classText } from '../../data/characterGroups.ts'
import { useFromFolder } from '../../data/fromFolder.ts'
import type { Applied, FolderState, GameRead } from '../../data/gameFolder.ts'
import type { Character } from '../../data/knownCharacters.ts'
import type { Spacing } from '../../data/layoutEditing.ts'
import {
  ApplyDialog,
  type AppliedMessage,
  type ApplyValues,
  type PickedFiles,
} from './ApplyDialog.tsx'

/** The layout Apply layout applies. */
export type ApplyTarget = {
  /** The layout's name. */
  layout: string
  /** The combo's name, when the layout is the one on a combo's card. */
  from?: string
  facts: ApplyFacts
  /** The spacing the layout remembers: the dialog starts on it. None: on `startSpacing`. */
  spacing?: Spacing
  /** Why it cannot be applied: a skill in two cooldown slots (decision 0012, point 6). */
  cannot?: string
}

/** Applying one layout to the game: by the app with the folder, by hand without (decision 0033). */
export type Applying = {
  /** The spacing the dialog starts on: what the layout view has, or had last. */
  startSpacing: () => Spacing
  /** The screen the dialog's fields start on, when the game's files do not say it. */
  startScreen: () => Screen
  /** The game's screen and the accounts of its folder, read when the dialog opens. */
  readGame: () => Promise<GameRead>
  /** Writes the game's files. The only thing in the app that does. */
  onApply: (values: ApplyValues) => Promise<Applied>
  /** What is wrong with a file the user picked, or nothing. */
  onCheck: (
    kind: PickedKind,
    file: File,
    choices: Pick<ApplyChoices, 'cooldown' | 'quick'>,
  ) => Promise<string | undefined>
  /** Puts the layout into copies of the user's own files; each is downloaded from its own button. */
  onChange: (
    values: ApplyChoices,
    files: PickedFiles,
  ) => Promise<{ files: readonly ChangedFile[] } | { refused: string }>
}

export type ConnectedApplyProps = {
  target: ApplyTarget
  /** The class and spec of the layout, and the characters it is for. */
  item: { class: string; spec: string; characterIds: readonly string[] }
  folder: FolderState['kind']
  applying: Applying
  /** Every character the app knows. */
  characters: readonly Character[]
  onApplied: (message: AppliedMessage) => void
  onClose: () => void
}

/**
 * Apply layout with the folder's state: the app writes while the folder is
 * connected, and reads the game's screen from it when the dialog opens.
 * Otherwise the user does it by hand. The Library and the combo and layout
 * page open it.
 */
export function ConnectedApply({
  target,
  item,
  folder,
  applying,
  characters,
  onApplied,
  onClose,
}: ConnectedApplyProps) {
  const game = useFromFolder(folder, applying.readGame)
  // Fixed while the dialog is open: what the page and the browser's screen had when it opened.
  const [start] = useState(() => ({
    spacing: target.spacing ?? applying.startSpacing(),
    screen: applying.startScreen(),
  }))
  // Every character, grouped as in the key picker, whoever the item is for
  // (owner, 2026-12-22). One is chosen for the user only when it alone has,
  // for sure, the class and spec of the layout.
  const groups = characterGroups(characters, item).map(({ label, characters: inGroup }) => ({
    label,
    characters: inGroup.map((one) => {
      const { id, account } = characters.find(({ number }) => number === one.number)!
      return {
        id,
        account,
        name: characterLabel(one),
        detail: classText(one) || undefined,
        exact:
          one.classes.length === 1 && one.classes[0] === item.class && one.spec === item.spec,
      }
    }),
  }))
  // The accounts of the item's own characters first; none is chosen for the user.
  const first = characters
    .filter(({ id }) => item.characterIds.includes(id))
    .map((one) => one.account)
  const ordered = (accounts: readonly string[]) => [
    ...accounts.filter((number) => first.includes(number)),
    ...accounts.filter((number) => !first.includes(number)),
  ]
  return (
    <ApplyDialog
      layout={target.layout}
      from={target.from}
      facts={target.facts}
      startSpacing={start.spacing}
      startScreen={start.screen}
      way={
        game === 'no folder'
          ? { by: 'hand', onCheck: applying.onCheck, onChange: applying.onChange }
          : {
              by: 'folder',
              game:
                typeof game === 'string'
                  ? game
                  : { screen: game.screen, accounts: ordered(game.accounts) },
              groups,
              onApply: applying.onApply,
            }
      }
      onApplied={onApplied}
      onClose={onClose}
    />
  )
}
