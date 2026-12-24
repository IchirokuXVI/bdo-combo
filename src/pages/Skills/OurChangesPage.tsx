import { ClassIcon } from '../../components/ClassIcon/ClassIcon.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import { FactTable } from '../../components/FactTable/FactTable.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { SkillIcon } from '../../components/SkillIcon/SkillIcon.tsx'
import type { ChangeRow, ChangeValue } from '../../data/changeRows.ts'
import type { ClassSpec } from '../../data/classes.ts'
import { SkillsNotThere } from './SkillsPage.tsx'
import { SourceLink } from './SourceLink.tsx'
import styles from './SkillsPage.module.scss'

export type OurChangesPageProps = {
  /** The changes over all classes. None while the names of their skills are fetched. */
  changes?: { values: readonly ChangeRow[]; leftOut: readonly ChangeRow[] }
  /** Whether those could not be fetched, and how to try again. */
  failed?: boolean
  onRetry: () => void
  /** "Read from the game's files. Client 3554, NA/EU, 2026-12-24." */
  read: string
  /** The address of the Skills page as it was left. */
  backHref: string
  iconOf: (of: ClassSpec, no: string) => string | undefined
  hrefOf: (of: ClassSpec, no: string) => string
}

/** Every value we corrected and every skill we left out, over all classes (mocks 93 and 97). */
export function OurChangesPage({
  changes,
  failed,
  onRetry,
  read,
  backHref,
  iconOf,
  hrefOf,
}: OurChangesPageProps) {
  const table = (title: string, about: string, inApp: string, strong: boolean, rows: readonly ChangeRow[]) =>
    rows.length > 0 && (
      <section className={styles.panel} aria-label={title}>
        <h2 className={styles.part}>
          {title} ({rows.length})
        </h2>
        <p className={styles.partAbout}>{about}</p>
        <FactTable
          label={title}
          phone="list"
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
              source: <SourceLink source={row.source} />,
            },
          }))}
        />
      </section>
    )
  return (
    <>
      <div className={styles.notOnPhone}>
        <PageHeader
          title="Our changes"
          emblem={<Emblem symbol="skills" />}
          actions={
            <a className={styles.button} href={backHref}>
              Back to skills
            </a>
          }
          details={read}
        />
      </div>
      <div className={styles.onlyPhone}>
        <PageHeader
          title="Our changes"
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
          We read the skills from the game's files automatically. These are the ones the app does
          not show as they were read, each with its source.
        </p>
        {changes ? (
          <>
            {table(
              'Changed values',
              'Values we corrected by hand, beside what was read.',
              'In the app',
              true,
              changes.values,
            )}
            {table(
              'Skills left out',
              'Skills that are still present in the game files but cannot be used anymore.',
              'The app uses',
              false,
              changes.leftOut,
            )}
          </>
        ) : (
          <SkillsNotThere failed={failed} onRetry={onRetry} />
        )}
      </main>
    </>
  )
}

function Value({ value, strong }: { value: ChangeValue; strong?: boolean }) {
  return (
    <>
      {strong ? <strong>{value.text}</strong> : value.text}
      {value.detail && <span className={styles.detail}>{value.detail}</span>}
    </>
  )
}
