import { useEffect, useRef, useState } from 'react'
import { InfoIcon } from '@phosphor-icons/react'
import { CancelList } from '../../components/CancelList/CancelList.tsx'
import { CancelTimeline } from '../../components/CancelTimeline/CancelTimeline.tsx'
import { ChangeBox } from '../../components/ChangeBox/ChangeBox.tsx'
import { FactTable } from '../../components/FactTable/FactTable.tsx'
import { FigureRow } from '../../components/FigureRow/FigureRow.tsx'
import { ListSwitch, type ListSwitchProps } from '../../components/ListSwitch/ListSwitch.tsx'
import { Message } from '../../components/Message/Message.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { SkillIcon } from '../../components/SkillIcon/SkillIcon.tsx'
import { Slider } from '../../components/Slider/Slider.tsx'
import { Tabs } from '../../components/Tabs/Tabs.tsx'
import type { SkillDetails, TimelineRow } from '../../data/skillPage.ts'
import { SourceLink } from './SourceLink.tsx'
import styles from './SkillsPage.module.scss'

export type SkillViewProps = {
  skill: SkillDetails
  iconOf: (no: string) => string | undefined
  hrefOf: (no: string) => string
  /** The attack speed bonus, in percent. */
  speed: number
  onSpeedChange: (speed: number) => void
  onStartChange: (start: string) => void
}

/** The most attack speed the slider gives, in percent. */
const FASTEST = 80

/** Name, icon, keys and number: the top of a skill's first panel. */
export function SkillName({
  no,
  name,
  keys,
  icon,
}: {
  no: string
  name: string
  keys: string
  icon?: string
}) {
  return (
    <div className={styles.name}>
      <SkillIcon code={no} src={icon} size="strip" />
      <div className={styles.nameText}>
        <h2>{name}</h2>
        <p className={styles.quiet}>{keys}</p>
      </div>
    </div>
  )
}

