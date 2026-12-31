// The parameters of the combo builder for a page (decision 0058, point 10):
// one set, kept in the browser, and every page that shows a figure follows it.
import { startTransition, useEffect, useState, useSyncExternalStore } from 'react'
import type { Parameters } from './parameters.ts'
import { keptParameters, type ParametersStore } from './parametersKept.ts'

/**
 * The parameters and the way to change them. A route uses the app's store;
 * a story passes `fixedParameters(...)`, so it never reads the browser's
 * storage and one story cannot change another.
 */
export function useParameters(
  store: ParametersStore = keptParameters,
): [Parameters, (parameters: Parameters) => void] {
  const parameters = useSyncExternalStore(store.subscribe, store.read)
  return [parameters, store.keep]
}

/**
 * The parameters for the page under the Stats dialog, a moment after they
 * change: the page is drawn again in the background, so typing never waits
 * for its cards, steps and figures.
 */
export function useParametersLater(store: ParametersStore = keptParameters): Parameters {
  const [parameters, setParameters] = useState(store.read)
  useEffect(() => {
    const follow = () => startTransition(() => setParameters(store.read()))
    follow()
    return store.subscribe(follow)
  }, [store])
  return parameters
}
