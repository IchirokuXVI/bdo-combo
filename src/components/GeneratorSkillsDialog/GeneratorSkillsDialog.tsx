import { LockSimpleIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import type { ChoiceGroup, ExcludableSkill } from '../../data/generatorView.ts'
import { typedNumber } from '../../data/parameters.ts'
import { Button } from '../Button/Button.tsx'
import { ListSwitch } from '../ListSwitch/ListSwitch.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import { WideDialog } from '../WideDialog/WideDialog.tsx'
import styles from './GeneratorSkillsDialog.module.scss'

export type GeneratorSkillsDialogProps = {
  /** "Wizard, Succession". */
  of: string
  /** The skills of which only one can be learned. */
  groups: readonly ChoiceGroup[]
  /** How many choices have a pick. */
  picked: number
  /** Picks a skill, or takes its pick back. */
  onPick: (code: string) => void
  onClearPicks: () => void
  /** Every skill a combo can use, by name. */
  skills: readonly ExcludableSkill[]
  /** Whether skills with a long cooldown are excluded, and from how many seconds. */
  cooldown: { on: boolean; seconds: number }
  onCooldown: (cooldown: { on: boolean; seconds: number }) => void
  /** Excludes a skill, or takes it out of the excluded ones. */
  onExclude: (code: string, excluded: boolean) => void
  onClose: () => void
}

const ORDER = { excluded: 0, locked: 1, used: 2 }

/**
 * Which skills the generator and the suggestions may use (mocks 154, 156 and
 * 157): left, one to learn of each that exclude each other; right, the
 * excluded ones. On a phone it is the whole screen, one side at a time.
 */
export function GeneratorSkillsDialog({
  of,
  groups,
  picked,
  onPick,
  onClearPicks,
  skills,
  cooldown,
  onCooldown,
  onExclude,
  onClose,
}: GeneratorSkillsDialogProps) {
  const [side, setSide] = useState('learn')
  const [search, setSearch] = useState('')
  const [typed, setTyped] = useState(String(cooldown.seconds))
  // Those excluded when the window opens are first; none moves while it is open.
  const [order] = useState(() =>
    new Map(
      [...skills]
        .sort((a, b) => ORDER[a.state] - ORDER[b.state])
        .map(({ code }, place) => [code, place]),
    ),
  )
  const choices = groups.reduce((sum, group) => sum + group.choices.length, 0)
  const out = skills.filter(({ state }) => state !== 'used').length
  const wanted = search.trim().toLowerCase()
  const shown = skills
    .filter(({ name }) => name.toLowerCase().includes(wanted))
    .sort((a, b) => (order.get(a.code) ?? 0) - (order.get(b.code) ?? 0))

  return (
    <WideDialog tall title="Skills of the generator" details={of} onClose={onClose}>
      <div className={styles.body} data-side={side}>
        <div className={styles.switch}>
          <ListSwitch
            label="Show"
            options={[
              { id: 'learn', label: `Learn (${picked} of ${choices})` },
              { id: 'excluded', label: `Excluded (${out})` },
            ]}
            value={side}
            onChange={setSide}
          />
        </div>
        <section aria-labelledby="generator-learn" className={`${styles.side} ${styles.learn}`}>
          <div className={styles.top}>
            <h3 id="generator-learn" className={styles.heading}>
              Learn one of each
            </h3>
            <span className={picked === 0 ? styles.hidden : undefined}>
              <Button kind="minor" onClick={onClearPicks}>
                Clear picks
              </Button>
            </span>
          </div>
          <p className={styles.note}>
            <span className={styles.count}>
              {picked} of {choices} picked.{' '}
            </span>
            For the others the search finds the best skill. Your picks count in the Combo tab too.
          </p>
          <div className={styles.scroll} role="region" aria-label="Skills to learn" tabIndex={0}>
            {groups.map((group) => (
              <section key={group.title} aria-label={group.title}>
                <h4 className={styles.group}>
                  {group.title} <span>{group.note}</span>
                </h4>
                <ul className={styles.choices}>
                  {group.choices.map((choice) => (
                    <li key={choice[0].code} className={styles.choice}>
                      {choice.map((skill) => (
                        <button
                          key={skill.code}
                          type="button"
                          aria-pressed={skill.state === 'picked'}
                          className={`${styles.row} ${skill.state === 'not learned' ? styles.notLearned : ''}`}
                          onClick={() => onPick(skill.code)}
                        >
                          <span className={styles.radio} aria-hidden="true" />
                          <Skill {...skill} />
                        </button>
                      ))}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
        <section aria-labelledby="generator-excluded" className={`${styles.side} ${styles.excluded}`}>
          <div className={styles.top}>
            <h3 id="generator-excluded" className={styles.heading}>
              Excluded
            </h3>
          </div>
          <p className={styles.note}>
            {out} of {skills.length} skills. No combo or suggestion uses them.
          </p>
          <div className={`${styles.row} ${styles.cooldown} ${cooldown.on ? styles.on : ''}`}>
            <label className={styles.tick}>
              <input
                type="checkbox"
                className={styles.box}
                checked={cooldown.on}
                aria-label={`Exclude skills with a cooldown of ${cooldown.seconds} s or more`}
                onChange={(event) => onCooldown({ ...cooldown, on: event.target.checked })}
              />
              <span aria-hidden="true">Cooldown of</span>
            </label>
            <span className={styles.seconds}>
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                aria-label="Seconds of cooldown"
                value={typed}
                onChange={(event) => {
                  setTyped(event.target.value)
                  const value = typedNumber(event.target.value)
                  if (value !== undefined && value > 0) onCooldown({ ...cooldown, seconds: value })
                }}
                // A text that is no number goes back to the seconds that count.
                onBlur={() => setTyped(String(cooldown.seconds))}
              />
              <span aria-hidden="true">s</span>
            </span>
            <span>or more</span>
          </div>
          <label className={styles.search}>
            <MagnifyingGlassIcon className={styles.glass} weight="bold" aria-hidden />
            <input
              type="text"
              aria-label="Search skills"
              placeholder="Search skills"
              autoComplete="off"
              spellCheck={false}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <div className={styles.scroll} role="region" aria-label="Excluded skills" tabIndex={0}>
            {shown.length === 0 && (
              <p role="status" className={styles.none}>
                None has that name.
              </p>
            )}
            <ul className={styles.skills}>
              {shown.map((skill) => (
                <li key={skill.code}>
                  {skill.state === 'locked' ? (
                    <div className={`${styles.row} ${styles.locked}`}>
                      <LockSimpleIcon className={styles.lock} weight="bold" aria-hidden />
                      <Skill {...skill} />
                    </div>
                  ) : (
                    <label className={`${styles.row} ${skill.state === 'excluded' ? styles.on : ''}`}>
                      <input
                        type="checkbox"
                        className={styles.box}
                        checked={skill.state === 'excluded'}
                        onChange={(event) => onExclude(skill.code, event.target.checked)}
                      />
                      <Skill {...skill} />
                    </label>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </WideDialog>
  )
}

function Skill({ code, src, name, line }: { code: string; src?: string; name: string; line: string }) {
  return (
    <>
      <span className={styles.icon}>
        <SkillIcon code={code} src={src} size="fill" />
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>{' '}
        <span className={styles.line}>{line}</span>
      </span>
    </>
  )
}
