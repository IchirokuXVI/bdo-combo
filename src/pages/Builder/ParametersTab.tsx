import { useDeferredValue, useId, useMemo, type ReactNode } from 'react'
import { AddOnRows } from '../../components/AddOnRows/AddOnRows.tsx'
import { BuffTicks } from '../../components/BuffTicks/BuffTicks.tsx'
import { FactTable } from '../../components/FactTable/FactTable.tsx'
import { LevelPicker } from '../../components/LevelPicker/LevelPicker.tsx'
import { Message } from '../../components/Message/Message.tsx'
import { MonsterField } from '../../components/MonsterField/MonsterField.tsx'
import { StatRows } from '../../components/StatRows/StatRows.tsx'
import type { BuilderOptions, ScoredClass } from '../../data/comboFigures.ts'
import type { ComboInput, MethodData } from '../../data/dpsMethod.ts'
import { untickAll, type Parameters } from '../../data/parameters.ts'
import {
  ADD_ON_OPTIONS,
  addOnRowsShown,
  addOnsHeading,
  addOnSkills,
  alwaysOnTicks,
  buffGroups,
  comboAdds,
  LEVELS_NOTE,
  levelNote,
  MONSTER_ZONES,
  monsterLine,
  monsterPlaceholder,
  monsterValue,
  passiveRows,
  statGroups,
  ticksOn,
  withAddOnRow,
  withAlwaysOn,
  withMonster,
  withTick,
  withTyped,
  type ViewCombo,
} from '../../data/parametersView.ts'
import styles from './ParametersTab.module.scss'

/** The combo in the builder, for what each tick and add-on adds to its damage a second. */
export type TabCombo = {
  input: ComboInput
  data: MethodData
  /** "Buff damage bonus", the effects already up and those set as always on, as the Combo tab has them. */
  extra?: BuilderOptions
}

export type ParametersTabProps = {
  /** What the user set. The page keeps it: stories pass it from outside, never from the browser's storage. */
  parameters: Parameters
  /** Called with the parameters as they are after each change. */
  onChange: (parameters: Parameters) => void
  /**
   * The class and spec of the combo in the builder: it gives the class buff
   * its name, the passives and the skills with add-ons (plan default 3).
   */
  of: ScoredClass
  /**
   * The combo in the builder. None for an empty builder, or a class with no
   * figures: what each tick and add-on adds is then left empty, not +0.0%.
   */
  combo?: TabCombo
  /** A `SkillIcon` for a skill that takes add-ons, by the planner's skill number; none when the app has no icon. */
  icon?: (no: number) => ReactNode
}

const PASSIVE_COLUMNS = [
  { id: 'name', label: 'Passive', width: 30 },
  { id: 'gives', label: 'Gives', width: 30 },
  { id: 'when', label: 'When', width: 40 },
]

/**
 * The Parameters tab of the combo builder (mocks 98 to 103 and 183 to 185): the monster,
 * the user's stats, the class passives, skill add-ons, and equipment and
 * buffs. One set for every combo; the panel with the figures is the page's.
 *
 * It keeps nothing: every change calls `onChange` with the whole parameters.
 * What each tick and add-on adds takes some fifty scores of the combo, so
 * those figures follow a moment after a change and typing never waits for
 * them.
 */
