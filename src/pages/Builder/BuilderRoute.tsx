import { useEffect, useState } from 'react'
import { useLocation, useMatch, useNavigate } from 'react-router'
import {
  keepBuilder,
  openedBuilder,
  readBuilder,
  type BuilderState,
} from '../../data/builderKept.ts'
import { hasUnsavedChanges, openedCombo } from '../../data/builtCombo.ts'
import { keepTimelineOpen, readTimelineOpen } from '../../data/comboTimeline.ts'
import { keepSettings, readSettings } from '../../data/generatorKept.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { pickable } from '../../data/knownCharacters.ts'
import { saveBuiltCombo } from '../../data/savedActions.ts'
import { useSaved } from '../../data/savedStore.ts'
import { useParameters } from '../../data/useParameters.ts'
import { BuilderPage } from './BuilderPage.tsx'

/** Hash addresses (decision 0029): the Combo tab, and the Parameters tab under it. */
const COMBO = '/builder'
const PARAMETERS = '/builder/parameters'

/**
 * The combo builder with the combo and the parameters kept in this browser.
 * Its Combo tab is at `#/builder` and its Parameters tab at
 * `#/builder/parameters`: one route shows both, so going from one to the
 * other, by the tab or by the navbar, keeps the combo and what Undo
 * remembers. A combo that comes with the navigation, from "Open in combo
 * builder" or "New combo", takes the place of the kept one.
 */
export function BuilderRoute() {
  const { pathname, search, state } = useLocation()
  const navigate = useNavigate()
  const onParameters = useMatch(PARAMETERS) !== null
  const [parameters, keepParameters] = useParameters()
  const [timelineOpen] = useState(readTimelineOpen)
  const [settings] = useState(readSettings)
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
      parameters={parameters}
      onParameters={keepParameters}
      tab={onParameters ? 'parameters' : 'combo'}
      onTab={(tab) => navigate(tab === 'parameters' ? PARAMETERS : COMBO)}
      timelineOpen={timelineOpen}
      onTimeline={keepTimelineOpen}
      settings={settings}
      onSettings={keepSettings}
      saving={{
        characters: pickable(known),
        opened: (from) => openedCombo(from, records),
        unsaved: (built) => hasUnsavedChanges(built, records),
        onSave: saveBuiltCombo,
      }}
    />
  )
}
