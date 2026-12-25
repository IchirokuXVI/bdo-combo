import { useEffect, useRef } from 'react'
import { useNavigationType, useSearchParams } from 'react-router'
import { changeRows } from '../../data/changeRows.ts'
import { CLASS_SPECS, type ClassSpec } from '../../data/classes.ts'
import { useSkillFiles } from '../../data/gameSkills.ts'
import { keepSearch, lastSearch } from '../../data/lastSearch.ts'
import { OVERRIDES, specOf } from '../../data/ourChanges.ts'
import { readFrom } from '../../data/skillPage.ts'
import { loadedSkillInfo, useSkillInfo } from '../../data/skillInfo.ts'
import { OurChangesPage } from './OurChangesPage.tsx'
import { SkillsPage } from './SkillsPage.tsx'

const base = import.meta.env.BASE_URL
const CHANGES_HREF = `${base}#/skills/changes`

const searchOf = (of: ClassSpec, skill?: string) => {
  const params = new URLSearchParams({ class: of.class, spec: of.spec })
  if (skill !== undefined) params.set('skill', skill)
  return params.toString()
}
const hrefOf = (of: ClassSpec, skill?: string) => `${base}#/skills?${searchOf(of, skill)}`
/** The phone layout of `_mixins.scss`: there a skill is a page of its own. */
const onPhone = () => window.matchMedia('(max-width: 767px)').matches

/** Shows the top of a skill, and moves the page no further up than that takes. */
function scrollToSkill(column: HTMLElement) {
  const margin = parseFloat(getComputedStyle(column).scrollMarginTop)
  if (column.getBoundingClientRect().top < margin) column.scrollIntoView({ block: 'start' })
}

const iconOf = (of: ClassSpec, no: string) => loadedSkillInfo(of.class)?.[no]?.iconUrl

/**
 * The Skills page with the real data, at
 * `#/skills?class=Hashashin&spec=Succession&skill=5493`. With no class it is
 * the first of the app's list. The file of a class is fetched when it shows.
 */
export function SkillsRoute() {
  const [params, setParams] = useSearchParams()
  const type = useNavigationType()
  const of =
    CLASS_SPECS.find(
      (one) => one.class === params.get('class') && one.spec === params.get('spec'),
    ) ?? CLASS_SPECS[0]
  const skill = params.get('skill') ?? undefined
  const { files, failed, retry } = useSkillFiles([of])
  useSkillInfo([of.class])
  const search = searchOf(of, skill)
  useEffect(() => keepSearch('skills', search), [search])
  // Another skill starts at its top, with the list where it was. Opened from
  // another page, the page starts at its own top. Back finds it as it was left.
  const column = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useEffect(() => {
    const another = opened.current
    opened.current = true
    if (type !== 'PUSH') return
    if (another && column.current && !onPhone()) scrollToSkill(column.current)
    else window.scrollTo(0, 0)
  }, [search, type])

  return (
    <SkillsPage
      of={of}
      // A class replaces the address rather than adding a step to Back.
      onClassChange={(next) => setParams(searchOf(next), { replace: true })}
      file={files[0]}
      failed={failed}
      onRetry={retry}
      skill={skill}
      iconOf={(no) => iconOf(of, no)}
      hrefOf={(no) => hrefOf(of, no)}
      skillRef={column}
      changes={OVERRIDES.overrides.length}
      changesHref={CHANGES_HREF}
    />
  )
}

/** The classes and specs with a change: their files have the names of its skills. */
const CHANGED = CLASS_SPECS.filter((of) =>
  OVERRIDES.overrides.some((entry) => specOf(entry) === of),
)
const CHANGED_CLASSES = [...new Set(CHANGED.map((of) => of.class))]

/** "Our changes" with the real data, at `#/skills/changes`. */
export function OurChangesRoute() {
  const { files, failed, retry } = useSkillFiles(CHANGED)
  useSkillInfo(CHANGED_CLASSES)
  const ready = files.every((file) => file !== undefined)
  const changes = ready
    ? changeRows(OVERRIDES.overrides, (of) => files[CHANGED.indexOf(of)])
    : undefined
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const client = Math.max(...OVERRIDES.overrides.map((entry) => entry.client))

  return (
    <OurChangesPage
      changes={changes}
      failed={failed}
      onRetry={retry}
      read={readFrom(client, OVERRIDES.region, OVERRIDES.checked)}
      backHref={`${base}#/skills${lastSearch('skills')}`}
      iconOf={iconOf}
      hrefOf={hrefOf}
    />
  )
}
