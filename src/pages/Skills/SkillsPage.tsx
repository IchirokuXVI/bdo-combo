import { useMemo, useState, type Ref } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { ClassIcon } from '../../components/ClassIcon/ClassIcon.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import { Message } from '../../components/Message/Message.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { SkillList } from '../../components/SkillList/SkillList.tsx'
import { CLASS_SPECS, type ClassSpec } from '../../data/classes.ts'
import { specKey, type GameSkillsFile } from '../../data/gameSkills.ts'
import { leftOut } from '../../data/ourChanges.ts'
import { leftOutDetails, readFrom, skillDetails, skillRows } from '../../data/skillPage.ts'
import { LeftOutSkill } from './LeftOutSkill.tsx'
import { SkillView } from './SkillView.tsx'
import styles from './SkillsPage.module.scss'

export type SkillsPageProps = {
  /** The class and spec shown. */
  of: ClassSpec
  onClassChange: (of: ClassSpec) => void
  /** Its game-skills.json, once it is fetched. */
  file?: GameSkillsFile
  /** Whether it could not be fetched, and how to try again. */
  failed?: boolean
  onRetry: () => void
  /**
   * The number of the skill in the address. With none, or one the class does
   * not have, a computer shows the first of the list and a phone the list.
   */
  skill?: string
  /** The address of a skill's icon, or none while they are fetched. */
  iconOf: (no: string) => string | undefined
  /** The address of a skill of this class; with none, of its list. */
  hrefOf: (no?: string) => string
  /** The column of the skill, to scroll to. */
  skillRef?: Ref<HTMLDivElement>
  /** How many changes there are over all classes, and the address of their page. */
  changes: number
  changesHref: string
}

const className = (of: ClassSpec) => `${of.class}, ${of.spec}`
const CLASS_OPTIONS = CLASS_SPECS.map((of) => ({
  value: specKey(of),
  label: className(of),
  picture: <ClassIcon class={of.class} />,
}))

/**
 * The Skills page (mocks 88 to 92, 94 to 96): what the app knows of every
 * skill of a class. On a phone the list and a skill are two pages, told
 * apart by the skill in the address.
 */
export function SkillsPage({
  of,
  onClassChange,
  file,
  failed,
  onRetry,
  skill,
  iconOf,
  hrefOf,
  skillRef,
  changes,
  changesHref,
}: SkillsPageProps) {
  // Kept from skill to skill.
  const [speed, setSpeed] = useState(0)
  const [chosen, setChosen] = useState<{ no: string; start: string }>()

  const rows = useMemo(() => (file ? skillRows(file, (no) => leftOut(of, no)) : []), [file, of])
  const onPage = rows.some(({ no }) => no === skill)
  const no = onPage ? skill : rows[0]?.no
  const start = chosen?.no === no ? chosen?.start : undefined
  const details = useMemo(
    () => (file && no !== undefined ? skillDetails(file, no, speed / 100, start) : undefined),
    [file, no, speed, start],
  )
  const gone = useMemo(
    () => (file && no !== undefined ? leftOutDetails(file, no, leftOut(of, no)) : undefined),
    [file, no, of],
  )

  const emblem = <Emblem symbol="skills" />
  return (
    <>
      <div className={onPage ? styles.notOnPhone : undefined}>
        <PageHeader
          title="Skills"
          emblem={emblem}
          actions={
            changes > 0 && (
              <a className={styles.button} href={changesHref}>
                See our {changes === 1 ? '1 change' : `${changes} changes`}
              </a>
            )
          }
          fields={
            <div className={styles.fields}>
              <div className={styles.class}>
                <SelectField
                  label="Class"
                  beside
                  fill
                  search="Search classes"
                  pictures
                  options={CLASS_OPTIONS}
                  value={specKey(of)}
                  onChange={(value) => {
                    const next = CLASS_SPECS.find((one) => specKey(one) === value)
                    if (next && value !== specKey(of)) onClassChange(next)
                  }}
                />
              </div>
              {file && (
                <span className={styles.read}>
                  {readFrom(file.client, file.region, file.checked)}
                </span>
              )}
            </div>
          }
        />
      </div>
      {onPage && (
        <div className={styles.onlyPhone}>
          <PageHeader
            title="Skills"
            emblem={emblem}
            back={
              <a className={styles.back} href={hrefOf()}>
                Back to {className(of)}
              </a>
            }
          />
        </div>
      )}
      <main className={styles.page}>
        {file ? (
          <>
            <div className={onPage ? `${styles.list} ${styles.notOnPhone}` : styles.list}>
              <SkillList
                key={specKey(of)}
                of={className(of)}
                rows={rows}
                current={no}
                iconOf={iconOf}
                hrefOf={hrefOf}
              />
            </div>
            <div
              ref={skillRef}
              className={onPage ? styles.skill : `${styles.skill} ${styles.notOnPhone}`}
            >
              {details && (
                <SkillView
                  skill={details}
                  iconOf={iconOf}
                  hrefOf={hrefOf}
                  speed={speed}
                  onSpeedChange={setSpeed}
                  onStartChange={(start) => setChosen({ no: details.no, start })}
                />
              )}
              {gone && <LeftOutSkill skill={gone} iconOf={iconOf} hrefOf={hrefOf} />}
            </div>
          </>
        ) : (
          <SkillsNotThere of={className(of)} failed={failed} onRetry={onRetry} />
        )}
      </main>
    </>
  )
}

/** In place of the skills while they are fetched, and when that failed (mock 94). */
export function SkillsNotThere({
  of,
  failed,
  onRetry,
}: {
  /** "Hashashin, Succession"; none for the skills of several classes. */
  of?: string
  failed?: boolean
  onRetry: () => void
}) {
  return (
    <div className={styles.panel}>
      {failed ? (
        <div className={styles.failed}>
          <Message kind="problem" title="The skills could not be loaded.">
            Check your connection, then try again.
          </Message>
          <Button kind="other" onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <p role="status" className={styles.loading}>
            {of ? `Loading the skills of ${of}…` : 'Loading the skills…'}
          </p>
          <div aria-hidden="true" className={styles.skeleton}>
            {[0, 1, 2].map((row) => (
              <span key={row}>
                <span />
                <span />
                <span />
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
