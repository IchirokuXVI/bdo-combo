// Reading something from the game's folder while a dialog shows it.
import { useEffect, useRef, useState } from 'react'
import type { FolderState } from './gameFolder.ts'

/**
 * What `read` gives once the folder is connected: `reading` until then and
 * while it is compared, `failed` when it cannot be read, `no folder` when
 * the folder is not connected.
 */
export function useFromFolder<T>(kind: FolderState['kind'], read: () => Promise<T>) {
  const [result, setResult] = useState<T | 'reading' | 'failed'>('reading')
  const readNow = useRef(read)
  useEffect(() => {
    if (kind !== 'connected') return
    let closed = false
    const show = (value: T | 'failed') => {
      if (!closed) setResult(() => value)
    }
    readNow.current().then(show, () => show('failed'))
    return () => {
      closed = true
    }
  }, [kind])
  if (kind === 'checking') return 'reading'
  return kind === 'connected' ? result : 'no folder'
}
