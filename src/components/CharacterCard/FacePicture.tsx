import { useEffect, useRef, useState } from 'react'
import styles from './CharacterCard.module.scss'

/** Reads a face picture; nothing when the character has none. */
export type ReadFace = () => Promise<ImageBitmap | undefined>

// Each file is about 2 MB, so they are read one after another.
let last: Promise<unknown> = Promise.resolve()

/**
 * The face picture of a `CharacterCard`, read when it comes into view. With
 * nothing to read, or when the game has no picture, a dashed outline. `small`
 * is for a row of a list, such as Select character.
 */
export function FacePicture({
  label,
  read,
  small,
}: {
  label: string
  read?: ReadFace
  small?: boolean
}) {
  const picture = small ? `${styles.picture} ${styles.small}` : styles.picture
  const canvas = useRef<HTMLCanvasElement>(null)
  const [none, setNone] = useState(read === undefined)
  const readNow = useRef(read)
  useEffect(() => {
    readNow.current = read
  })

  useEffect(() => {
    if (none) return
    const element = canvas.current!
    let inView = false
    let done = false
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (!inView) return
      last = last.then(async () => {
        // Scrolled past, or closed, while others were read.
        if (!inView || done) return
        const face = await readNow.current?.().catch(() => undefined)
        if (done) return face?.close()
        done = true
        observer.disconnect()
        if (!face) return setNone(true)
        element.width = face.width
        element.height = face.height
        element.getContext('2d')!.drawImage(face, 0, 0)
        face.close()
      })
    })
    observer.observe(element)
    return () => {
      done = true
      observer.disconnect()
    }
  }, [none])

  if (none) {
    return (
      <div
        role="img"
        aria-label={`${label}, no picture`}
        className={`${picture} ${styles.none}`}
      />
    )
  }
  return (
    <canvas ref={canvas} role="img" aria-label={`Face of ${label}`} className={picture} />
  )
}
