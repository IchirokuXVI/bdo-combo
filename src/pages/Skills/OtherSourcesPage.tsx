import type { ReactNode } from 'react'
import { ClassIcon } from '../../components/ClassIcon/ClassIcon.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import { FactTable, type FactTableProps } from '../../components/FactTable/FactTable.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { SkillIcon } from '../../components/SkillIcon/SkillIcon.tsx'
import type { ClassSpec } from '../../data/classes.ts'
import type {
  MonsterSourceRow,
  SiteRow,
  SkillSourceRow,
  SourcedValue,
} from '../../data/otherSources.ts'
import type { SourceText } from '../../data/ourChanges.ts'
import { SkillsNotThere } from './SkillsPage.tsx'
import { SourceLink } from './SourceLink.tsx'
import styles from './SkillsPage.module.scss'

export type OtherSourcesPageProps = {
  /** The skills, over all classes. None while their names are fetched. */
  skills?: { values: readonly SkillSourceRow[]; leftOut: readonly SkillSourceRow[] }
  /** Whether those could not be fetched, and how to try again. */
  failed?: boolean
  onRetry: () => void
  monsters: readonly MonsterSourceRow[]
  sites: readonly SiteRow[]
  /** The address of the Skills page as it was left. */
  backHref: string
  iconOf: (of: ClassSpec, no: string) => string | undefined
  hrefOf: (of: ClassSpec, no: string) => string
}

/** Every value of the app that is not from the game's files, with its source (mocks 93 and 97, decision 0078). */
export function OtherSourcesPage({
  skills,
  failed,
  onRetry,
  monsters,
  sites,
  backHref,
  iconOf,
  hrefOf,
}: OtherSourcesPageProps) {
  const skillTable = (
    title: string,
    about: string,
    inApp: string,
    strong: boolean,
    rows: readonly SkillSourceRow[],
  ) =>
    rows.length > 0 && (
      <Part
        title={title}
        about={about}
        columns={[
          { id: 'skill', label: 'Skill', width: 26 },
          { id: 'read', label: 'Read automatically', width: 17 },
          { id: 'inApp', label: inApp, width: 21 },
          { id: 'why', label: 'Why', width: 20 },
          { id: 'source', label: 'Source', width: 16 },
        ]}
        rows={rows.map((row) => ({
          id: row.id,
          cells: {
            skill: (
              <span className={styles.changed}>
                <SkillIcon code={row.no} src={iconOf(row.of, row.no)} size="list" />
                <span>
                  <a href={hrefOf(row.of, row.no)}>{row.name}</a>
                  <span className={styles.classLine}>
                    <span className={styles.classIcon}>
                      <ClassIcon class={row.of.class} />
                    </span>
                    {row.of.class}, {row.of.spec}
                  </span>
                </span>
              </span>
            ),
            read: <Value value={row.read} />,
            inApp: row.inApp ? <Value value={row.inApp} strong={strong} /> : 'Nothing',
            why: row.why,
            source: <Sources sources={row.sources} />,
          },
        }))}
      />
    )
  return (
    <>
      <div className={styles.notOnPhone}>
        <PageHeader
          title="Other sources"
          emblem={<Emblem symbol="skills" />}
          actions={
            <a className={styles.button} href={backHref}>
              Back to skills
            </a>
          }
        />
      </div>
      <div className={styles.onlyPhone}>
        <PageHeader
          title="Other sources"
          emblem={<Emblem symbol="skills" />}
          back={
            <a className={styles.back} href={backHref}>
              Back to skills
            </a>
          }
        />
      </div>
      <main className={styles.changes}>
        <p className={styles.about}>
          Most values in the app are read from the game's files automatically. These come from
          somewhere else, each with its source.
        </p>
        {skills ? (
          <>
            {skillTable(
              'Skills',
              'The value the app uses, beside what was read.',
              'In the app',
              true,
              skills.values,
            )}
            {skillTable(
              'Skills left out',
              'Skills that are still present in the game files but cannot be used anymore.',
              'The app uses',
              false,
              skills.leftOut,
            )}
          </>
        ) : (
          <SkillsNotThere failed={failed} onRetry={onRetry} />
        )}
        <Part
          title="HP of monsters"
          about="The files have no HP. Each is worked out from recordings that show the damage dealt."
          columns={[
            { id: 'monster', label: 'Monster', width: 32 },
            { id: 'read', label: 'Read automatically', width: 17 },
            { id: 'inApp', label: 'In the app', width: 25 },
            { id: 'source', label: 'Source', width: 26 },
          ]}
          rows={monsters.map((row) => ({
            id: row.id,
            cells: {
              monster: <Value value={{ text: row.name, detail: row.zone }} />,
              read: 'no value',
              inApp: <Value value={row.inApp} strong />,
              source: <Sources sources={row.sources} />,
            },
          }))}
        />
        <Part
          title="Parameters and texts"
          about="Values taken as a whole from other sites, or chosen by us."
          columns={[
            { id: 'what', label: 'Values', width: 42 },
            { id: 'usedIn', label: 'Used in', width: 32 },
            { id: 'source', label: 'Source', width: 26 },
          ]}
          rows={sites.map((row) => ({
            id: row.what,
            cells: {
              what: <Value value={{ text: row.what, detail: row.detail }} />,
              usedIn: row.usedIn,
              source: <Sources sources={row.sources} />,
            },
          }))}
        />
      </main>
    </>
  )
}

function Part({
  title,
  about,
  columns,
  rows,
}: { title: string; about: string } & Pick<FactTableProps, 'columns' | 'rows'>) {
  return (
    <section className={styles.panel} aria-label={title}>
      <h2 className={styles.part}>
        {title} ({rows.length})
      </h2>
      <p className={styles.partAbout}>{about}</p>
      <FactTable label={title} phone="list" columns={columns} rows={rows} />
    </section>
  )
}

/** One source, or several under each other. */
function Sources({ sources }: { sources: readonly SourceText[] }): ReactNode {
  return sources.map((source) => (
    <span key={source.href ?? `${source.text} ${source.date}`} className={styles.source}>
      <SourceLink source={source} />
    </span>
  ))
}

function Value({ value, strong }: { value: SourcedValue; strong?: boolean }) {
  return (
    <>
      {strong ? <strong>{value.text}</strong> : value.text}
      {value.detail && <span className={styles.detail}>{value.detail}</span>}
    </>
  )
}
