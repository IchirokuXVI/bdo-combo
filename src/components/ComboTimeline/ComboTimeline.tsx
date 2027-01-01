import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import {
  closestText,
  lengthText,
  momentText,
  type ComboTimelineData,
  type Span,
  type StepEnd,
  type Fact,
  type TimelineStep,
  type TimeUnit,
} from '../../data/comboTimeline.ts'
import { damagePercent, wholeNumber } from '../../data/format.ts'
import { Button } from '../Button/Button.tsx'
import { ListSwitch } from '../ListSwitch/ListSwitch.tsx'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import { Stepper } from '../Stepper/Stepper.tsx'
import { Toggle } from '../Toggle/Toggle.tsx'
import styles from './ComboTimeline.module.scss'

export type ComboTimelineProps = {
  /** From `comboTimeline`. None while no skill of the combo has a time. */
  timeline?: ComboTimelineData
  /** The selected step of the combo, from 0. With none, the first one is shown. */
  selected?: number
  /** Called with the step the user presses, here or with Prev. step and Next step. */
  onSelect: (at: number) => void
  /**
   * Called when the user lets go of a skill dragged to another length, or
   * presses an arrow key on it: the step, and its new end. Without it no
   * skill can be dragged.
   */
  onHits?: (at: number, end: StepEnd) => void
  /**
   * Called while a skill is dragged, for the `timeline` to show the combo with
   * that length, and with nothing when the drag ends.
   */
  onTry?: (tried?: { at: number; end: StepEnd }) => void
}

/** A skill being dragged to another length. What it started with stays: the timeline changes meanwhile. */
type Drag = {
  at: number
  pointerId: number
  /** Where the pointer went down, px. */
  x: number
  perSecond: number
  axis: number
  start: number
  first: StepEnd
  ends: readonly StepEnd[]
  /** The end it has now. */
  end: StepEnd
  /** No room for its text at the right of its end, in the part in view. */
  flip: boolean
  /** The pointer went far enough: a press that moves less only selects. */
  moving: boolean
}

/** The end a step has now. */
const endOf = ({ ends, hits }: TimelineStep) => ends?.find((end) => end.hits === hits.length)

const onPhone = () => window.matchMedia('(max-width: 767px)').matches

/** Zoom, percent: 100 fits the whole combo. */
const ZOOM = { min: 100, max: 600, step: 100, phone: 300 }
/** Two icons of 24 px closer than this would touch: the second goes in the upper row. */
const ICON_ROOM = 27
/** The narrowest bar its number fits in. */
const NUMBER_ROOM = 14
/** The narrowest bar the marks of a skill that can be dragged fit in, beside its number. */
const GRIP_ROOM = 30
/** The room the text of a skill being dragged needs: "10 of 12 hits, 1.20 s". */
const DRAG_TEXT_ROOM = 150
/** How far the pointer goes before a press is a drag, px. */
const DRAG_DISTANCE = 4
/** The narrowest stretch its attack speed fits over. */
const SPEED_ROOM = 40
/** Seconds between two marks of the axis, and the room their text needs. */
const TICKS = [0.5, 1, 2, 5, 10, 20, 60]
const TICK_ROOM = 56
/** What a character of the axis' text takes at most, and the space around it. */
const LETTER = 7
const END_ROOM = 44
/** A text that starts after this share of the axis goes left of its place. */
const LATE = 0.9

const UNITS = [
  { id: 'seconds', label: 'Seconds' },
  { id: 'frames', label: 'Frames' },
] as const

/**
 * What happens at every moment of a combo, in lanes over one axis (the
 * owner's design of 2026-12-24): the skills, the attack speed, the buffs,
 * the cooldowns and the damage, with a box for the details of one step. For
 * the combo builder only; a combo's page has `DamageChart`. Everything it
 * draws comes from `comboTimeline`.
 *
 * With `onHits`, a skill that the next one can cut short after another number
 * of hits is dragged to that length, or changed with the left and right arrow
 * keys. It stops only at the lengths the game allows (`TimelineStep.ends`).
 */
