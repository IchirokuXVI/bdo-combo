import { useEffect, useRef, useState } from 'react'
import { drawShareImage, shareImageSize, type ShareImage } from '../../data/shareImage.ts'
import { linkAddress, type LinkTarget } from '../../data/shareLink.ts'
import { Button } from '../Button/Button.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { Message } from '../Message/Message.tsx'
import { StableLabel } from '../StableLabel/StableLabel.tsx'
import { TextField } from '../TextField/TextField.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'
import styles from './ShareDialog.module.scss'

export type ShareDialogProps = {
  /** What the page is of. */
  kind: 'combo' | 'layout'
  name: string
  /** The page shows the layout of the combo, or the combo of the layout, too. */
  withOther: boolean
  /**
   * "Share with my stats", on a combo's page only. `unset`: the user has set
   * none, so there is nothing to share.
   */
  stats?: 'set' | 'unset'
  /** The user has a screenshot of their own: the image can have it in place of the app's. */
  hasOwnScreenshot: boolean
  /** What the link opens. */
  link: (withStats: boolean) => LinkTarget
  /** What the image shows. */
  image: (options: { withStats: boolean; ownScreenshot: boolean }) => ShareImage
  /** Downloads the image, once the browser refused to copy it. */
  onDownload: (image: Blob) => void
  onClose: () => void
  /** Draws the image. Only a story gives another one. */
  draw?: (image: ShareImage) => Promise<Blob>
}

type Part = 'link' | 'image'

/** How long a button says "Copied". */
const COPIED_MS = 2000

const PASTE = 'Paste the link and the image in the same message to show both.'
const LOOK =
  "Your screenshot may show the chat or other players' names. Look at the image before you share it."

/**
 * What to say once the user presses it: "Copied", in the room of its own words.
 * Only the button that was pressed says it.
 */
function CopyLabel({ part, copied }: { part: Part; copied?: Part }) {
  const label = part === 'link' ? 'Copy link' : 'Copy image'
  return <StableLabel options={[label, 'Copied']} value={copied === part ? 'Copied' : label} />
}

/**
 * Share, for the combo or the layout on a page (decision 0093; mocks 186 to
 * 188): a link and an image, each with its own copy button. The stats and the
 * user's own screenshot are off each time it opens.
 */
export function ShareDialog({
  kind,
  name,
  withOther,
  stats,
  hasOwnScreenshot,
  link,
  image,
  onDownload,
  onClose,
  draw = drawShareImage,
}: ShareDialogProps) {
  const [withStats, setWithStats] = useState(false)
  const [ownScreenshot, setOwnScreenshot] = useState(false)
  const [address, setAddress] = useState('')
  // The last one stays while the next is made, so nothing moves.
  const [shown, setShown] = useState<string>()
  const [copied, setCopied] = useState<Part>()
  const [refused, setRefused] = useState<Part>()
  // What a press copies: the newest, also while it is still being made.
  const making = useRef<{ link?: Promise<string>; image?: Promise<Blob> }>({})
  const timer = useRef<number>(undefined)

  const target = JSON.stringify(link(withStats))
  const picture = image({ withStats, ownScreenshot: ownScreenshot && hasOwnScreenshot })
  const drawing = JSON.stringify(picture)

  useEffect(() => {
    let current = true
    const made = linkAddress(JSON.parse(target) as LinkTarget)
    making.current.link = made
    void made.then((text) => {
      if (current) setAddress(text)
    })
    return () => {
      current = false
    }
  }, [target])

  useEffect(() => {
    let current = true
    const made = draw(JSON.parse(drawing) as ShareImage)
    making.current.image = made
    made.then(
      (blob) => {
        if (current) setShown(URL.createObjectURL(blob))
      },
      // Copy image says that it failed.
      () => {},
    )
    return () => {
      current = false
    }
  }, [draw, drawing])

  useEffect(() => () => {
    if (shown) URL.revokeObjectURL(shown)
  }, [shown])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function forget() {
    window.clearTimeout(timer.current)
    setCopied(undefined)
    setRefused(undefined)
  }

  async function copy(part: Part) {
    forget()
    try {
      if (part === 'link') {
        await navigator.clipboard.writeText(await making.current.link!)
      } else {
        // The promise, not the image: Safari refuses a copy that starts after a wait.
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': making.current.image! })])
      }
    } catch {
      setRefused(part)
      return
    }
    setCopied(part)
    timer.current = window.setTimeout(() => setCopied(undefined), COPIED_MS)
  }

  const other = kind === 'combo' ? 'layout' : 'combo'
  const { width, height } = shareImageSize(picture)
  return (
    <Dialog title={`Share ${kind}`} details={name} cancel="Close" onClose={onClose}>
      <div className={styles.part}>
        <div className={styles.link}>
          <TextField label="Link" value={address} readOnly />
          <Button kind="main" onClick={() => void copy('link')}>
            <CopyLabel part="link" copied={copied} />
          </Button>
        </div>
        <p className={styles.help}>
          Opens this {kind}
          {withOther && ` with its ${other}`}.
        </p>
        {stats && (
          <div className={styles.stats}>
            <Toggle
              label="Share with my stats"
              help={
                stats === 'unset'
                  ? 'You have set no stats yet.'
                  : withStats
                    ? 'Opens with your AP, gear and buffs instead of theirs.'
                    : 'Everyone sees the damage with their own stats.'
              }
              checked={withStats}
              unavailable={stats === 'unset'}
              onChange={(next) => {
                forget()
                setWithStats(next)
              }}
            />
          </div>
        )}
      </div>
      <div className={styles.part}>
        <span className={styles.label}>Image</span>
        {shown ? (
          <img
            className={styles.image}
            src={shown}
            alt={`${name}, the image that is copied`}
            style={{ aspectRatio: `${width} / ${height}` }}
          />
        ) : (
          <div className={styles.making} style={{ aspectRatio: `${width} / ${height}` }}>
            Making the image
          </div>
        )}
        <div className={styles.buttons}>
          {hasOwnScreenshot && (
            <Button
              kind="other"
              onClick={() => {
                forget()
                setOwnScreenshot(!ownScreenshot)
              }}
            >
              <StableLabel
                options={['Use my screenshot', "Use the app's screenshot"]}
                value={ownScreenshot ? "Use the app's screenshot" : 'Use my screenshot'}
              />
            </Button>
          )}
          <span className={styles.copyImage}>
            {shown ? (
              <Button kind="other" onClick={() => void copy('image')}>
                <CopyLabel part="image" copied={copied} />
              </Button>
            ) : (
              <Button kind="unavailable">
                <CopyLabel part="image" />
              </Button>
            )}
          </span>
        </div>
        <p className={styles.help}>
          <StableLabel
            text
            options={[PASTE, LOOK]}
            value={hasOwnScreenshot && ownScreenshot ? LOOK : PASTE}
          />
        </p>
      </div>
      {refused === 'image' && (
        <Message
          kind="problem"
          title="The image was not copied"
          action={
            <Button
              kind="other"
              onClick={() => void making.current.image?.then(onDownload, () => {})}
            >
              Download image
            </Button>
          }
        >
          Your browser did not allow it. Download it and attach it to your message.
        </Message>
      )}
      {refused === 'link' && (
        <Message kind="problem" title="The link was not copied">
          Your browser did not allow it. Select the link above and copy it yourself.
        </Message>
      )}
      <span role="status" className={styles.readerOnly}>
        {copied && (copied === 'link' ? 'Link copied' : 'Image copied')}
      </span>
    </Dialog>
  )
}
