import { useRef, useState } from 'react'
import { Button } from '../Button/Button.tsx'
import { ChoiceRows } from '../ChoiceRows/ChoiceRows.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { Message } from '../Message/Message.tsx'
import { NotSavedMessage } from '../NotSavedMessage/NotSavedMessage.tsx'
import styles from './ScreenshotDialog.module.scss'

/** `automatic`: the app's best one. `own`: the user's image. `none`: removed. */
export type ScreenshotChoice = 'automatic' | 'own' | 'none'

/** `not a picture`: the browser cannot open it. `full`, `off`: the browser did not keep it. */
export type ScreenshotRefusal = 'not a picture' | 'full' | 'off'

export type ScreenshotDialogProps = {
  /** What is used now. */
  current: ScreenshotChoice
  /** Uses the app's own choice, or a file. Resolves to why it could not. */
  onUse: (use: 'automatic' | File) => Promise<ScreenshotRefusal | undefined>
  onClose: () => void
}

/**
 * Change screenshot (mock 24): what is behind every layout, the app's choice
 * or the user's own image. The app comes with no screenshot yet, so another
 * resolution cannot be picked.
 */
export function ScreenshotDialog({ current, onUse, onClose }: ScreenshotDialogProps) {
  const [choice, setChoice] = useState(current === 'own' ? 'own' : 'automatic')
  const [file, setFile] = useState<File>()
  const [refused, setRefused] = useState<ScreenshotRefusal | 'no image'>()
  const input = useRef<HTMLInputElement>(null)

  async function use() {
    if (choice === 'own' && !file) {
      // The image used now stays.
      if (current === 'own') onClose()
      else setRefused('no image')
      return
    }
    const reason = await onUse(choice === 'own' ? file! : 'automatic')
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
            help: 'The best fit for your screen. A plain background until the app has screenshots.',
          },
          {
            id: 'other',
            label: 'Pick another resolution',
            help: 'The app has no screenshots yet.',
            unavailable: true,
          },
          { id: 'own', label: 'My own image', help: 'Your image keeps its own resolution.' },
        ]}
        value={choice}
        onChange={(id) => {
          setChoice(id === 'own' ? 'own' : 'automatic')
          setRefused(undefined)
        }}
      />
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
