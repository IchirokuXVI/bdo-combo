import { useEffect, useRef } from 'react'
import { useNavigationType, useSearchParams } from 'react-router'
import { CLASS_SPECS, type ClassSpec } from '../../data/classes.ts'
import { useSkillFiles } from '../../data/gameSkills.ts'
import { shownClass } from '../../data/lastClass.ts'
import { keepSearch, lastSearch } from '../../data/lastSearch.ts'
import { MONSTER_ROWS, SITE_ROWS, SOURCED_SPECS, skillSourceRows } from '../../data/otherSources.ts'
import { OVERRIDES } from '../../data/ourChanges.ts'
import { loadedSkillInfo, useSkillInfo } from '../../data/skillInfo.ts'
import { ConnectedStats } from '../../components/StatsDialog/ConnectedStats.tsx'
import { OtherSourcesPage } from './OtherSourcesPage.tsx'
import { SkillsPage } from './SkillsPage.tsx'

const base = import.meta.env.BASE_URL
const SOURCES_HREF = `${base}#/skills/other-sources`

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

const iconOf = (of: ClassSpec, no: string) => loadedSkillInfo(of.class, of.spec)?.[no]?.iconUrl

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
    <>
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
        sourcesHref={SOURCES_HREF}
      />
      <ConnectedStats of={of} />
    </>
  )
}

const SOURCED_CLASSES = [...new Set(SOURCED_SPECS.map((of) => of.class))]

/** "Other sources" with the real data, at `#/skills/other-sources`. */
export function OtherSourcesRoute() {
  const { files, failed, retry } = useSkillFiles(SOURCED_SPECS)
  useSkillInfo(SOURCED_CLASSES)
  const ready = files.every((file) => file !== undefined)
  const skills = ready
    ? skillSourceRows(OVERRIDES.overrides, (of) => files[SOURCED_SPECS.indexOf(of)])
    : undefined
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <OtherSourcesPage
        skills={skills}
        failed={failed}
        onRetry={retry}
        monsters={MONSTER_ROWS}
        sites={SITE_ROWS}
        backHref={`${base}#/skills${lastSearch('skills')}`}
        iconOf={iconOf}
        hrefOf={hrefOf}
      />
      {/* The page has no class: the one shown last. */}
      <ConnectedStats of={shownClass(new URLSearchParams())} />
    </>
  )
}
