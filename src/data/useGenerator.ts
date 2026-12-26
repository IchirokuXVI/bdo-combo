// The search for whole combos from the Generator tab: what it is doing, and
// the combos it found last, which stay while a new search runs.
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ClassSpec } from './classes.ts'
import type { GenerateInput, GeneratedCombos, NoCombo } from './comboSearch.ts'
import type { Generate } from './searchWorkers.ts'

export type GeneratorSearch<Asked> = {
  /** `none`: the last search found no combo. `made`: it found those of `found`. */
  state:
    | { kind: 'ready' }
    | { kind: 'working'; share: number }
    | { kind: 'made' }
    | { kind: 'none'; problem: NoCombo; asked: Asked }
    | { kind: 'failed' }
  found?: GeneratedCombos & { asked: Asked }
}

/** `asked`: what the page wants to know again of a search once it is done. */
export function useGenerator<Asked>(generate: Generate) {
  const [search, setSearch] = useState<GeneratorSearch<Asked>>({ state: { kind: 'ready' } })
  const stop = useRef<() => void>(undefined)
  useEffect(() => () => stop.current?.(), [])

  const run = useCallback(
    (of: ClassSpec, input: GenerateInput, asked: Asked) => {
      stop.current?.()
      let over = false
      const say = (next: (now: GeneratorSearch<Asked>) => GeneratorSearch<Asked>) => {
        if (!over) setSearch(next)
      }
      say((now) => ({ ...now, state: { kind: 'working', share: 0 } }))
      const cancel = generate(of, input, {
        progress: (share) =>
          say((now) => {
            const whole = Math.round(share * 100) / 100
            // A search that began again in a later round never goes back.
            return now.state.kind !== 'working' || whole <= now.state.share
              ? now
              : { ...now, state: { kind: 'working', share: whole } }
          }),
        done: (made) =>
          say((now) =>
            'problem' in made
              ? { ...now, state: { kind: 'none', problem: made, asked } }
              : { state: { kind: 'made' }, found: { ...made, asked } },
          ),
        failed: () => say((now) => ({ ...now, state: { kind: 'failed' } })),
      })
      stop.current = () => {
        over = true
        cancel()
      }
    },
    [generate],
  )

  /** Stops the search; the combos found before stay. */
  const cancel = useCallback(() => {
    stop.current?.()
    setSearch((now) => ({ ...now, state: { kind: now.found ? 'made' : 'ready' } }))
  }, [])

  /** For another class: nothing stays. */
  const clear = useCallback(() => {
    stop.current?.()
    setSearch({ state: { kind: 'ready' } })
  }, [])

  /** A setting changed: what kept the last search from a combo may be gone. */
  const forget = useCallback(() => {
    setSearch((now) =>
      now.state.kind === 'none' || now.state.kind === 'failed'
        ? { ...now, state: { kind: now.found ? 'made' : 'ready' } }
        : now,
    )
  }, [])

  return { ...search, run, cancel, clear, forget }
}
