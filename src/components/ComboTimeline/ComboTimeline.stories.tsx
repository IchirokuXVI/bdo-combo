import { useState } from 'react'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import deadeyeFile from '../../../docs/research/deadeye-ascension/game-skills.json'
import deadeyeTooltips from '../../../docs/research/deadeye-ascension/skill-tooltips.json'
import drakaniaFile from '../../../docs/research/drakania-awakening/game-skills.json'
import drakaniaTooltips from '../../../docs/research/drakania-awakening/skill-tooltips.json'
import drakaniaSuccessionFile from '../../../docs/research/drakania-succession/game-skills.json'
import drakaniaSuccessionTooltips from '../../../docs/research/drakania-succession/skill-tooltips.json'
import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import hashashinTooltips from '../../../docs/research/hashashin-succession/skill-tooltips.json'
import kunoichiFile from '../../../docs/research/kunoichi-awakening/game-skills.json'
import kunoichiTooltips from '../../../docs/research/kunoichi-awakening/skill-tooltips.json'
import kunoichiSuccessionFile from '../../../docs/research/kunoichi-succession/game-skills.json'
import kunoichiSuccessionTooltips from '../../../docs/research/kunoichi-succession/skill-tooltips.json'
import maehwaFile from '../../../docs/research/maehwa-succession/game-skills.json'
import maehwaTooltips from '../../../docs/research/maehwa-succession/skill-tooltips.json'
import musaFile from '../../../docs/research/musa-succession/game-skills.json'
import musaTooltips from '../../../docs/research/musa-succession/skill-tooltips.json'
import mysticFile from '../../../docs/research/mystic-succession/game-skills.json'
import mysticTooltips from '../../../docs/research/mystic-succession/skill-tooltips.json'
import type { BuilderSkills } from '../../data/builderView.ts'
import {
  buildingOptions,
  fromSeq,
  placeWaits,
  scoreBuilt,
  setHits,
  type BuildStep,
} from '../../data/comboBuilder.ts'
import { methodOptions } from '../../data/comboFigures.ts'
import { comboTimeline, type StepEnd } from '../../data/comboTimeline.ts'
import { scoreCombo, sourceData, usedAttackSpeed, type MethodOptions } from '../../data/dpsMethod.ts'
import {
  FOOTAGE_DATA as data,
  FOOTAGE_SKILLS as skills,
  FOOTAGE_SOURCE,
} from '../../data/footageSamples.ts'
import { gameSource } from '../../data/gameMethod.ts'
import type { GameSkillsFile } from '../../data/gameSkills.ts'
import { defaultParameters } from '../../data/parameters.ts'
import { sourceFor } from '../../data/researchData.ts'
import { SKILL_ICON_URLS } from '../../data/skillIconUrls.ts'
import { classInfo, type SkillInfoFile } from '../../data/skillInfo.ts'
import { ComboTimeline, type ComboTimelineProps } from './ComboTimeline.tsx'

const NINJA = { folder: FOOTAGE_SOURCE.folder, skills: FOOTAGE_SOURCE.file.skills }
const C1 = 'BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM'

/** The timeline of a combo at the parameters of a first visit, as the builder makes it. */
function timelineOf(seq: string, { loop = false, waits = false } = {}) {
  const parameters = defaultParameters()
  let steps = fromSeq(seq)
  if (waits) steps = placeWaits(steps, loop, data, methodOptions(parameters, NINJA))
  const scored = scoreBuilt(steps, loop, data, parameters, NINJA)
  const options = buildingOptions(parameters, NINJA, {}, scored)
  return comboTimeline(scored.result, steps, loop, skills, scored.speed, options)
}

