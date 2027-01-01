import type { ReactNode } from 'react'
import { BuffTickRow } from '../BuffTicks/BuffTicks.tsx'
import { SelectField, type SelectOption } from '../SelectField/SelectField.tsx'
import styles from './AddOnRows.module.scss'

/** A skill that takes add-ons, for the list of a row. */
export type AddOnSkillOption = {
  /** The planner's skill number. */
  no: number
  name: string
  tier: 1 | 2 | 3
  /**
   * A `SkillIcon` with the size `fill`, shown before the field (44 px) and
   * in the list (32 px).
   */
  icon?: ReactNode
  /** In the group "In this combo", else "Not in this combo". Left out with no combo: one list. */
  inCombo?: boolean
}

/** An add-on that can be picked, such as "Critical hit damage +5%". */
export type AddOnOption = {
  kind: string
  label: string
  /** How long it is up on a skill of tier 1, 2 and 3: shown as ", 7 s" for the row's skill. */
  seconds: readonly [number, number, number]
}

/** One of the six rows: a skill and up to two different add-ons (decision 0059, point 1). */
export type AddOnRow = {
  skill?: number
  /** Kinds, at most two; the first field shows the first. */
  addOns: readonly string[]
  /**
   * What the row adds to the damage per second, such as "+2.4%". Left out:
   * nothing is shown. The row says "Not in this combo" by itself when its
   * skill's `inCombo` is `false`.
   */
  adds?: string
}

export type AddOnRowsProps = {
  /** Six rows. */
  rows: readonly AddOnRow[]
  skills: readonly AddOnSkillOption[]
  addOns: readonly AddOnOption[]
  /**
   * Called with the row's place, from 0, and the row as it is after the
   * change, without `adds`. "Pick a skill" chosen again empties the row.
   */
  onChange: (index: number, row: AddOnRow) => void
  /** "Always on": one tick for each add-on, with what it adds. */
  alwaysOn: readonly { kind: string; label: string; ticked: boolean; adds?: string }[]
  onAlwaysOn: (kind: string, ticked: boolean) => void
}

const NO_SKILL = ''
const NO_ADD_ON = ''
const NOT_AVAILABLE = 'not available'

function Row({
  row,
  index,
  rows,
  skills,
  addOns,
  onChange,
}: Pick<AddOnRowsProps, 'rows' | 'skills' | 'addOns' | 'onChange'> & {
  row: AddOnRow
  index: number
}) {
  const skill = skills.find((one) => one.no === row.skill)
  const elsewhere = rows.flatMap((other, at) =>
    at !== index && other.skill !== undefined ? [other.skill] : [],
  )

  const skillOption = (one: AddOnSkillOption): SelectOption => ({
    value: String(one.no),
    label: `${one.name}, tier ${one.tier}`,
    picture: <span className={styles.listIcon}>{one.icon}</span>,
    unavailable: elsewhere.includes(one.no) ? NOT_AVAILABLE : undefined,
  })
  const inGroup = (group: string, inCombo: boolean) => ({
    group,
    options: skills.filter((one) => one.inCombo === inCombo).map(skillOption),
  })
  const groups = [
    ...skills.filter((one) => one.inCombo === undefined).map(skillOption),
    ...[inGroup('In this combo', true), inGroup('Not in this combo', false)].filter(
      ({ options }) => options.length > 0,
    ),
  ]

  /** The options of one of the two add-on fields: the other field's add-on cannot be picked again. */
  const addOnOptions = (other: string | undefined): SelectOption[] => [
    { value: NO_ADD_ON, label: 'No add-on' },
    ...addOns.map((one) => ({
      value: one.kind,
      label: skill ? `${one.label}, ${one.seconds[skill.tier - 1]} s` : one.label,
      unavailable: one.kind === other ? NOT_AVAILABLE : undefined,
    })),
  ]

  function pickAddOn(field: 0 | 1, kind: string) {
    const picked: (string | undefined)[] = [row.addOns[0], row.addOns[1]]
    picked[field] = kind === NO_ADD_ON ? undefined : kind
    onChange(index, {
      skill: row.skill,
      addOns: picked.filter((one) => one !== undefined),
    })
  }

  const place = index + 1
  return (
    <div className={styles.row}>
      <div className={styles.skill}>
        <span className={skill?.icon ? styles.icon : `${styles.icon} ${styles.noIcon}`}>
          {skill?.icon}
        </span>
        <div className={styles.field}>
          <SelectField
            label={`Skill ${place}`}
            labelHidden
            fill
            dots
            listAcross
            accent={skill !== undefined}
            options={[
              {
                value: NO_SKILL,
                label: 'Pick a skill',
                picture: <span className={styles.listIcon} />,
              },
              ...groups,
            ]}
            value={skill ? String(skill.no) : NO_SKILL}
            onChange={(value) =>
              onChange(
                index,
                value === NO_SKILL ? { addOns: [] } : { skill: Number(value), addOns: row.addOns },
              )
            }
          />
        </div>
        <span className={styles.adds}>
          {skill?.inCombo === false && <span className={styles.outside}>Not in this combo</span>}
          {skill?.inCombo && row.adds !== undefined && (
            <span
              className={
                Number.parseFloat(row.adds) === 0 ? `${styles.figure} ${styles.nothing}` : styles.figure
              }
            >
              {row.adds}
            </span>
          )}
        </span>
      </div>
      <div className={styles.addOns}>
        {([0, 1] as const).map((field) => {
          const kind = skill ? row.addOns[field] : undefined
          return (
            <SelectField
              key={field}
              label={`Skill ${place}, add-on ${field + 1}`}
              labelHidden
              fill
              dots
              accent={kind !== undefined}
              disabled={!skill}
              options={addOnOptions(row.addOns[1 - field])}
              value={kind ?? NO_ADD_ON}
              onChange={(value) => pickAddOn(field, value)}
            />
          )
        })}
      </div>
    </div>
  )
}

/**
 * "Skill add-ons" of the Stats dialog (mocks 98 and 103): six rows, each
 * a skill and two different add-ons, with what the row adds to the damage
 * per second, then the ticks of "Always on". A skill picked in another row,
 * and the add-on of the row's other field, are "not available". The add-on
 * fields are not available until the row has a skill. It holds nothing: the
 * page keeps the rows and works out the figures.
 */
export function AddOnRows({
  rows,
  skills,
  addOns,
  onChange,
  alwaysOn,
  onAlwaysOn,
}: AddOnRowsProps) {
  return (
    <div>
      {rows.map((row, index) => (
        <Row
          // The rows have fixed places.
          key={index}
          row={row}
          index={index}
          rows={rows}
          skills={skills}
          addOns={addOns}
          onChange={onChange}
        />
      ))}
      <fieldset className={styles.always}>
        <legend className={styles.legend}>
          <span className={styles.title}>Always on</span>
          <span className={styles.help}>
            Tick an add-on to keep it on all the time, even when the combo drops it.
          </span>
        </legend>
        <div className={styles.ticks}>
          {alwaysOn.map((one) => (
            <BuffTickRow
              key={one.kind}
              label={one.label}
              ticked={one.ticked}
              adds={one.adds}
              onTick={(ticked) => onAlwaysOn(one.kind, ticked)}
            />
          ))}
        </div>
      </fieldset>
    </div>
  )
}
