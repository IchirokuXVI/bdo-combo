import { ChangeBox } from '../../components/ChangeBox/ChangeBox.tsx'
import { FactTable } from '../../components/FactTable/FactTable.tsx'
import type { LeftOutDetails } from '../../data/skillPage.ts'
import { SkillName } from './SkillView.tsx'
import { SourceLink } from './SourceLink.tsx'
import styles from './SkillsPage.module.scss'

export type LeftOutSkillProps = {
  skill: LeftOutDetails
  iconOf: (no: string) => string | undefined
  hrefOf: (no: string) => string
}

/** A skill we left out: why, the source, and the skill the app uses beside it (mock 92). */
export function LeftOutSkill({ skill, iconOf, hrefOf }: LeftOutSkillProps) {
  const { no, name, keys, why, source, used, compared } = skill
  return (
    <>
      <section className={styles.panel} aria-label={name}>
        <SkillName no={no} name={name} keys={keys} icon={iconOf(no)} />
        <ChangeBox
          title="Left out by us"
          facts={[{ label: 'Source', value: <SourceLink source={source} /> }]}
        >
          {why} The automatic reading could not tell. No combo or layout offers it.
        </ChangeBox>
      </section>
      {used && (
        <section className={styles.panel} aria-label="What the app uses in its place">
          <h3>What the app uses in its place</h3>
          <FactTable
            label="What the app uses in its place"
            phone="list"
            columns={[
              { id: 'label', label: 'Value', width: 22, labelHidden: true },
              { id: 'read', label: 'This skill, read automatically', width: 39 },
              { id: 'used', label: 'Used in the app', width: 39 },
            ]}
            rows={compared.map((row, i) => ({
              id: row.label,
              cells: { ...row, used: i === 0 ? <a href={hrefOf(used.no)}>{used.name}</a> : row.used },
            }))}
          />
        </section>
      )}
    </>
  )
}