/** Hashashin from the game's files, with back attack damage +5% for 1 s on the first skill and the last. */
function withAddOns() {
  const info = classInfo([hashashinTooltips as unknown as SkillInfoFile], SKILL_ICON_URLS)
  const folder = 'hashashin-succession'
  const data = sourceData(gameSource(hashashinFile as unknown as GameSkillsFile), folder)
  const seq = '5493 5673 5679 5666'
  const options = {
    ...methodOptions(defaultParameters(), { folder, skills: {} }),
    addOns: [{ kind: 'back_damage' as const, skills: ['5493', '5666'], gives: { back_damage: 0.05 }, seconds: 1 }],
  }
  const result = scoreCombo({ seq, kind: 'combo', source: 'user' }, data, options)
  const ofHashashin: BuilderSkills = {
    source: sourceFor('Hashashin', 'Succession'),
    data,
    nameOf: (code: string) => info[code]?.name ?? code,
    iconOf: (code: string) => info[code]?.iconUrl,
  }
  return comboTimeline(result, fromSeq(seq), false, ofHashashin, usedAttackSpeed(data, options), options)
}

/** Kunoichi from the game's files, with three skills left before their last hit (`2157:1`). */
const WITH_HITS =
  '2157:1 2128 6453 2158 2152 2143 2124 2148:6 2149 2159 2127 2162 2810 3117 3111 3116 2754 4030 2079 2152 2143 2124:4 2128 6453 3127'

/** A combo of a class from the game's files, at the parameters of a first visit. */
function ofClass(
  steps: readonly BuildStep[],
  of: { class: string; spec: string; folder: string },
  file: unknown,
  tooltips: unknown,
) {
  const info = classInfo([tooltips as SkillInfoFile], SKILL_ICON_URLS)
  const as = { folder: of.folder, skills: {} }
  const data = sourceData(gameSource(file as GameSkillsFile), of.folder)
  const skillsOf: BuilderSkills = {
    source: sourceFor(of.class, of.spec),
    data,
    nameOf: (code: string) => info[code]?.name ?? code,
    iconOf: (code: string) => info[code]?.iconUrl,
  }
  const parameters = defaultParameters()
  const scored = scoreBuilt(steps, false, data, parameters, as)
  const options = buildingOptions(parameters, as, {}, scored)
  return comboTimeline(scored.result, steps, false, skillsOf, scored.speed, options)
}

const withHits = (steps: readonly BuildStep[] = fromSeq(WITH_HITS)) =>
  ofClass(steps, { class: 'Kunoichi', spec: 'Awakening', folder: 'kunoichi-awakening' }, kunoichiFile, kunoichiTooltips)

/** The community combo with two add-ons on Fatal Blow. */
function withNinjaAddOns() {
  const options: MethodOptions = {
    ...methodOptions(defaultParameters(), NINJA),
    addOns: [
      { kind: 'crit_rate', skills: ['FB'], gives: { crit_rate: 0.3 }, seconds: 7 },
      { kind: 'back_damage', skills: ['FB'], gives: { back_damage: 0.05 }, seconds: 5 },
    ],
  }
  const result = scoreCombo({ seq: C1, kind: 'combo', source: 'user' }, data, options)
  return comboTimeline(result, fromSeq(C1), false, skills, usedAttackSpeed(data, options), options)
}

/** The builder keeps the selected step. */
function Controlled({ selected: first, onSelect, ...props }: ComboTimelineProps) {
  const [selected, setSelected] = useState(first)
  return (
    <ComboTimeline
      {...props}
      selected={selected}
      onSelect={(at) => {
        setSelected(at)
        onSelect(at)
      }}
    />
  )
}

/** The builder keeps the hits of each step too, and shows the combo with those of a drag. */
function Editable({ onHits, onTry, ...props }: ComboTimelineProps) {
  const [steps, setSteps] = useState<readonly BuildStep[]>(() => fromSeq(WITH_HITS))
  const [tried, setTried] = useState<{ at: number; end: StepEnd }>()
  return (
    <Controlled
      {...props}
      timeline={withHits(tried ? setHits(steps, tried.at, tried.end.keeps, tried.end.way) : steps)}
      onHits={(at, end) => {
        setSteps(setHits(steps, at, end.keeps, end.way))
        onHits?.(at, end)
      }}
      onTry={(now) => {
        setTried(now)
        onTry?.(now)
      }}
    />
  )
}

const meta = preview.meta({
  component: ComboTimeline,
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div style={{ padding: 'var(--space-24)', background: 'var(--color-panel)' }}>
      <Controlled {...args} />
    </div>
  ),
  args: { timeline: timelineOf(C1), selected: 8, onSelect: fn() },
})

