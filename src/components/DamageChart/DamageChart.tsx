import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { damagePercent, seconds } from '../../data/format.ts'
import { Popover } from '../Popover/Popover.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import styles from './DamageChart.module.scss'

/** One step with its time and damage, from the DPS method. */
export type ChartStep = {
  number: number
  skill: string
  name: string
  icon?: string
  seconds: number
  damage: number
}

export type DamageChartProps = {
  steps: readonly ChartStep[]
  /** The combo's duration, seconds: the chart's width. */
  duration: number
  /** The play position, seconds: an amber line. */
  time?: number
  /** Index of the step being pressed: an amber bar. */
  current?: number
}

/**
 * One bar per step of a combo: its width is the time the step takes, its
 * height the damage (decision 0013, point 6). The bar under the pointer, or
 * reached with the keys, opens a popover with its damage and time. It reads
 * the figures given; it works out none. Only for a combo with times and
 * damage for every step.
 */
export function DamageChart({ steps, duration, time, current }: DamageChartProps) {
  const [pointed, setPointed] = useState<number>()
  const [focused, setFocused] = useState(0)
  const bars = useRef<(HTMLDivElement | null)[]>([])
  const popoverId = useId()
  const highest = Math.max(...steps.map((step) => step.damage))
  const shownStep = pointed !== undefined ? steps[pointed] : undefined

  function onKeyDown(event: KeyboardEvent) {
    const last = steps.length - 1
    const next = {
      ArrowRight: Math.min(last, focused + 1),
      ArrowLeft: Math.max(0, focused - 1),
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setFocused(next)
    setPointed(next)
    bars.current[next]?.focus()
  }

  // Where the popover goes: over the middle of its bar, kept inside the chart.
  let popoverStyle: CSSProperties = {}
  if (shownStep && pointed !== undefined) {
    const start = steps.slice(0, pointed).reduce((sum, step) => sum + step.seconds, 0)
    const middle = ((start + shownStep.seconds / 2) / duration) * 100
    const shift = middle < 15 ? '0' : middle > 85 ? '-100%' : '-50%'
    popoverStyle = { left: `${middle}%`, transform: `translateX(${shift})` }
  }

  return (
    <figure className={styles.chart}>
      <div className={styles.area}>
        <div
          role="list"
          aria-label="Damage of each step"
          className={styles.bars}
          onKeyDown={onKeyDown}
          onPointerLeave={() => setPointed(undefined)}
        >
          {steps.map((step, i) => (
            <div
              key={step.number}
              ref={(element) => {
                bars.current[i] = element
              }}
              role="listitem"
              tabIndex={i === focused ? 0 : -1}
              aria-label={`Step ${step.number}, ${step.name}: ${damagePercent(step.damage)} damage, takes ${seconds(step.seconds)}`}
              className={`${styles.bar} ${i === current ? styles.current : ''} ${i === pointed ? styles.pointed : ''}`}
              style={{
                width: `${(step.seconds / duration) * 100}%`,
                height: `${(step.damage / highest) * 100}%`,
              }}
              onPointerEnter={() => setPointed(i)}
              onFocus={() => {
                setFocused(i)
                setPointed(i)
              }}
              onBlur={() => setPointed(undefined)}
            />
          ))}
        </div>
        {time !== undefined && (
          <div
            aria-hidden="true"
            className={styles.position}
            style={{ left: `${(Math.min(time, duration) / duration) * 100}%` }}
          />
        )}
        {shownStep && (
          <div className={styles.popover} style={popoverStyle}>
            <Popover
              id={popoverId}
              icon={<SkillIcon code={shownStep.skill} src={shownStep.icon} size="list" />}
              title={shownStep.name}
              lines={[`${damagePercent(shownStep.damage)} damage`, `Takes ${seconds(shownStep.seconds)}`]}
            />
          </div>
        )}
      </div>
      <figcaption className={styles.axis}>
        <span>0 s</span>
        <span>A wide bar takes long, a tall bar hits hard</span>
        <span>{seconds(duration)}</span>
      </figcaption>
    </figure>
  )
}
