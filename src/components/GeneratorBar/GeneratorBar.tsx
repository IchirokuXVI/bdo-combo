import { InfoIcon } from '@phosphor-icons/react'
import { useRef, type ReactNode } from 'react'
import type { Style } from '../../data/comboSearch.ts'
import type { EndKind, EndSetting, StartFrom } from '../../data/generatorKept.ts'
import { STYLES, type Said } from '../../data/generatorView.ts'
import { Button } from '../Button/Button.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import { TextField } from '../TextField/TextField.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'
import styles from './GeneratorBar.module.scss'

/** What the bar sets. */
export type GeneratorChoices = {
  style: Style
  start: StartFrom
  end: EndSetting
  /** Loops are made: only after a time, that of their longest pass. */
  loop: boolean
  /** Cancels before the first hit. Low APM never uses them, and shows the switch off. */
  noHits: boolean
}

export type GeneratorBarProps = {
  /** The choices as they count now: a way that cannot be used is never among them. */
  value: GeneratorChoices
  onChange: (value: GeneratorChoices) => void
  /** The combo in the builder: "10 skills, 3.84 s", or why it cannot be the start. */
  builder: { text: string } | { unavailable: string }
  /** The line under "End the combo". */
  endHelp: string
  /** Why a way to end cannot be used. */
  endReasons: Partial<Record<EndKind, string>>
  /** The names of the monsters of the zone, "Whole pack" first where they come in one. */
  monsters: readonly string[]
  /** "2 excluded, 1 of 3 picked". */
  skills: string
  onSkills: () => void
  /** What is said beside "Generate combo". */
  said: Said
  /** From 0 to 1 while a search runs. */
  share?: number
  /** The whole bar cannot be used; `said` tells why. */
  off?: boolean
  /** None while there is something to set first. */
  onGenerate?: () => void
  onCancel: () => void
  /** Goes to the combos, on a phone. None while there are none. */
  onSee?: () => void
  /** What `onSee` goes to. */
  found?: 'combos' | 'loops'
}

const STARTS: Record<StartFrom, string> = {
  nothing: 'Nothing',
  builder: 'Combo in the builder',
}
const ENDS: readonly { value: EndKind; label: string }[] = [
  { value: 'time', label: 'After a time' },
  { value: 'damage', label: 'At a total damage' },
  { value: 'monster', label: 'When a monster dies' },
]

/**
 * The settings of the combo generator, "Generate combo", and the one place
 * where the tab says something (mocks 147 to 151, 153, 163 to 165 and 169 to 173). It has one height
 * whatever is chosen or said, so the combos under it stay in place.
 */