/** The community combo: pressing a skill, or Prev. step and Next step, shows its details. */
export const Combo = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('Step 9 of 21')).toBeVisible()
    await expect(canvas.getByText(/^Cut short by Ghost Claw/)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Next step' }))
    await expect(args.onSelect).toHaveBeenLastCalledWith(9)
    await expect(canvas.getByText('Step 10 of 21')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^Step 1, / }))
    await expect(canvas.getByText('Buffs that are always on')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Prev. step' })).toBeDisabled()
  },
})

/** Mocks 166 and 167: a mark where each hit lands. The selected skill is left after 6 of its 8. */
export const Hits = meta.story({ args: { timeline: withHits(), selected: 7 } })

/** Mock 168. */
export const HitsOnAPhone = Hits.extend({
  name: 'Hits on a phone',
  globals: { viewport: { value: 'phone' } },
})

/**
 * Mocks 175 and 176: Kunoichi Succession builds up Ghost, Soul and Spirit. The
 * selected skill came without Spirit; the later one uses up all three.
 */
export const BuiltUp = meta.story({
  name: 'What a class builds up',
  args: {
    timeline: ofClass(
      fromSeq('4650 4640 4664 4643 4654 4664'),
      { class: 'Kunoichi', spec: 'Succession', folder: 'kunoichi-succession' },
      kunoichiSuccessionFile,
      kunoichiSuccessionTooltips,
    ),
    selected: 2,
  },
})

/** Mock 178. */
export const BuiltUpOnAPhone = BuiltUp.extend({
  name: 'What a class builds up, on a phone',
  globals: { viewport: { value: 'phone' } },
})

/** Mock 177: one form is always on, and Legacy leads into the other. */
export const Forms = meta.story({
  args: {
    timeline: ofClass(
      fromSeq('7063 7019 6996 6999 7048 7040 7036 7048 7013'),
      { class: 'Drakania', spec: 'Awakening', folder: 'drakania-awakening' },
      drakaniaFile,
      drakaniaTooltips,
    ),
    selected: 5,
  },
})

/** Mock 177: the ammo of Deadeye is a form too, with its own name for the row. */
export const Ammo = meta.story({
  args: {
    timeline: ofClass(
      fromSeq('8911 9050 8937 8990 8945 8915'),
      { class: 'Deadeye', spec: 'Ascension', folder: 'deadeye-ascension' },
      deadeyeFile,
      deadeyeTooltips,
    ),
    selected: 4,
  },
})

/** Mock 177: a count that starts full. A bar is as high as the count. */
export const CountThatStartsFull = meta.story({
  name: 'A count that starts full',
  args: {
    timeline: ofClass(
      fromSeq('6904 6917 6923 6900 6911 6908 6919 6980'),
      { class: 'Drakania', spec: 'Succession', folder: 'drakania-succession' },
      drakaniaSuccessionFile,
      drakaniaSuccessionTooltips,
    ),
    selected: 3,
  },
})

/** Mock 177: a count that starts empty, and is used up when it is full. */
export const CountThatStartsEmpty = meta.story({
  name: 'A count that starts empty',
  args: {
    timeline: ofClass(
      fromSeq('5403 5384 5394 5404 2787 5398 5408 5390'),
      { class: 'Mystic', spec: 'Succession', folder: 'mystic-succession' },
      mysticFile,
      mysticTooltips,
    ),
    selected: 3,
  },
})

/** Musa Succession uses skills on cooldown: hollow lines in Cooldowns. */
export const UsedOnCooldown = meta.story({
  name: 'Used on cooldown',
  args: {
    timeline: ofClass(
      fromSeq('4756 4758 4756 4758 4755 4762'),
      { class: 'Musa', spec: 'Succession', folder: 'musa-succession' },
      musaFile,
      musaTooltips,
    ),
    selected: 3,
  },
})

