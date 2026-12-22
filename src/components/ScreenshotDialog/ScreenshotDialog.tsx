import { useRef, useState } from 'react'
import { Button } from '../Button/Button.tsx'
import { ChoiceRows } from '../ChoiceRows/ChoiceRows.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { Message } from '../Message/Message.tsx'
import { NotSavedMessage } from '../NotSavedMessage/NotSavedMessage.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import styles from './ScreenshotDialog.module.scss'

/**
 * `automatic`: the app's best one. `other`: one of the app's, picked by its
 * resolution. `own`: the user's image. `none`: removed.
 */
export type ScreenshotChoice = 'automatic' | 'other' | 'own' | 'none'

/** One of the app's screenshots: its resolution as an id (`3440x1440`) and as text. */
export type ScreenshotOption = { id: string; label: string }

/** `not a picture`: the browser cannot open it. `full`, `off`: the browser did not keep it. */
export type ScreenshotRefusal = 'not a picture' | 'full' | 'off'

export type ScreenshotDialogProps = {
  /** What is used now. */
  current: ScreenshotChoice
  /** The screenshots the app comes with. None: another resolution cannot be picked. */
  screenshots: readonly ScreenshotOption[]
  /** What Automatic uses on this screen, such as "3440 x 1440, 21:9". */
  automatic?: string
  /** The id of the one picked now, with `other`. */
  resolution?: string
  /** Uses the app's own choice, one of its screenshots, or a file. Resolves to why it could not. */
  onUse: (
    use: 'automatic' | { resolution: string } | File,
  ) => Promise<ScreenshotRefusal | undefined>
  onClose: () => void
}

/**
 * Change screenshot (mock 24): what is behind every layout: the app's choice
 * for the user's screen, another of the app's screenshots, or the user's own
 * image.
 */
export function ScreenshotDialog({
  current,
  screenshots,
  automatic,
  resolution,
  onUse,
  onClose,
}: ScreenshotDialogProps) {
  const [choice, setChoice] = useState<'automatic' | 'other' | 'own'>(
    current === 'own' || (current === 'other' && screenshots.length > 0) ? current : 'automatic',
  )
  const [picked, setPicked] = useState(resolution ?? '')
  const [file, setFile] = useState<File>()
  const [refused, setRefused] = useState<ScreenshotRefusal | 'no image' | 'no resolution'>()
  const input = useRef<HTMLInputElement>(null)

  async function use() {
    if (choice === 'own' && !file) {
      // The image used now stays.
      if (current === 'own') onClose()
      else setRefused('no image')
      return
    }
    if (choice === 'other' && !screenshots.some(({ id }) => id === picked)) {
      setRefused('no resolution')
      return
    }
    const reason = await onUse(
      choice === 'own' ? file! : choice === 'other' ? { resolution: picked } : 'automatic',
    )
    setRefused(reason)
    if (!reason) onClose()
  }

  return (
    <Dialog
      title="Change screenshot"
      details="The picture behind every layout."
      action="Use screenshot"
      onAction={() => void use()}
      onClose={onClose}
    >
      <ChoiceRows
        label="Screenshot"
        options={[
          {
            id: 'automatic',
            label: 'Automatic',
            help: automatic
              ? `The best fit for your screen. Now ${automatic}.`
              : 'The best fit for your screen. A plain background until the app has screenshots.',
          },
          {
            id: 'other',
            label: 'Pick another resolution',
            help:
              screenshots.length > 0
                ? 'Choose from the screenshots that come with the app.'
                : 'The app has no screenshots yet.',
            unavailable: screenshots.length === 0,
          },
          { id: 'own', label: 'My own image', help: 'Your image keeps its own resolution.' },
        ]}
        value={choice}
        onChange={(id) => {
          setChoice(id === 'own' || id === 'other' ? id : 'automatic')
          setRefused(undefined)
        }}
      />
      {choice === 'other' && (
        <SelectField
          label="Resolution"
          fill
          placeholder="Choose a resolution"
          options={screenshots.map(({ id, label }) => ({ value: id, label }))}
          value={picked}
          onChange={(id) => {
            setPicked(id)
            setRefused(undefined)
          }}
        />
      )}
      <div className={styles.file}>
        <Button kind="other" onClick={() => input.current!.click()}>
          Choose an image
        </Button>
        <span className={styles.name}>
          {file?.name ?? (current === 'own' ? 'The image used now' : 'No image chosen')}
        </span>
        <input
          ref={input}
          type="file"
          accept="image/*"
          hidden
          aria-label="Image to use"
          onChange={(event) => {
            const chosen = event.target.files?.[0]
            // Empty again, so the same file can be chosen twice.
            event.target.value = ''
            if (!chosen) return
            setFile(chosen)
            setChoice('own')
            setRefused(undefined)
          }}
        />
      </div>
      <p className={styles.help}>
        Take it at the resolution you play in. Made for 16:9 and 21:9 screens; other shapes get
        black bars.
      </p>
      {refused === 'no resolution' && (
        <Message kind="problem" title="No resolution chosen">
          Choose a resolution first.
        </Message>
      )}
      {refused === 'no image' && (
        <Message kind="problem" title="No image chosen">
          Choose an image first.
        </Message>
      )}
      {refused === 'not a picture' && (
        <Message kind="problem" title="This file could not be opened as a picture">
          Choose a PNG, JPEG or WebP image. Nothing has changed.
        </Message>
      )}
      {(refused === 'full' || refused === 'off') && <NotSavedMessage reason={refused} />}
    </Dialog>
  )
}