export function GeneratorBar({
  value,
  onChange,
  builder,
  endHelp,
  endReasons,
  monsters,
  skills,
  onSkills,
  said,
  share,
  off = false,
  onGenerate,
  onCancel,
  onSee,
  found = 'combos',
}: GeneratorBarProps) {
  const { style, start, end, loop, noHits } = value
  const lowApm = style === 'low-apm'
  const working = share !== undefined
  const messageRef = useRef<HTMLDivElement>(null)
  /** The pressed button goes away: the focus stays here, not at the top of the page. */
  const act = (does: () => void) => () => {
    messageRef.current?.focus({ preventScroll: true })
    does()
  }
  const changeEnd = (next: Partial<EndSetting>) => onChange({ ...value, end: { ...end, ...next } })
  const percent = Math.round((share ?? 0) * 100)

  return (
    <section aria-label="Settings of the generator" className={styles.panel}>
      <div className={styles.settings}>
        <Setting help={off ? '' : STYLES.find((one) => one.value === style)!.help}>
          <SelectField
            fill
            label="Style"
            options={STYLES}
            value={style}
            disabled={off}
            onChange={(next) => onChange({ ...value, style: next as Style })}
          />
        </Setting>
        <Setting
          help={
            off
              ? ''
              : start === 'builder' && 'text' in builder
                ? `${builder.text}. They stay as they are.`
                : 'A new combo from its first skill.'
          }
        >
          <SelectField
            fill
            label="Start from"
            options={[
              { value: 'nothing', label: STARTS.nothing },
              {
                value: 'builder',
                label: STARTS.builder,
                unavailable: 'unavailable' in builder ? builder.unavailable : undefined,
              },
            ]}
            value={start}
            disabled={off}
            onChange={(next) => onChange({ ...value, start: next as StartFrom })}
          />
        </Setting>
        <Setting help={off ? '' : endHelp} long>
          <div className={styles.end}>
            <SelectField
              fill
              label="End the combo"
              options={ENDS.map((one) => ({ ...one, unavailable: endReasons[one.value] }))}
              value={end.kind}
              disabled={off}
              onChange={(kind) => changeEnd({ kind: kind as EndKind })}
            />
            {end.kind === 'monster' ? (
              <SelectField
                fill
                dots
                labelHidden
                label="Monster"
                options={monsters.map((name) => ({ value: name, label: name }))}
                value={end.monster}
                disabled={off}
                onChange={(monster) => changeEnd({ monster })}
              />
            ) : end.kind === 'damage' ? (
              <TextField
                labelHidden
                label="Total damage"
                value={end.damage}
                disabled={off}
                onChange={(damage) => changeEnd({ damage })}
              />
            ) : (
              <TextField
                labelHidden
                label="Seconds"
                unit="s"
                value={loop ? end.pass : end.seconds}
                disabled={off}
                onChange={(typed) => changeEnd(loop ? { pass: typed } : { seconds: typed })}
              />
            )}
          </div>
        </Setting>
        <Setting help={off ? '' : skills}>
          <span className={styles.label} aria-hidden="true">
            Skills
          </span>
          {off ? (
            <Button kind="unavailable">Choose skills</Button>
          ) : (
            <Button kind="other" onClick={onSkills}>
              Choose skills
            </Button>
          )}
        </Setting>
      </div>
      <div className={styles.switches}>
        <Toggle
          label="Loop"
          help={off ? undefined : 'The last skill leads back into the first.'}
          checked={loop}
          unavailable={off}
          onChange={(next) => onChange({ ...value, loop: next })}
        />
        <Toggle
          label="Cancels before the first hit"
          help={
            off
              ? undefined
              : lowApm
                ? 'Low APM never uses them.'
                : 'Uses a skill only for its buff and leaves it at once. Hard to time in the game.'
          }
          checked={noHits && !lowApm}
          unavailable={off || lowApm}
          onChange={(next) => onChange({ ...value, noHits: next })}
        />
      </div>
      <div className={styles.row}>
        <div ref={messageRef} tabIndex={-1} className={styles.message}>
          {said.kind === 'info' && !working && (
            <InfoIcon className={styles.icon} weight="bold" aria-hidden />
          )}
          <div className={styles.text}>
            <span role="status">
              {working ? (
                <strong>Looking for combos.</strong>
              ) : (
                <>
                  {said.what && <strong>{said.what}</strong>}{' '}
                  <span className={said.kind === 'quiet' ? styles.quiet : undefined}>{said.text}</span>
                </>
              )}
            </span>
            {working && (
              <>
                {/* Not in the status: it would be read out at every step. */}
                <span className={styles.quiet} aria-hidden="true">
                  {' '}
                  {percent}%
                </span>
                <div
                  role="progressbar"
                  aria-label="Looking for combos"
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className={styles.progress}
                >
                  <div style={{ width: `${percent}%` }} />
                </div>
              </>
            )}
          </div>
          {working && (
            <Button kind="other" onClick={act(onCancel)}>
              Cancel
            </Button>
          )}
        </div>
        <div className={styles.generate}>
          {off || working || !onGenerate ? (
            <Button kind="unavailable">Generate combo</Button>
          ) : (
            <Button kind="main" onClick={act(onGenerate)}>
              Generate combo
            </Button>
          )}
        </div>
        {onSee && !working && (
          <div className={styles.see}>
            <Button kind="other" onClick={onSee}>
              See the {found}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

/** A setting with the room of its help text, whatever it says. */
function Setting({ help, long, children }: { help: string; long?: boolean; children: ReactNode }) {
  return (
    <div className={styles.setting}>
      {children}
      <p className={long ? `${styles.help} ${styles.long}` : styles.help}>{help}</p>
    </div>
  )
}