/** Maehwa Succession: the cooldown of Stub Arrow starts with its third arrow, not with its use. */
export const CooldownStartedByAnotherSkill = meta.story({
  name: 'A cooldown that another skill starts',
  args: {
    timeline: ofClass(
      fromSeq('3183 4244 4244 4244 ~3183'),
      { class: 'Maehwa', spec: 'Succession', folder: 'maehwa-succession' },
      maehwaFile,
      maehwaTooltips,
    ),
    selected: 0,
  },
})

/** Presses in the middle of a bar and moves `px` to the side, without letting go. */
async function dragBy(bar: HTMLElement, px: number) {
  const { x, y, width, height } = bar.getBoundingClientRect()
  const at = (move: number) => ({
    pointerId: 1,
    button: 0,
    clientX: x + width / 2 + move,
    clientY: y + height - 12,
  })
  await fireEvent.pointerDown(bar, at(0))
  await fireEvent.pointerMove(bar, at(px))
  return { letGo: () => fireEvent.pointerUp(bar, at(px)) }
}

/**
 * A skill dragged by its bar stops only where the next one can cut it short,
 * and the rest of the combo moves with it. Lethal Spin Spree has 8 hits.
 */
export const DragASkill = meta.story({
  name: 'Drag a skill',
  render: (args) => (
    <div style={{ padding: 'var(--space-24)', background: 'var(--color-panel)' }}>
      <Editable {...args} />
    </div>
  ),
  args: { selected: 0, onHits: fn(), onTry: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const bar = canvas.getByRole('button', { name: /^Step 8, / })
    const next = canvas.getByRole('button', { name: /^Step 9, / })
    const left = (of: HTMLElement) => of.getBoundingClientRect().left
    const before = left(next)
    await expect(bar).toHaveAccessibleName(/6 of 8 hits$/)

    // Far to the right: all its hits, and no longer than that.
    const longer = await dragBy(bar, 2000)
    await expect(bar).toHaveAccessibleName(/8 of 8 hits$/)
    await expect(canvas.getByText(/^8 of 8 hits, 1\.\d\d s$/)).toBeVisible()
    await expect(left(next)).toBeGreaterThan(before)
    await expect(args.onHits).not.toHaveBeenCalled()
    // Escape gives it back.
    await userEvent.keyboard('{Escape}')
    await expect(bar).toHaveAccessibleName(/6 of 8 hits$/)
    await longer.letGo()
    await expect(args.onHits).not.toHaveBeenCalled()

    // Far to the left: the fewest hits it can be left after, not none.
    const shorter = await dragBy(bar, -2000)
    await expect(left(next)).toBeLessThan(before)
    await shorter.letGo()
    await expect(args.onHits).toHaveBeenCalledTimes(1)
    await expect(bar).toHaveAccessibleName(/1 of 8 hits$/)
    await expect(canvas.getByText('Step 8 of 25')).toBeVisible()
  },
})

/** The left and right arrow keys do the same as a drag, one length at a time. */
export const ChangeHitsWithTheKeys = DragASkill.extend({
  name: 'Change hits with the keys',
  play: async ({ args, canvas, userEvent }) => {
    const bar = canvas.getByRole('button', { name: /^Step 8, / })
    bar.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(bar).toHaveAccessibleName(/7 of 8 hits$/)
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    await expect(bar).toHaveAccessibleName(/8 of 8 hits$/)
    await expect(args.onHits).toHaveBeenCalledTimes(2)
    await userEvent.keyboard('{ArrowLeft}')
    await expect(bar).toHaveAccessibleName(/7 of 8 hits$/)
  },
})

/** While it is dragged: where it can end, and the hits and the time it has there. */
export const WhileDragging = DragASkill.extend({
  name: 'While dragging',
  play: async ({ canvas }) => {
    await dragBy(canvas.getByRole('button', { name: /^Step 8, / }), 30)
    await expect(canvas.getByText(/ of 8 hits, \d\.\d\d s$/)).toBeVisible()
  },
})

