import { useState } from 'react'
import { keepBuilder, readBuilder } from '../../data/builderKept.ts'
import { BuilderPage } from './BuilderPage.tsx'

/** The combo builder with the combo kept in this browser. */
export function BuilderRoute() {
  const [initial] = useState(readBuilder)
  return <BuilderPage initial={initial} onKeep={keepBuilder} />
}
