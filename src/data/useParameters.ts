// The parameters of the combo builder for a page (decision 0058, point 10):
// one set, kept in the browser, and every page that shows a figure follows it.
import { useSyncExternalStore } from 'react'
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