/** On a phone only the selected skill is dragged: a swipe over another one scrolls. */
export const DragOnAPhone = DragASkill.extend({
  name: 'Drag on a phone',
  args: { selected: 7 },
  globals: { viewport: { value: 'phone' } },
  play: async ({ args, canvas }) => {
    const touch = { pointerId: 1, pointerType: 'touch', button: 0 }
    const swipe = async (bar: HTMLElement) => {
      await fireEvent.pointerDown(bar, { ...touch, clientX: 200 })
      await fireEvent.pointerMove(bar, { ...touch, clientX: 0 })
      await fireEvent.pointerUp(bar, { ...touch, clientX: 0 })
    }
    await swipe(canvas.getByRole('button', { name: /^Step 7, / }))
    await expect(args.onHits).not.toHaveBeenCalled()
    await swipe(canvas.getByRole('button', { name: /^Step 8, / }))
    await expect(args.onHits).toHaveBeenCalledTimes(1)
  },
})

/** A skill that gives a buff: the damage the combo gains from it, and who gives it again. */
export const GivesABuff = meta.story({ name: 'Gives a buff', args: { selected: 2 } })

/** An attack speed buff makes the combo shorter, so its figure is the change in DPS. */
export const GivesAttackSpeed = meta.story({ name: 'Gives attack speed', args: { selected: 3 } })

/** A buff that was up already adds nothing, and the row says so. */
export const BuffAddsNothing = meta.story({ name: 'Buff adds nothing', args: { selected: 9 } })

/** One place for each buff: the skill's own and two add-ons. */
export const SeveralBuffs = meta.story({
  name: 'Several buffs',
  args: { timeline: withNinjaAddOns(), selected: 2 },
})

/** Times in frames, zoomed in. */
export const FramesAndZoom = meta.story({
  name: 'Frames and zoom',
  args: { selected: 18 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Frames' }))
    await expect(canvas.getByText('Frames, 60 a second')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'More zoom' }))
    await userEvent.click(canvas.getByRole('button', { name: 'More zoom' }))
    await expect(canvas.getByText('300%')).toBeVisible()
    // The selected step, near the end, is brought into view, once the new width is measured.
    await waitFor(async () => {
      const track = canvas.getByRole('group', { name: /^Timeline/ }).getBoundingClientRect()
      const step = canvas.getByRole('button', { name: /^Step 19, / }).getBoundingClientRect()
      await expect(step.left).toBeGreaterThanOrEqual(track.left)
      await expect(step.left).toBeLessThan(track.right)
    })
  },
})

/** A wait in the combo, and only the cooldowns of skills used more than once. */
export const Wait = meta.story({
  args: { timeline: timelineOf('SS FB RR SS SF FC BH BM GC M', { waits: true }), selected: 3 },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/^Wait \d/)).toBeVisible()
    await expect(canvas.getByText('Red Rain')).toBeVisible()
    await userEvent.click(canvas.getByRole('switch', { name: 'Only skills used more than once' }))
    await expect(canvas.queryByText('Red Rain')).toBeNull()
  },
})

/** Steps 4 to 10 are drawn where they would stand, and are not counted. */
export const Breaks = meta.story({
  args: { timeline: timelineOf('SS FB RR SS SF FC BH BM GC M'), selected: 3 },
})

/** The wait back to the start, with the buffs and cooldowns of the pass before. */
export const Loop = meta.story({
  args: {
    timeline: timelineOf('M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM', {
      loop: true,
      waits: true,
    }),
    selected: 0,
  },
})

/** A buff that drops, one that is never applied, and a skill with no timings, which is not drawn. */
export const DropsAndNoTimings = meta.story({
  name: 'Drops and no timings',
  args: {
    timeline: timelineOf('SS SF FC BM GC NS CT DC BS EM HA RR ST M'),
    selected: 5,
  },
})

/** An add-on is up from the first hit of its skill, later than the skill's own buffs. */
export const AddOns = meta.story({
  name: 'Add-ons',
  args: { timeline: withAddOns(), selected: 0 },
})

/** Two skills: the text of the end goes after its line. */
export const Short = meta.story({ args: { timeline: timelineOf('SS FB'), selected: 0 } })

export const Empty = meta.story({ args: { timeline: undefined, selected: undefined } })

/** It starts at 300% and scrolls sideways; the names stay. */
export const Phone = Combo.extend({ globals: { viewport: { value: 'phone' } } })