/** One skill (mocks 88 to 91 and 96): its values, its frames, and the three tabs. */
export function SkillView({
  skill,
  iconOf,
  hrefOf,
  speed,
  onSpeedChange,
  onStartChange,
}: SkillViewProps) {
  const { no, name, timeline } = skill
  const [tab, setTab] = useState('into')
  const [pressed, setPressed] = useState<TimelineRow>()
  // Another skill, start or attack speed has other rows: the group ends by itself.
  const group = timeline?.rows.find((row) => row === pressed)
  const details = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!group) return
    // The table and the rows of a phone are both there, one of them hidden.
    const marked = details.current?.querySelectorAll('[data-marked]') ?? []
    const first = [...marked].find((row) => row.getClientRects().length > 0)
    first?.scrollIntoView({ block: 'nearest' })
  }, [group])

  function press(row: TimelineRow) {
    setPressed(row === group ? undefined : row)
    setTab('into')
  }
  return (
    <>
      <section className={styles.panel} aria-label={name}>
        <SkillName no={no} name={name} keys={skill.keys} icon={iconOf(no)} />
        {skill.standsFor.map((gone) => (
          <p key={gone.no} className={styles.standsFor}>
            <InfoIcon weight="bold" aria-hidden />
            <span>
              The app uses this skill in place of <a href={hrefOf(gone.no)}>{gone.name}</a>, which
              is still present in the game files but cannot be used anymore.
            </span>
          </p>
        ))}
        <FigureRow figures={skill.figures} />
        {skill.inconsistent && (
          <Message kind="information" title={skill.inconsistent.title}>
            {skill.inconsistent.text}
          </Message>
        )}
        {skill.changes.map((change) => (
          <ChangeBox
            key={change.title}
            title={change.title}
            facts={[
              { label: 'In the app', value: change.ours, strong: true },
              { label: 'Read automatically', value: change.read },
              { label: 'Source', value: <SourceLink source={change.source} /> },
            ]}
          >
            {change.why}
          </ChangeBox>
        ))}
        {(skill.hits.length > 0 || skill.effects.length > 0) && (
          <div className={skill.hits.length > 0 ? styles.halves : undefined}>
            {skill.hits.length > 0 && (
              <div className={styles.hits}>
                <h3>Hits</h3>
                <FactTable
                  label="Hits"
                  phone="table"
                  columns={[
                    { id: 'no', label: 'Hit', width: 12, look: 'number' },
                    { id: 'damage', label: 'Damage', width: 26, look: 'end' },
                    { id: 'frame', label: 'Lands at frame', width: 30, look: 'end' },
                    { id: 'gives', label: 'Gives', width: 32 },
                  ]}
                  rows={skill.hits.map((hit) => ({ id: String(hit.no), cells: hit }))}
                />
                {skill.added && <p className={styles.note}>Not in the table: {skill.added}.</p>}
                {skill.hitsInDoubt && (
                  <Message kind="information" title="The damage of each hit may be wrong.">
                    The hits of this skill as read do not add up to the damage of the tooltip.
                  </Message>
                )}
              </div>
            )}
            {skill.effects.length > 0 && (
              <div>
                <h3>Effects</h3>
                <ul className={styles.effects}>
                  {skill.effects.map((effect, i) => (
                    <li key={i}>{effect}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        {!timeline && (
          <Message kind="information" title="No frames.">
            The files do not say how long this skill takes or what it cancels into.
          </Message>
        )}
      </section>
      {timeline ? (
        <>
          <section className={styles.panel} aria-label="Frames and cancels">
            <div className={styles.controls}>
              <h3>Frames and cancels</h3>
              <div className={styles.controlFields}>
                <StartField skill={skill} onChange={onStartChange} />
                <Slider
                  label="Attack speed"
                  min={0}
                  max={FASTEST}
                  step={1}
                  value={speed}
                  text={`+${speed}%`}
                  onChange={onSpeedChange}
                />
              </div>
            </div>
            <p className={styles.takes}>
              {skill.takes} <span className={styles.notOnPhone}>{skill.others}</span>
            </p>
            <CancelTimeline timeline={timeline} chosen={group} onPress={press} />
            <p className={styles.note}>
              60 frames are 1 second. A bar starts at the first frame the next skill can start. A
              dashed bar: cancelling there loses hits. Times are estimated: they come from the
              files, not from footage.
            </p>
          </section>
          <section
            ref={details}
            className={`${styles.panel} ${styles.tabs}`}
            aria-label="Details"
          >
            <Tabs
              label="Details of the skill"
              current={tab}
              onChange={setTab}
              tabs={[
                {
                  id: 'into',
                  label: `Cancels into (${skill.into.length})`,
                  short: `Into (${skill.into.length})`,
                  content:
                    skill.into.length > 0 ? (
                      <CancelList
                        direction="into"
                        cancels={skill.into}
                        iconOf={iconOf}
                        group={group}
                        onUsualOrder={() => setPressed(undefined)}
                      />
                    ) : (
                      <p>This start cannot be cancelled into a skill. The next one starts after it has ended.</p>
                    ),
                },
                {
                  id: 'from',
                  label: `Cancels from (${skill.fromSkills})`,
                  short: `From (${skill.fromSkills})`,
                  content:
                    skill.from.length > 0 ? (
                      <>
                        <p>
                          Every skill that can be cancelled into {name}. The frame counts from the
                          start of that skill. "Gives" is the start of {name} you get.
                        </p>
                        <CancelList direction="from" cancels={skill.from} iconOf={iconOf} />
                      </>
                    ) : (
                      <p>No skill can be cancelled into this one. It starts after the skill before has ended.</p>
                    ),
                },
                {
                  id: 'pieces',
                  label: 'Pieces and buffs',
                  short: 'Pieces, buffs',
                  content: (
                    <div className={styles.parts}>
                      <Pieces skill={skill} />
                      <Values skill={skill} />
                    </div>
                  ),
                },
              ]}
            />
          </section>
        </>
      ) : (
        <section className={`${styles.panel} ${styles.parts}`} aria-label="Buffs and other values">
          <Values skill={skill} />
        </section>
      )}
    </>
  )
}

/** Which start is shown: a switch, a select for more than three, nothing for one. */
function StartField({ skill, onChange }: { skill: SkillDetails; onChange: (id: string) => void }) {
  const { starts, start } = skill
  if (starts.length < 2) return null
  if (starts.length <= 3) {
    return (
      <ListSwitch
        label="Start"
        options={starts as unknown as ListSwitchProps['options']}
        value={start}
        onChange={onChange}
      />
    )
  }
  return (
    <SelectField
      label="Start"
      beside
      options={starts.map(({ id, label, frames }) => ({
        value: id,
        label: `${label}, ${frames} frames`,
      }))}
      value={start}
      onChange={onChange}
    />
  )
}

function Pieces({ skill }: { skill: SkillDetails }) {
  return (
    <div>
      <h3>Pieces</h3>
      <p>
        A skill is a chain of animation pieces. The animation has 30 frames a second; "Begins at"
        and "Lasts" count 60 a second, after the speed.
      </p>
      {skill.pieces.map(({ id, title, rows }) => (
        <div key={id} className={styles.start}>
          <h4>{title}</h4>
          <FactTable
            label={`Pieces, ${title}`}
            phone="list"
            columns={[
              { id: 'no', label: 'Piece', width: 8, look: 'number' },
              { id: 'animation', label: 'Animation frames', width: 16, look: 'number' },
              { id: 'speed', label: 'Speed', width: 9, look: 'number' },
              { id: 'changes', label: 'Speed changes', width: 21 },
              { id: 'hits', label: 'Hits at', width: 12 },
              { id: 'attackSpeed', label: 'Attack speed', width: 13 },
              { id: 'begins', label: 'Begins at', width: 11, look: 'end' },
              { id: 'lasts', label: 'Lasts', width: 10, look: 'end' },
            ]}
            rows={rows.map((row) => ({ id: String(row.no), cells: row }))}
          />
        </div>
      ))}
    </div>
  )
}

function Values({ skill }: { skill: SkillDetails }) {
  return (
    <>
      {skill.buffs.length > 0 && (
        <div>
          <h3>Buffs and debuffs</h3>
          <p>Of two buffs in one stacking group, the higher level stays.</p>
          <FactTable
            label="Buffs and debuffs"
            phone="list"
            columns={[
              { id: 'what', label: 'What it gives', width: 30 },
              { id: 'to', label: 'To', width: 20 },
              { id: 'when', label: 'When', width: 20 },
              { id: 'lasts', label: 'Lasts', width: 12 },
              { id: 'group', label: 'Stacking group', width: 18 },
            ]}
            rows={skill.buffs.map((buff, i) => ({ id: String(i), cells: buff }))}
          />
        </div>
      )}
      <div>
        <h3>Other values</h3>
        <FactTable
          label="Other values"
          phone="list"
          columns={[
            { id: 'label', label: 'Value', width: 30 },
            { id: 'value', label: 'In the files', width: 70 },
          ]}
          rows={skill.facts.map((fact) => ({ id: fact.label, cells: fact }))}
        />
      </div>
    </>
  )
}
