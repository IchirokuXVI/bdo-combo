import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import {
  keepBuilder,
  openedBuilder,
  readBuilder,
  type BuilderState,
} from '../../data/builderKept.ts'
import { hasUnsavedChanges, openedCombo } from '../../data/builtCombo.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { pickable } from '../../data/knownCharacters.ts'
import { saveBuiltCombo } from '../../data/savedActions.ts'
import { useSaved } from '../../data/savedStore.ts'
import { BuilderPage } from './BuilderPage.tsx'

/**
 * The combo builder with the combo kept in this browser, at `#/builder`. A
 * combo that comes with the navigation, from "Open in combo builder" or "New
 * combo", takes the place of the kept one.
 */
export function BuilderRoute() {
  const { pathname, search, state } = useLocation()
  const navigate = useNavigate()
  const { records } = useSaved()
  const known = useCharacters(records)
  const [initial] = useState(() => {
    const kept = readBuilder()
    const open = (state as BuilderState)?.open
    return open ? openedBuilder(open, kept) : kept
  })
  // Once only: a reload, or Back to this page, shows the combo as it was kept.
  useEffect(() => {
    if (state) navigate({ pathname, search }, { replace: true, state: null })
  }, [navigate, pathname, search, state])

  return (
    <BuilderPage
      initial={initial}
      onKeep={keepBuilder}
      saving={{
        characters: pickable(known),
        opened: (from) => openedCombo(from, records),
        unsaved: (built) => hasUnsavedChanges(built, records),
        onSave: saveBuiltCombo,
      }}
    />
  )
}