export function ParametersTab({ parameters, onChange, of, combo, icon }: ParametersTabProps) {
  const id = useId()
  const { folder, skills } = of
  const scored = useMemo(() => ({ folder, skills }), [folder, skills])

  // The combo by what it is, not by the object the page happens to pass: a
  // page that makes a new one at each render costs no new figures.
  const { seq, kind, source } = combo?.input ?? {}
  const data = combo?.data
  const extraKey = JSON.stringify(combo?.extra ?? null)
  const built = useMemo((): ViewCombo | undefined => {
    if (!data || seq === undefined || kind === undefined || source === undefined) return undefined
    const extra = JSON.parse(extraKey) as BuilderOptions | null
    return { input: { seq, kind, source }, data, extra: extra ?? undefined }
  }, [data, seq, kind, source, extraKey])

  // While the user types, the figures at the ends of the rows are those of a moment ago.
  const later = useDeferredValue(parameters)
  const adds = useMemo(() => comboAdds(later, scored, built), [later, scored, built])
  const addOnSkillOptions = useMemo(() => addOnSkills(scored, built, icon), [scored, built, icon])

  const passives = passiveRows(parameters, folder)

  return (
    <div className={styles.tab}>
      <div className={styles.column}>
        <section aria-labelledby={`${id}monster`} className={styles.panel}>
          <h2 id={`${id}monster`} className={`${styles.heading} ${styles.monster}`}>
            Monster
          </h2>
          <MonsterField
            zones={MONSTER_ZONES}
            value={monsterValue(parameters)}
            onChange={(monster) => onChange(withMonster(parameters, monster))}
            line={monsterLine(parameters)}
            placeholder={monsterPlaceholder()}
          />
        </section>

        <section aria-labelledby={`${id}stats`} className={styles.panel}>
          <h2 id={`${id}stats`} className={styles.heading}>
            Your stats
          </h2>
          <p className={styles.help}>
            Leave a stat empty and it comes from your class passives and the gear you tick, shown
            in grey. A number you type replaces both: copy it from the game's stats window while
            no buffs are on.
          </p>
          <div className={styles.warning}>
            <Message kind="problem" title="Type your total AP against monsters.">
              Not the AP shown on your character, which is much lower.
            </Message>
          </div>
          <LevelPicker
            label="Attack speed level"
            note={levelNote('attack_speed', parameters.attackSpeedLevel)}
            value={parameters.attackSpeedLevel}
            onChange={(attackSpeedLevel) => onChange({ ...parameters, attackSpeedLevel })}
          />
          <LevelPicker
            label="Critical hit rate level"
            note={levelNote('crit_rate', parameters.critRateLevel)}
            value={parameters.critRateLevel}
            onChange={(critRateLevel) => onChange({ ...parameters, critRateLevel })}
          />
          <StatRows
            label="Your stats"
            groups={statGroups(parameters, folder)}
            onChange={(stat, text) => onChange(withTyped(parameters, stat, text))}
          />
          <h3 className={styles.title}>Class passives</h3>
          <p className={styles.quiet}>
            They cannot be turned off. A stat you type already has them.
          </p>
          <div className={styles.passives}>
            <FactTable
              label="Class passives"
              phone="list"
              columns={PASSIVE_COLUMNS}
              rows={passives.map(({ id: passive, name, gives, when }) => ({
                id: passive,
                cells: { name, gives, when },
              }))}
            />
          </div>
        </section>

        <section aria-labelledby={`${id}addons`} className={styles.panel}>
          <h2 id={`${id}addons`} className={styles.heading}>
            Skill add-ons <span className={styles.count}>{addOnsHeading(parameters, folder)}</span>
          </h2>
          <p className={`${styles.help} ${styles.beforeRows}`}>
            Pick up to six skills and two add-ons for each. Only add-ons that affect the combo's
            damage are listed. An add-on counts while it is up, once the combo uses its skill. A
            higher tier keeps it up for longer.
          </p>
          <AddOnRows
            rows={addOnRowsShown(parameters, folder, adds)}
            skills={addOnSkillOptions}
            addOns={ADD_ON_OPTIONS}
            onChange={(index, row) => onChange(withAddOnRow(parameters, folder, index, row))}
            alwaysOn={alwaysOnTicks(parameters, adds)}
            onAlwaysOn={(addOn, ticked) => onChange(withAlwaysOn(parameters, addOn, ticked))}
          />
        </section>
      </div>

      <div className={styles.wide}>
        <section aria-labelledby={`${id}buffs`} className={styles.panel}>
          <BuffTicks
            groups={buffGroups(parameters, folder, adds)}
            onTick={(tick, ticked) => onChange(withTick(parameters, tick, ticked))}
            onUntickAll={() => onChange(untickAll(parameters))}
            note={LEVELS_NOTE}
            heading={
              <h2 id={`${id}buffs`} className={styles.heading}>
                Equipment and buffs{' '}
                <span className={styles.count}>({ticksOn(parameters, folder)} on)</span>
              </h2>
            }
          >
            <p className={styles.help}>
              Tick what you have. The figure at the end of a row is what it adds to the damage per
              second. Gear and crystals show no AP, because your total AP already has it. "In yours"
              means a stat you typed already has it.
            </p>
          </BuffTicks>
        </section>
      </div>
    </div>
  )
}
