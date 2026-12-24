import { CornersOutIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { characterLabel, classText, type KnownCharacter } from '../../data/characterGroups.ts'
import { gameDifferences } from '../../data/gameTexts.ts'
import { picture } from '../../data/miniatureView.ts'
import { Button } from '../Button/Button.tsx'
import { FacePicture } from '../CharacterCard/FacePicture.tsx'
import { LayoutFullScreen } from '../LayoutFullScreen/LayoutFullScreen.tsx'
import { LayoutMiniature } from '../LayoutMiniature/LayoutMiniature.tsx'
import type { ViewSlot } from '../LayoutView/LayoutView.tsx'
import { Message } from '../Message/Message.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import styles from './GameLayouts.module.scss'

/** One of the four layouts of the game. */
export type GameLayoutItem = {
  id: string
  /** "General", "Preset 1". */
  name: string
  /** General: the layout the game uses now. */
  inUse?: boolean
  /** The slots that show, as they are drawn. None: nothing is saved there. */
  slots: readonly ViewSlot[]
  /** The layout of the app with the same places. */
  known?: {
    name: string
    /** In the Library, and not only ready-made. */
    saved: boolean
    /** Slots that hold other skills on the chosen character. */
    others: number
    /** Quick slots the game shows and the layout of the app does not have. */
    extra: number
  }
  /** The Library has it with the same skills: there is nothing to save. */
  nothingToSave?: boolean
}

export type GameLayoutsProps = {
  /**
   * General, then the three presets; `reading` while the files are read;
   * `failed` when they cannot be, with the reason if the app knows it.
   */
  layouts: readonly GameLayoutItem[] | 'reading' | { failed: string | undefined }
  /** Reads the files again. */
  onReadAgain: () => void
  /** The accounts of the folder, when there are two or more. */
  account?: { accounts: readonly string[]; chosen: string; onChoose: (account: string) => void }
  /** Whose skills show, for all four layouts. */
  character: {
    /** The characters of the account, in the game's order. */
    characters: readonly KnownCharacter[]
    /** A number, `''` for "No character", or none while the user has not chosen. */
    chosen: string | undefined
    onChoose: (number: string) => void
    /** Its file could not be read: only the places show. */
    failed?: boolean
    readFace: (number: string) => Promise<ImageBitmap | undefined>
  }
  /** Opens the layout of the app that is the same. */
  onOpen: (item: GameLayoutItem) => void
  /** Asks what to save. */
  onSave: (item: GameLayoutItem) => void
  /** The copy just saved: its name, and how to open it. */
  saved?: { name: string; onOpen: () => void }
}

const slotCount = (count: number) => `${count} slot${count === 1 ? '' : 's'}`

/** The quiet line of a small preview. */
function shortState({ slots, inUse, known }: GameLayoutItem): string {
  if (inUse) return 'In use now'
  if (slots.length === 0) return 'Nothing saved'
  if (!known) return 'Not in the app'
  return known.saved ? 'Already in your Library' : 'Already in the app'
}

/**
 * The Library's section "In the game" (mocks 78 to 80 and 86, decision 0054):
 * the four layouts of the game account, one of them big, with the skills of
 * the character the user chooses. Nothing in it is edited: a layout is seen on
 * the full screen, saved, or opened when the app has it. Only for a connected
 * folder.
 */
export function GameLayouts({
  layouts,
  onReadAgain,
  account,
  character,
  onOpen,
  onSave,
  saved,
}: GameLayoutsProps) {
  const [chosen, setChosen] = useState<string>()
  const [fullScreen, setFullScreen] = useState(false)
  const read = Array.isArray(layouts) ? (layouts as readonly GameLayoutItem[]) : undefined
  const general = read?.[0]
  const big = read?.find(({ id, slots }) => id === chosen && slots.length > 0) ?? general
  const drawn = big && picture(big.slots, true)
  const none = character.characters.length === 0

  const characterField = (beside: boolean) => (
    <SelectField
      label="Show the skills of"
      fill={!beside}
      beside={beside}
      disabled={none}
      placeholder={none ? 'No character found' : 'Choose a character'}
      options={
        none
          ? []
          : [
              { value: '', label: 'No character' },
              ...character.characters.map((one) => ({
                value: one.number,
                label: characterLabel(one),
                detail: classText(one) || undefined,
                picture: (
                  // The name beside it says who it is.
                  <span className={styles.face} aria-hidden>
                    <FacePicture
                      small
                      label={characterLabel(one)}
                      read={() => character.readFace(one.number)}
                    />
                  </span>
                ),
              })),
            ]
      }
      value={none ? 'none' : (character.chosen ?? 'none')}
      onChange={character.onChoose}
    />
  )

  const accountField = account && (
    <div className={styles.account}>
      <SelectField
        label="Account"
        fill
        options={account.accounts.map((one) => ({ value: one, label: one }))}
        value={account.chosen}
        onChange={account.onChoose}
      />
    </div>
  )

  return (
    <section aria-labelledby="in-the-game" className={styles.section}>
      <div className={styles.head}>
        <h2 id="in-the-game" className={styles.title}>
          In the game
        </h2>
        <p className={styles.quiet}>
          The layouts saved on your game account. To change one, save it and edit the copy.
        </p>
      </div>

      {saved && (
        <Message
          kind="information"
          title={`Saved to your Library as "${saved.name}".`}
          action={
            <Button kind="other" onClick={saved.onOpen}>
              Open it
            </Button>
          }
        >
          To change it, open the saved layout and unlock it.
        </Message>
      )}
      {character.failed && read && (
        <Message
          kind="problem"
          title={`The skills of ${characterLabel(
            character.characters.find(({ number }) => number === character.chosen) ?? {
              account: '',
              number: character.chosen ?? '',
              classes: [],
            },
          )} could not be read.`}
        >
          Only the places are shown. Choose the character again to retry.
        </Message>
      )}

      {!read && (
        <>
          {layouts !== 'reading' && accountField}
          <div className={styles.state} role="status">
            <div>
              <div className={styles.stateTitle}>
                {layouts === 'reading' ? 'Reading the layouts' : 'The layouts could not be read'}
              </div>
              <div className={styles.small}>
                {layouts === 'reading'
                  ? 'From Documents\\Black Desert.'
                  : ((layouts as { failed?: string }).failed ??
                    "The game's folder is connected, but its gamevariable.xml could not be opened.")}
              </div>
            </div>
            {layouts !== 'reading' && (
              <Button kind="other" onClick={onReadAgain}>
                Try again
              </Button>
            )}
          </div>
        </>
      )}

      {read && big && drawn && (
        <div className={styles.layouts}>
          <div className={styles.big}>
            <LayoutMiniature layout={drawn} label={`${big.name}, in the game`} texts />
          </div>
          <div className={styles.side}>
            <div className={styles.fields}>
              {accountField}
              <div className={account ? styles.character : styles.onlyCharacter}>
                {characterField(false)}
              </div>
            </div>
            <div className={styles.chosen}>
              <div className={styles.about} aria-live="polite">
                <h3 className={styles.name}>{big.name}</h3>
                <p className={styles.small}>
                  {big.inUse && 'In use now. '}
                  {slotCount(big.slots.length)}
                </p>
                {big.slots.length > 0 && (
                  <p className={styles.known}>
                    {big.known ? (
                      <>
                        <strong>
                          {big.known.saved ? 'Already in your Library:' : 'Already in the app:'}
                        </strong>{' '}
                        {big.known.name}
                        {gameDifferences(big.known).map((one) => `. ${one}`)}
                        {gameDifferences(big.known).length > 0 && '.'}
                      </>
                    ) : (
                      'Not in the app.'
                    )}
                  </p>
                )}
              </div>
              <div className={styles.buttons}>
                <Button
                  kind="other"
                  aria-label={`Full screen, ${big.name}`}
                  onClick={() => setFullScreen(true)}
                >
                  <CornersOutIcon weight="bold" />
                  Full screen
                </Button>
                {big.known && (
                  <Button
                    kind="other"
                    aria-label={`Open it, ${big.known.name}`}
                    onClick={() => onOpen(big)}
                  >
                    Open it
                  </Button>
                )}
                {big.slots.length > 0 && !big.nothingToSave && (
                  <Button kind="other" aria-label={`Save ${big.name}`} onClick={() => onSave(big)}>
                    Save
                  </Button>
                )}
              </div>
            </div>
            <ul className={styles.previews}>
              {read.slice(1).map((preset, i) => {
                // General takes the place of the one shown big.
                const one = preset === big ? general! : preset
                const texts = (
                  <span className={styles.previewText}>
                    <span className={styles.previewName}>{one.name}</span>{' '}
                    <span className={styles.small}>{shortState(one)}</span>
                  </span>
                )
                return (
                  // By place: the focus stays where the user pressed.
                  <li key={i}>
                    {one.slots.length === 0 && !one.inUse ? (
                      <div className={`${styles.preview} ${styles.nothing}`}>
                        <span className={styles.empty}>Empty</span>
                        {texts}
                      </div>
                    ) : (
                      <div className={styles.preview}>
                        <LayoutMiniature layout={picture(one.slots)} label={one.name} />
                        {/* It covers the picture too. */}
                        <button
                          type="button"
                          className={styles.press}
                          aria-label={`Preview ${one.name} ${shortState(one)}`}
                          onClick={() => setChosen(one.id)}
                        >
                          {texts}
                        </button>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}

      {fullScreen && big && (
        <LayoutFullScreen
          name={big.name}
          details={`In the game, ${slotCount(big.slots.length)}`}
          slots={big.slots}
          fromGame
          field={characterField(true)}
          onClose={() => setFullScreen(false)}
        />
      )}
    </section>
  )
}