export function ComboTimeline({ timeline, selected, onSelect, onHits, onTry }: ComboTimelineProps) {
  const [unit, setUnit] = useState<TimeUnit>('seconds')
  const [zoom, setZoom] = useState(() => (onPhone() ? ZOOM.phone : ZOOM.min))
  const [reusedOnly, setReusedOnly] = useState(false)
  const [width, setWidth] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [drag, setDrag] = useState<Drag>()
  // The latest one: the pointer can move twice between two draws.
  const dragRef = useRef<Drag>(undefined)
  const updateDrag = (next: Drag | undefined) => {
    dragRef.current = next
    setDrag(next)
  }
  const moving = drag?.moving ? drag : undefined

  const drawn = timeline !== undefined
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!drawn || !track) return
    const measure = () => setWidth(track.clientWidth)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(track)
    return () => watch.disconnect()
  }, [drawn])

  const at = timeline ? Math.min(selected ?? 0, timeline.skills - 1) : 0
  const current = timeline?.steps.find((step) => step.at === at)
  // The scale stays while a skill is dragged, so its end stays under the pointer.
  const axis = moving?.axis ?? timeline?.axis ?? 1

  // A step chosen outside the part in view is brought into it.
  const start = current?.start
  useEffect(() => {
    const scroll = scrollRef.current
    if (!scroll || start === undefined || width === 0 || dragRef.current) return
    const x = (start / axis) * width
    if (x < scroll.scrollLeft || x > scroll.scrollLeft + scroll.clientWidth - END_ROOM) {
      scroll.scrollLeft = x - scroll.clientWidth / 3
    }
  }, [start, axis, width])

  /** The drag is over; `keep`: with the length it has now. */
  function endDrag(keep: boolean) {
    const now = dragRef.current
    if (!now) return
    updateDrag(undefined)
    if (!now.moving) return
    onTry?.()
    if (keep && now.end !== now.first) onHits?.(now.at, now.end)
  }

  // Escape gives the skill its length back.
  const dragging = moving !== undefined
  useEffect(() => {
    if (!dragging) return
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      updateDrag(undefined)
      onTry?.()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [dragging, onTry])

  if (!timeline) {
    return <p className={styles.empty}>Add a skill that has a time, and the timeline shows here.</p>
  }

  const { steps, buffs, built, end, soFar, damage } = timeline
  const perSecond = width / axis
  const place = (seconds: number) => `${(seconds / axis) * 100}%`
  const span = ({ from, to }: { from: number; to: number }): CSSProperties => ({
    left: place(from),
    width: place(to - from),
  })
  const late = (seconds: number) => (seconds / axis > LATE ? styles.flip : '')
  const box = timeline.details(at, unit)

  const endText = `${
    { end: '', repeats: 'Repeats at ', breaks: 'Counted to ' }[timeline.ending]
  }${momentText(end, unit)}`
  const endRoom = endText.length * LETTER + END_ROOM
  // Short of room before the line, its text goes after it.
  const endAfter = end * perSecond < endRoom
  const apart = TICKS.find((seconds) => seconds * perSecond >= TICK_ROOM) ?? TICKS[TICKS.length - 1]
  const ticks: number[] = []
  for (let tick = 0; tick < axis; tick += apart) {
    const near = (tick - end) * perSecond
    const hidden = endAfter ? near > -TICK_ROOM && near < endRoom : near > -endRoom && near < 4
    if (!hidden) ticks.push(tick)
  }

  const cooldowns = timeline.cooldowns.filter(({ reused }) => reused || !reusedOnly)
  const highest = Math.max(...damage.map((one) => one.damage), 0)
  const percents = timeline.speeds.map(({ percent }) => percent)
  const slowest = Math.min(...percents)
  const fastest = Math.max(...percents)
  const dps = soFar.map((one) => one.dps)
  const low = Math.min(...dps)
  const high = Math.max(...dps)
  const now = soFar.find((one) => one.at === at)
  const rows = iconRows(steps, perSecond)

  const speeds = speedTexts(timeline.speeds, perSecond)

  const press = (step: TimelineStep) => (event: ReactPointerEvent<HTMLButtonElement>) => {
    const first = endOf(step)
    if (!onHits || !step.ends || !first || event.button !== 0) return
    // On a touch screen a swipe scrolls the lanes, but over the selected skill.
    if (event.pointerType === 'touch' && step.at !== at) return
    event.currentTarget.setPointerCapture(event.pointerId)
    updateDrag({
      at: step.at,
      pointerId: event.pointerId,
      x: event.clientX,
      perSecond,
      axis,
      start: step.start,
      first,
      ends: step.ends,
      end: first,
      flip: false,
      moving: false,
    })
  }

  const move = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const now = dragRef.current
    if (!now || event.pointerId !== now.pointerId) return
    const far = event.clientX - now.x
    if (!now.moving && Math.abs(far) < DRAG_DISTANCE) return
    if (!now.moving && now.at !== selected) onSelect(now.at)
    const end = nearestEnd(now.ends, now.first.seconds + far / now.perSecond)
    if (now.moving && end === now.end) return
    const scroll = scrollRef.current
    const room = scroll
      ? scroll.clientWidth + scroll.scrollLeft - (now.start + end.seconds) * now.perSecond
      : Infinity
    updateDrag({ ...now, end, flip: room < DRAG_TEXT_ROOM, moving: true })
    if (end !== now.end) onTry?.({ at: now.at, end })
  }

  const release = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerId === dragRef.current?.pointerId) endDrag(event.type === 'pointerup')
  }

  /** The left and right arrow keys: one length shorter or longer. */
  const changeByKey = (step: TimelineStep) => (event: ReactKeyboardEvent) => {
    const by = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
    const now = endOf(step)
    if (by === 0 || !onHits || !step.ends || !now || dragRef.current) return
    event.preventDefault()
    const next = step.ends[step.ends.indexOf(now) + by]
    if (next) onHits(step.at, next)
  }

  return (
    <div className={styles.timeline}>
      <div className={styles.tools}>
        <div className={styles.units}>
          <span aria-hidden="true" className={styles.unitsLabel}>
            Show times in
          </span>
          <ListSwitch
            label="Show times in"
            options={[UNITS[0], UNITS[1]]}
            value={unit}
            onChange={(id) => setUnit(id === 'frames' ? 'frames' : 'seconds')}
          />
        </div>
        <Stepper
          label="Zoom"
          what="zoom"
          value={zoom}
          min={ZOOM.min}
          max={ZOOM.max}
          step={ZOOM.step}
          onChange={setZoom}
        />
      </div>
      {timeline.notDrawn && <p className={styles.notDrawn}>{timeline.notDrawn}</p>}

      <section aria-label="Details of the step" className={styles.box}>
        <div className={styles.which}>
          <div className={styles.skill}>
            <span className={current && !current.counted ? styles.greyIcon : undefined}>
              <SkillIcon code={box.code} src={box.icon} size="strip" />
            </span>
            <div className={styles.skillText}>
              <div className={styles.quiet}>{box.place}</div>
              <div className={styles.name}>{box.title}</div>
              {box.input && <div className={styles.quiet}>{box.input}</div>}
            </div>
          </div>
          <div className={styles.walk}>
            {at > 0 ? (
              <Button kind="other" onClick={() => onSelect(at - 1)}>
                Prev. step
              </Button>
            ) : (
              <Button kind="unavailable">Prev. step</Button>
            )}
            {at < timeline.skills - 1 ? (
              <Button kind="other" onClick={() => onSelect(at + 1)}>
                Next step
              </Button>
            ) : (
              <Button kind="unavailable">Next step</Button>
            )}
          </div>
        </div>
        <dl className={styles.facts}>
          {box.facts.map(({ label, value, note }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className={styles.value}>{value}</dd>
              {note && <dd className={styles.quiet}>{note}</dd>}
            </div>
          ))}
        </dl>
        {built && (
          <div className={styles.adds}>
            <div className={styles.addsTitle}>
              <div className={styles.strong}>What is built up</div>
              <div className={styles.quiet}>When the skill starts</div>
            </div>
            <div className={styles.addsList}>
              <Room places={built.places} />
              {box.built && box.built.length > 0 ? (
                <Facts facts={box.built} />
              ) : (
                <div className={styles.quiet}>{box.noAdds}</div>
              )}
            </div>
          </div>
        )}
        <div className={styles.adds}>
          <div className={styles.addsTitle}>
            <div className={styles.strong}>What its buffs add</div>
            <div className={styles.quiet}>The combo with each buff, less the combo without it</div>
          </div>
          <div className={styles.addsList}>
            {/* Keeps room for the step that gives the most buffs: what is under the box stays in place. */}
            <Room places={Math.max(1, timeline.mostAdds)} />
            {box.noAdds ? (
              <div className={styles.quiet}>{box.noAdds}</div>
            ) : (
              <Facts facts={box.adds} />
            )}
          </div>
        </div>
      </section>

      <div className={styles.lanes}>
        <div className={styles.labels}>
          <div className={`${styles.axis} ${styles.quiet}`}>
            {unit === 'frames' ? 'Frames, 60 a second' : 'Seconds'}
          </div>
          <Label lane={styles.skills} title="Skills" note="Press one for its details" />
          <Label lane={styles.speed} title="Attack speed" />
          <Label lane={styles.group} title="Buffs" />
          {buffs.map(({ code, name, note, problem }) => (
            <Label key={code} lane={styles.buff} title={name} note={note} strong={problem} />
          ))}
          {built && <Label lane={styles.group} title="Built up" />}
          {built?.rows.map(({ id, name, note }) => (
            <Label key={id} lane={styles.buff} title={name} note={note} />
          ))}
          <Label lane={styles.group} title="Cooldowns" />
          {cooldowns.map(({ code, name, icon, cooldown }) => (
            <div key={code} className={`${styles.label} ${styles.cooldown}`}>
              <span className={styles.smallIcon}>
                <SkillIcon code={code} src={icon} size="fill" />
              </span>
              <span className={styles.cut}>{name}</span>
              <span className={styles.seconds}>{cooldown} s</span>
            </div>
          ))}
          <Label lane={styles.group} title="Damage" />
          <Label
            lane={styles.damage}
            title="Of each skill"
            note={damage.length > 0 ? `Highest ${damagePercent(highest)}` : undefined}
          />
          <Label
            lane={styles.soFar}
            title="Combo DPS so far"
            note={dps.length > 0 ? `${wholeNumber(low)} to ${wholeNumber(high)}` : undefined}
          />
        </div>

        <div
          ref={scrollRef}
          tabIndex={0}
          role="group"
          aria-label="Timeline, scrolls sideways when zoomed"
          className={styles.scroll}
        >
          <div
            ref={trackRef}
            className={styles.track}
            style={
              {
                '--zoom': zoom / 100,
                '--apart': place(apart),
              } as CSSProperties
            }
            data-dragging={dragging || undefined}
          >
            {current && (
              <div
                aria-hidden="true"
                className={styles.current}
                style={span({ from: current.start, to: current.start + current.seconds })}
              />
            )}
            <div aria-hidden="true" className={styles.end} style={{ left: place(end) }} />

            <div className={styles.axis}>
              {ticks.map((tick) => (
                <span key={tick} className={styles.tick} style={{ left: place(tick) }}>
                  {unit === 'frames' ? Math.round(tick * 60) : `${tick} s`}
                </span>
              ))}
              <span
                className={`${styles.tick} ${styles.endText} ${endAfter ? '' : styles.flip}`}
                style={{ left: place(end) }}
              >
                {endText}
              </span>
            </div>

            <div className={`${styles.lane} ${styles.skills}`}>
              {steps.map((step, n) => {
                const canDrag = onHits !== undefined && step.ends !== undefined
                const hits =
                  canDrag && step.hitsOf !== undefined
                    ? `, ${hitsText(step.hits.length, step.hitsOf)}`
                    : ''
                return (
                  <button
                    key={step.at}
                    type="button"
                    aria-pressed={step.at === at}
                    aria-label={`Step ${step.at + 1}, ${step.name}, starts at ${momentText(step.start, unit)}, takes ${lengthText(step.seconds, unit)}${hits}${step.counted ? '' : ', not counted'}`}
                    title={
                      canDrag
                        ? 'Drag, or press the left and right arrow keys, to change its hits'
                        : undefined
                    }
                    className={`${styles.step} ${step.counted ? '' : styles.grey} ${step.full === undefined ? '' : styles.short} ${canDrag ? styles.canDrag : ''}`}
                    style={{ left: place(step.start), width: place(step.seconds) }}
                    onClick={() => onSelect(step.at)}
                    onPointerDown={press(step)}
                    onPointerMove={move}
                    onPointerUp={release}
                    onPointerCancel={release}
                    onKeyDown={changeByKey(step)}
                  >
                    {rows[n] !== undefined && (
                      <span className={`${styles.stepIcon} ${rows[n] === 1 ? styles.upper : ''}`}>
                        <SkillIcon code={step.code} src={step.icon} size="fill" />
                      </span>
                    )}
                    <span className={styles.bar}>
                      {step.seconds * perSecond >= NUMBER_ROOM && step.at + 1}
                      {canDrag && step.seconds * perSecond >= GRIP_ROOM && (
                        <span className={styles.grip} />
                      )}
                    </span>
                  </button>
                )
              })}
              {steps.flatMap((step) =>
                step.hits.map((hit, n) => (
                  <span
                    key={`${step.at} ${n}`}
                    aria-hidden="true"
                    className={`${styles.hit} ${step.at === at ? styles.hitNow : ''}`}
                    style={{ left: place(hit) }}
                  />
                )),
              )}
              {timeline.waits.map((wait) => (
                <div key={wait.from} className={styles.wait} style={span(wait)}>
                  <span>
                    Wait {lengthText(wait.to - wait.from, unit)}
                    {wait.restart && ', then repeat'}
                  </span>
                </div>
              ))}
              {moving && current && (
                <>
                  {moving.ends.map(({ hits, seconds }) => (
                    <span
                      key={hits}
                      aria-hidden="true"
                      className={styles.stop}
                      style={{ left: place(current.start + seconds) }}
                    />
                  ))}
                  <span
                    aria-hidden="true"
                    className={`${styles.dragText} ${moving.flip ? styles.flip : ''}`}
                    style={{ left: place(current.start + current.seconds) }}
                  >
                    {current.hitsOf !== undefined && `${hitsText(current.hits.length, current.hitsOf)}, `}
                    {lengthText(current.seconds, unit)}
                  </span>
                </>
              )}
              {current?.full !== undefined && (
                <div
                  aria-hidden="true"
                  className={styles.full}
                  style={span({ from: current.start, to: current.start + current.full })}
                />
              )}
            </div>

            <div className={`${styles.lane} ${styles.speed}`}>
              {speeds.map(({ from, to, percent, text }) => {
                const share = fastest > slowest ? (percent - slowest) / (fastest - slowest) : 0
                return (
                  <div
                    key={from}
                    className={styles.speedBar}
                    style={{ ...span({ from, to }), '--share': share } as CSSProperties}
                  >
                    <span className={late(from)}>{text}</span>
                  </div>
                )
              })}
            </div>

            <Heading>
              {`Each lasts${timeline.buffSeconds === undefined ? '' : ` ${timeline.buffSeconds} s`} from the start of the skill that applies it${
                timeline.fromFirstHit ? ', or from the hit that gives it' : ''
              }. Later hits of that skill gain from it too.`}
            </Heading>
            {buffs.map(({ code, spans, marks }) => (
              <div key={code} aria-hidden="true" className={`${styles.lane} ${styles.buff}`}>
                {spans.map((one) => (
                  <Bar key={one.from} span={one} style={span(one)} />
                ))}
                {marks.map((mark) => (
                  <Mark
                    key={mark.at}
                    by={steps.find((step) => step.at === mark.at)!}
                    left={place(mark.start)}
                  />
                ))}
              </div>
            ))}

            {built && <Heading>{built.about}</Heading>}
            {built?.rows.map(({ id, spans, marks }) => (
              <div key={id} aria-hidden="true" className={`${styles.lane} ${styles.buff}`}>
                {spans.map(({ from, to, text, share, used }) => {
                  const left = place(from)
                  const cut = Math.min(to, axis)
                  return (
                    <Fragment key={from}>
                      <div
                        className={`${styles.laneBar} ${text === undefined ? '' : styles.stretch}`}
                        style={
                          {
                            ...span({ from, to: cut }),
                            ...(share !== undefined && { '--count': share }),
                          } as CSSProperties
                        }
                      />
                      {text !== undefined && (
                        <span
                          className={styles.stretchText}
                          style={{ left, maxWidth: place(cut - from) }}
                        >
                          {text}
                        </span>
                      )}
                      {used && <span className={styles.usedUp} style={{ left: place(cut) }} />}
                    </Fragment>
                  )
                })}
                {marks.map((mark) => (
                  <Mark
                    key={mark.at}
                    by={steps.find((step) => step.at === mark.at)!}
                    left={place(mark.start)}
                  />
                ))}
              </div>
            ))}

            <Heading>
              <Toggle
                label="Only skills used more than once"
                checked={reusedOnly}
                onChange={setReusedOnly}
              />
              <span>{closestText(timeline, unit)}</span>
            </Heading>
            {cooldowns.map(({ code, spans, ready, uses, early }) => (
              <div key={code} aria-hidden="true" className={`${styles.lane} ${styles.cooldown}`}>
                {ready.map((one) => (
                  <span key={one.from} className={styles.ready} style={span(one)} />
                ))}
                {spans.map((one) => (
                  <Bar key={one.from} span={one} style={span(one)} />
                ))}
                {uses.map(({ at: use, again }) => (
                  <span
                    key={use}
                    className={`${styles.use} ${again ? styles.useAgain : ''}`}
                    style={{ left: place(use) }}
                  />
                ))}
                {early !== undefined && (
                  <span
                    className={`${styles.use} ${styles.early}`}
                    style={{ left: place(early) }}
                  />
                )}
              </div>
            ))}

            <Heading>
              With the buffs that are up. A bar is as wide as the skill's time and as high as its
              damage.
            </Heading>
            <div aria-hidden="true" className={`${styles.lane} ${styles.damage}`}>
              {damage.map((one) => (
                <div
                  key={one.at}
                  className={`${styles.damageBar} ${one.at === at ? styles.damageNow : ''}`}
                  style={
                    {
                      ...span({ from: one.start, to: one.start + one.seconds }),
                      '--share': highest > 0 ? one.damage / highest : 0,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <div className={`${styles.lane} ${styles.soFar}`}>
              {soFar.length > 0 && (
                <svg
                  role="img"
                  aria-label={`Combo DPS so far, ending at ${wholeNumber(dps[dps.length - 1])} percent per second`}
                  viewBox={`0 0 ${axis} 100`}
                  preserveAspectRatio="none"
                >
                  <polyline
                    points={soFar
                      .map((one) => {
                        const share = high > low ? (one.dps - low) / (high - low) : 0.5
                        return `${one.end},${88 - share * 50}`
                      })
                      .join(' ')}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}
              {now && current && (
                <span
                  className={`${styles.nowText} ${late(current.start)}`}
                  style={{ left: place(current.start) }}
                >
                  {wholeNumber(now.dps)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <ul aria-label="How to read it" className={styles.legend}>
        {(
          [
            ['legendShort', 'Cut short by the next skill'],
            ['legendFull', 'Its time in full'],
            ['legendWait', 'Wait'],
            ['legendGrey', 'Not counted'],
            ['legendUse', 'A skill is used'],
            ['legendHit', 'A hit lands'],
            ...(cooldowns.some(({ uses }) => uses.some(({ again }) => again))
              ? ([['legendAgain', 'Used on cooldown']] as const)
              : []),
            ...(built?.rows.some(({ spans }) => spans.some(({ used }) => used))
              ? ([['legendUsed', 'Used up by a skill']] as const)
              : []),
            ...(onHits ? ([['legendDrag', 'Drag to change its hits']] as const) : []),
            ['legendReady', 'Ready, not used yet'],
            ['legendCurrent', 'Selected step'],
          ] as const
        ).map(([look, text]) => (
          <li key={look}>
            <span aria-hidden="true" className={styles[look]} />
            {text}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** "1 of 2 hits". */
const hitsText = (hits: number, of: number) => `${hits} of ${of} ${of === 1 ? 'hit' : 'hits'}`

/** The end closest to this many seconds; of two as close, the one with more hits. */
const nearestEnd = (ends: readonly StepEnd[], seconds: number): StepEnd =>
  ends.reduce((best, end) =>
    Math.abs(end.seconds - seconds) <= Math.abs(best.seconds - seconds) ? end : best,
  )

/**
 * The row of each step's icon: 0 over its bar, 1 above that when it would
 * touch the one before, none when both are taken.
 */
function iconRows(steps: readonly TimelineStep[], perSecond: number): (0 | 1 | undefined)[] {
  const last = [-ICON_ROOM, -ICON_ROOM]
  return steps.map(({ start }) => {
    const x = start * perSecond
    const row = x - last[0] >= ICON_ROOM ? 0 : x - last[1] >= ICON_ROOM ? 1 : undefined
    if (row !== undefined) last[row] = x
    return row
  })
}

/** The text of each stretch of attack speed: one too short for its text is told with the next. */
function speedTexts(speeds: ComboTimelineData['speeds'], perSecond: number) {
  let carried = ''
  return speeds.map((one, i) => {
    const text = `${carried}+${one.percent}%`
    const narrow = i < speeds.length - 1 && (one.to - one.from) * perSecond < SPEED_ROOM
    carried = narrow ? `${text}, then ` : ''
    return { ...one, text: narrow ? '' : text }
  })
}

function Label({
  lane,
  title,
  note,
  strong,
}: {
  lane: string
  title: string
  note?: string
  strong?: boolean
}) {
  return (
    <div className={`${styles.label} ${lane}`}>
      <span className={`${styles.labelTitle} ${styles.cut}`}>{title}</span>
      {note && (
        <span className={`${styles.cut} ${strong ? styles.strong : styles.quiet}`}>{note}</span>
      )}
    </div>
  )
}

/** The row over a group of lanes. It stays in view while the track scrolls. */
function Heading({ children }: { children: ReactNode }) {
  return (
    <div className={`${styles.lane} ${styles.group}`}>
      <div className={styles.headingText}>{children}</div>
    </div>
  )
}

/** Named figures with a line of words, side by side. */
function Facts({ facts }: { facts: readonly Fact[] }) {
  return (
    <dl className={styles.facts}>
      {facts.map(({ label, value, note }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className={styles.value}>{value}</dd>
          <dd className={styles.quiet}>{note}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Keeps the height that so many figures need. */
function Room({ places }: { places: number }) {
  return (
    <div aria-hidden="true" className={`${styles.facts} ${styles.room}`}>
      {Array.from({ length: places }, (_, n) => (
        <div key={n} />
      ))}
    </div>
  )
}

/** Where a skill sets off a buff, or builds something up: a line and its icon. */
function Mark({ by, left }: { by: TimelineStep; left: string }) {
  return (
    <span title={`${by.name}, step ${by.at + 1}`} className={styles.mark} style={{ left }}>
      <span className={styles.markIcon}>
        <SkillIcon code={by.code} src={by.icon} size="fill" />
      </span>
    </span>
  )
}

function Bar({ span, style }: { span: Span; style: CSSProperties }) {
  return <div className={`${styles.laneBar} ${span.open ? styles.open : ''}`} style={style} />
}
