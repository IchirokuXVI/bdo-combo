// The suggestions for the combo on the page, asked for again after each change.
import { useEffect, useState } from 'react'
import type { ClassSpec } from './classes.ts'
import type { SuggestInput, Suggestion, Suggestions } from './comboSearch.ts'
import type { Suggest } from './searchWorkers.ts'

export type SuggestRequest = { of: ClassSpec; input: SuggestInput }

type Answer = {
  request: SuggestRequest
  now?: Suggestion
  found?: Suggestions
  failed?: boolean
}

/**
 * What was found for `request`, never for an older one: nothing yet right
 * after a change. `request` must be the same object until something changes.
 */
export function useSuggestions(
  request: SuggestRequest | undefined,
  suggest: Suggest,
): Omit<Answer, 'request'> {
  const [answer, setAnswer] = useState<Answer>()
  useEffect(() => {
    if (!request) return
    return suggest(request.of, request.input, {
      now: (now) => setAnswer({ request, now }),
      done: (found) => setAnswer({ request, found }),
      failed: () => setAnswer({ request, failed: true }),
    })
  }, [request, suggest])
  return answer && answer.request === request ? answer : {}
}
