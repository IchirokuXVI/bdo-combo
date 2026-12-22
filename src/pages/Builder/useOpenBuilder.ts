import { useNavigate } from 'react-router'
import { readBuilder, type BuilderOpening, type BuilderState } from '../../data/builderKept.ts'
import { asksBeforeReplacing } from '../../data/builtCombo.ts'
import type { SavedRecord } from '../../data/savedRecords.ts'

/**
 * Opening a combo in the combo builder from another page: "Open in combo
 * builder" and "New combo". The combo goes with the navigation, so the one
 * being built is replaced only once the builder opens: when the page asks
 * "Discard your changes?" and the user stays, it is still there.
 */
export function useOpenBuilder(records: readonly SavedRecord[]) {
  const navigate = useNavigate()
  return {
    /** Whether the builder holds a combo with changes that are not saved, read when asked. An empty one never does. */
    unsaved: () => asksBeforeReplacing(readBuilder(), records),
    open: (opening: BuilderOpening) => {
      const state: BuilderState = { open: opening }
      navigate('/builder', { state })
    },
  }
}
