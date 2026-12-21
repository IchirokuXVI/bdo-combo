import type { ReactNode } from 'react'
import type { FoundClass } from '../../data/characterClass.ts'
import { classText } from '../../data/characterGroups.ts'
import { canBePicked, knownClass } from '../../data/knownCharacters.ts'
import { CharacterCard, type CharacterValues } from '../CharacterCard/CharacterCard.tsx'
import { Message } from '../Message/Message.tsx'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { WideDialog } from '../WideDialog/WideDialog.tsx'
import styles from './CharactersDialog.module.scss'

/** A character of the game's folder: the account and the number it is known by there. */
export type ListedCharacter = { account: string; number: string }

/** One of the folder, with the class and spec the app found from its skills. */
export type FoundCharacter = ListedCharacter & FoundClass

/** One with a record: what the user set for it, and how many saved items it is on. */
export type NamedCharacter = ListedCharacter & CharacterValues & { id: string; items: number }

export type CharactersDialogProps = {
  /**
   * The characters in the game's folder, in its order. `reading`, `failed`,
   * or `no folder` when it is not connected.
   */
  listed: readonly FoundCharacter[] | 'reading' | 'failed' | 'no folder'
  named: readonly NamedCharacter[]
  /** Every class of the game. */
  classes: readonly string[]
  /** The button that connects the folder, when this browser can. */
  connect?: ReactNode
  readFace: (number: string) => Promise<ImageBitmap | undefined>
  /** Returns why it could not be saved. */
  onSave: (character: ListedCharacter, values: CharacterValues) => NotSavedReason | undefined
  onRemove: (character: NamedCharacter) => void
  onClose: () => void
}

function NoFolderText({ some, connect }: { some: boolean; connect: ReactNode }) {
  const onPc = some
    ? "Connect the game's folder to see their pictures and your other characters."
    : "The app finds your characters in the game's folder, and the class of each from the skills in its slots. Connect it to see them."
  return (
    <>
      {!some && <h3 className={styles.heading}>No characters yet</h3>}
      <p className={`${styles.text} ${styles.phoneOnly}`}>
        {some && 'These came with a file you imported. '}On a PC, the app finds your characters and
        their pictures in the game's folder.
      </p>
      <div className={styles.notPhone}>
        <p className={styles.text}>
          {connect
            ? onPc
            : "The app finds your characters in the game's folder, which this browser cannot open. Use Chrome, Edge or Opera."}
        </p>
        {connect && <div className={styles.action}>{connect}</div>}
      </div>
    </>
  )
}

/**
 * Characters (mocks 58, 59, 44): the characters of the game's folder, each
 * with the class and spec the app found from its skills, which the user can
 * change, and an optional name. One with a class can be picked when saving
 * (decision 0038). Those no longer in the game, or all when no folder is
 * connected, can be removed.
 */
export function CharactersDialog({
  listed,
  named,
  classes,
  connect,
  readFace,
  onSave,
  onRemove,
  onClose,
}: CharactersDialogProps) {
  const inGame = typeof listed === 'string' ? [] : listed
  const numbers = new Set(inGame.map(({ number }) => number))
  const others = named.filter(({ number }) => !numbers.has(number))
  const savedOf = ({ number }: ListedCharacter) => named.find((one) => one.number === number)
  const pickable = inGame.filter((one) => canBePicked(knownClass(savedOf(one), one))).length

  const otherCards = (
    <div className={styles.cards}>
      {others.map((character) => (
        <CharacterCard
          key={character.id}
          label={classText(knownClass(character)) || `Number ${character.number}`}
          saved={character}
          classes={classes}
          onSave={(values) => onSave(character, values)}
          removable={{ items: character.items, onRemove: () => onRemove(character) }}
        />
      ))}
    </div>
  )

  return (
    <WideDialog title="Characters" onClose={onClose}>
      {listed === 'no folder' && (
        <>
          <NoFolderText some={others.length > 0} connect={connect} />
          {others.length > 0 && otherCards}
        </>
      )}
      {listed === 'reading' && <p className={styles.text}>Reading your characters.</p>}
      {listed === 'failed' && (
        <div className={styles.action}>
          <Message kind="problem" title="Your characters could not be read.">
            Check that the game's folder is still there, then open Characters again.
          </Message>
        </div>
      )}
      {typeof listed !== 'string' && (
        <>
          <p className={styles.text}>
            A character with a class can be picked when you save a combo or a layout. The app finds
            the class and spec from the skills in its slots, where they tell it, and you can change
            both. A name is only needed to tell two characters of the same class apart.
          </p>
          <p className={styles.count}>
            {inGame.length === 0
              ? 'The folder has no characters yet. Start the game once, so it writes them.'
              : `${pickable} of ${inGame.length} can be picked. Changes are saved as you make them.`}
          </p>
          <div className={styles.cards}>
            {inGame.map((character, index) => (
              <CharacterCard
                key={character.number}
                label={`Character ${index + 1}`}
                saved={savedOf(character)}
                found={character}
                classes={classes}
                readFace={() => readFace(character.number)}
                onSave={(values) => onSave(character, values)}
              />
            ))}
          </div>
          {others.length > 0 && (
            <>
              <h3 className={styles.heading}>No longer in the game's files</h3>
              <p className={styles.text}>
                They stay on your saved items until you remove them here.
              </p>
              {otherCards}
            </>
          )}
        </>
      )}
    </WideDialog>
  )
}
