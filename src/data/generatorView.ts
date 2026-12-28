// What the Generator tab shows, from what the search found (decision 0064;
// app-screens.md, "Generator tab"). Every figure is that of the builder once
// the combo is used. No component.
import type { Learned } from './classMechanics.ts'
import { restartStep } from './builderView.ts'
import type { ScoredCombo } from './comboFigures.ts'
import { speedsText } from './comboFigures.ts'
import { LONGEST, LONGEST_LOOP, type End, type Generated, type NoCombo, type Style } from './comboSearch.ts'
import { listed, seconds, wholeNumber } from './format.ts'
import type { GameChoice } from './gameSkills.ts'
import type { EndKind, EndSetting, StartFrom } from './generatorKept.ts'
import { damageNeeded, EXTRA, monstersOf, needsBlessing, type Monster } from './monsters.ts'
import { statRows, typedNumber, zoneOf, type Parameters } from './parameters.ts'

/** The styles, as listed, each with what it does. */
export const STYLES: readonly { value: Style; label: string; help: string }[] = [
  { value: 'most-damage', label: 'Most damage', help: 'The highest DPS the search finds.' },
  { value: 'flow', label: 'Flow sequences', help: 'Flow skills and cancels, with no waits.' },
  { value: 'low-apm', label: 'Low APM', help: 'Fewer skills a second.' },
]
const styleName = (style: Style) => STYLES.find(({ value }) => value === style)!.label

/** A skill as the generator names it: every skill of a Succession list would start with "Prime:". */
export const shortName = (name: string) => name.replace(/^Prime: /, '')

/** What is said beside "Generate combo". `info`: something the user should know, with an icon. */
export type Said = { kind: 'quiet' | 'info'; what?: string; text?: string }

export const READY: Said = {
  kind: 'quiet',
  text: 'The search takes some time, usually less than 30 seconds.',
}

/** `2.48 million`. */
const millions = (hp: number) => `${Number((hp / 1e6).toFixed(2))} million`
/** `10 s`, `12.4 s`. */
const shortSeconds = (value: number) => `${Number(value.toFixed(1))} s`
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** "End the combo", as it can be used with the parameters the user has now. */
export type EndView = {
  /** The chosen way, or after a time while that one cannot be used. */
  kind: EndKind
  /** Why a way cannot be used. */
  reasons: Partial<Record<EndKind, string>>
  help: string
  /** The monsters of the zone. */
  monsters: readonly Monster[]
  monster?: Monster
  /** What the search is asked for; none when what was typed cannot be used. */
  end?: End
  /** What to type, when `end` is missing. */
  asks?: Said
  /** "ends after 10 s", "loop of at most 40 s", for the line over the combos. */
  text: string
}

const NO_END = 'A loop has no end'

/** `loop`: loops are made, which only have a longest pass (decision 0074, point 1). */
export function endView(setting: EndSetting, parameters: Parameters, loop: boolean): EndView {
  if (loop) {
    const pass = typedNumber(setting.pass)
    const usable = pass !== undefined && pass > 0 && pass <= LONGEST_LOOP
    return {
      kind: 'time',
      reasons: { damage: NO_END, monster: NO_END },
      monsters: [],
      help: `The longest pass, waits included: at most ${LONGEST_LOOP} s.`,
      end: usable ? { kind: 'loop', seconds: pass } : undefined,
      asks: usable
        ? undefined
        : { kind: 'info', what: 'Type a time.', text: `A pass of a loop lasts ${LONGEST_LOOP} s at most.` },
      text: usable ? `loop of at most ${shortSeconds(pass)}` : '',
    }
  }
  const { gaveApAndMonster } = statRows(parameters, { folder: '', classAttackSpeed: 0 })
  const zone = zoneOf(parameters)
  const noAp = typedNumber(parameters.typed.ap) === undefined
  const monsters = zone ? monstersOf(zone.name) : []
  const reasons: EndView['reasons'] = {}
  if (!gaveApAndMonster) {
    reasons.damage = noAp ? 'Set your AP in Parameters' : 'Set your monster in Parameters'
  }
  if (noAp) reasons.monster = 'Set your AP in Parameters'
  else if (!zone) reasons.monster = 'Choose a zone in Parameters'
  else if (needsBlessing(zone.name)) reasons.monster = 'The zone needs a blessing'
  else if (monsters.length === 0) reasons.monster = 'No measured HP for this zone yet'

  const kind = reasons[setting.kind] ? 'time' : setting.kind
  const base = { kind, reasons, monsters }
  if (kind === 'monster') {
    const monster = monsters.find(({ name }) => name === setting.monster) ?? monsters[0]
    const { average, toughest, less_sure } = monster
    const hitPoints = damageNeeded(monster)
    const hp = toughest ? 'HP of the toughest' : average ? `Average HP of ${average}` : 'HP'
    return {
      ...base,
      monster,
      help: `${monster.zone}. ${hp} plus ${EXTRA}%: about ${millions(hitPoints)}. From videos${less_sure ? ', less sure' : ''}.`,
      end: { kind: 'damage', hitPoints },
      text: `until ${monster.one} dies`,
    }
  }
  if (kind === 'damage') {
    const hitPoints = typedNumber(setting.damage)
    const usable = hitPoints !== undefined && hitPoints > 0
    return {
      ...base,
      help: 'Counted with your AP and the monster of Parameters.',
      end: usable ? { kind: 'damage', hitPoints } : undefined,
      asks: usable ? undefined : { kind: 'info', what: 'Type a total damage.', text: 'Such as 2,000,000.' },
      text: usable ? `ends at ${wholeNumber(hitPoints)} damage` : '',
    }
  }
  const time = typedNumber(setting.seconds)
  const usable = time !== undefined && time > 0 && time <= LONGEST
  return {
    ...base,
    help: `At most ${LONGEST} s, with the skills it starts from.`,
    end: usable ? { kind: 'time', seconds: time } : undefined,
    asks: usable
      ? undefined
      : { kind: 'info', what: 'Type a time.', text: `A generated combo lasts ${LONGEST} s at most.` },
    text: usable ? `ends after ${shortSeconds(time)}` : '',
  }
}

/** The line over the combos: "Most damage, ends after 10 s, Magaia Temple, 2,220 AP". */
export const settingsLine = (style: Style, end: EndView, monster: string) =>
  [styleName(style), end.text, monster].join(', ')

/** What a search was asked for, for the words about what it found. */
export type Asked = { style: Style; start: StartFrom; waits: boolean; end: EndView }

const LOOSEN = 'Exclude fewer skills'

/** Why there is no combo, and what to do. */
export function noComboSaid(problem: NoCombo, { style, start, waits, end }: Asked): Said {
  const { monster } = end
  const said = (what: string, text: string): Said => ({ kind: 'info', what, text })
  switch (problem.problem) {
    case 'grey':
      return said('Your combo has grey skills.', 'Fix them on the Combo tab, or start from nothing.')
    case 'already':
      if (end.kind === 'time') {
        return said(
          `Your combo already lasts ${shortSeconds(problem.duration)}.`,
          'Set a longer time, or start from nothing.',
        )
      }
      return monster && end.kind === 'monster'
        ? said(`Your combo already kills ${monster.one}.`, 'Pick another monster, or start from nothing.')
        : said('Your combo already does that damage.', 'Set a higher one, or start from nothing.')
    case 'no-skills':
      return said('Every skill is excluded.', 'Take some out in Choose skills.')
    case 'no-hit-points':
      return said('Your AP does no damage to this monster.', 'Check your AP in Parameters.')
    case 'too-long': {
      const takes = `takes about ${Math.round(problem.seconds)} s.`
      const most = `A generated combo ends after ${LONGEST} s at most.`
      return monster && end.kind === 'monster'
        ? said(`${capital(monster.one)} ${takes}`, `${most} Pick another monster or a time.`)
        : said(`That damage ${takes}`, `${most} Set a lower one, or a time.`)
    }
    case 'nothing-follows':
      if (start === 'builder') {
        return said('Nothing can follow the combo in the builder.', `${LOOSEN}, or change its last skill.`)
      }
      return end.end?.kind === 'time'
        ? said(`No combo ends within ${shortSeconds(end.end.seconds)}.`, 'Set a longer time.')
        : said('No combo was found.', `${LOOSEN}.`)
    case 'no-loop': {
      const loosen = start === 'builder' ? 'start from nothing' : 'exclude fewer skills'
      if (style === 'flow') {
        return said(
          'No loop without waits found.',
          `Flow sequences never waits. Choose another style, or ${loosen}.`,
        )
      }
      if (!waits) {
        return said(
          'No loop without waits found.',
          `Turn on Allow waits on the Combo tab, or ${loosen}.`,
        )
      }
      const longest = end.end?.kind === 'loop' ? end.end.seconds : LONGEST_LOOP
      return said(
        `No loop within ${shortSeconds(longest)} found.`,
        longest < LONGEST_LOOP ? `Set a longer time, or ${loosen}.` : `${capital(loosen)}.`,
      )
    }
  }
}

/** "3 combos", "1 loop". */
export const counted = (count: number, loop: boolean) =>
  `${count} ${loop ? 'loop' : 'combo'}${count === 1 ? '' : 's'}`

/** What was found. `first`: the figures of the first combo. */
export function foundSaid(
  count: number,
  reached: boolean,
  first: ScoredCombo['result'],
  estimated: boolean,
  { style, waits, end }: Asked,
): Said {
  if (!reached) {
    const more =
      style === 'flow'
        ? `${LOOSEN}, or choose another style.`
        : waits
          ? `${LOOSEN}.`
          : `${LOOSEN}, or turn on Allow waits on the Combo tab.`
    const what =
      end.end?.kind === 'time'
        ? `No combo reaches ${shortSeconds(end.end.seconds)}.`
        : end.monster
          ? `No combo kills ${end.monster.one}.`
          : 'No combo reaches that damage.'
    return {
      kind: 'info',
      what,
      text: `The nearest one ends after ${seconds(first.duration ?? 0)}: then every skill is on cooldown. ${more}`,
    }
  }
  const result =
    end.kind === 'monster' && end.monster
      ? `The first one kills ${end.monster.one} in about ${shortSeconds(first.duration ?? 0)}.`
      : `The best does ${wholeNumber(first.dps ?? 0)} %/s.`
  return {
    kind: 'quiet',
    what: `${counted(count, end.end?.kind === 'loop')} found.`,
    text: estimated
      ? `${result} The times are estimates, so a combo may not work in game as shown.`
      : result,
  }
}

type Icon = { code: string; src?: string }

/** Two learned skills that differ by less do the same: 0.05% of the damage. */
export const SAME_DAMAGE = 0.0005

/** One generated combo, as shown. */
export type GeneratedItem = {
  /** It is a loop: its figures are those of the repeating pass, then the first. */
  loop: boolean
  figures: readonly { label: string; value: string }[]
  /** Its skills, in order. `wait`: seconds waited before one, but for the restart of a loop. */
  skills: readonly (Icon & { name: string; seconds?: number; wait?: number })[]
  /** The seconds a loop waits before it starts again, if it does. */
  restart?: number
  /** Its skills that exclude another one: the user must have learned these. */
  learn: readonly (Icon & { name: string })[]
  /** The line under the icons: what the style gives up, how many skills, which to learn. */
  about: string
  /** The line under the title of its details. */
  summary: string
  /** The builder has these steps now, and its Loop switch fits them. */
  used: boolean
}

/** A wait too short to read is none. */
const shownWait = (wait: number | undefined) => (wait !== undefined && wait >= 0.005 ? wait : undefined)

/** ", first hit", for a skill left early (decision 0067). */
const hitsText = (hits: number | undefined) =>
  hits === undefined ? '' : hits === 0 ? ', no hits' : hits === 1 ? ', first hit' : `, ${hits} hits`

/** How a loop waits: at its restart, and on the way. */
function waitsLine(all: number, restart: number | undefined): string {
  if (shownWait(all) === undefined) return 'Starts again without a wait.'
  if (restart === undefined) return `Waits ${seconds(all)} in all, none of it before it starts again.`
  return shownWait(all - restart) === undefined
    ? `Waits ${seconds(restart)} before it starts again.`
    : `Waits ${seconds(all)} in all, ${seconds(restart)} of it before it starts again.`
}

/** `scored`: the combo as the builder scores it with the parameters of now, with Loop on for a loop. */
export function generatedItem(
  { steps, flows, givesUp }: Generated,
  scored: ScoredCombo,
  loop: boolean,
  style: Style,
  choices: readonly GameChoice[],
  skills: { nameOf: (code: string) => string; iconOf: (code: string) => string | undefined },
  used: boolean,
): GeneratedItem {
  const { result, speeds } = scored
  const { dps = 0, duration = 0 } = result
  const named = (code: string) => ({
    code,
    src: skills.iconOf(code),
    name: shortName(skills.nameOf(code)),
  })
  const uses = new Set(steps.map(({ skill }) => skill))
  // One that changes others is in no combo; its figures count it, unless the other does as much.
  const same = scored.better?.others.every(({ less }) => less < SAME_DAMAGE)
  const counted = new Set(same ? [] : scored.data.learned)
  const learn = pickable(choices)
    .flatMap((choice) => choice.skills.map(({ no }) => String(no)))
    .filter((code) => uses.has(code) || counted.has(code))
    .map(named)
  const speed = speedsText(speeds)
  const gives = Math.round(givesUp * 100)
  const restartAt = restartStep(result, loop)
  const restart = shownWait(restartAt === undefined ? undefined : result.steps[restartAt]?.wait)
  const waited = result.steps.reduce((sum, { wait = 0 }) => sum + wait, 0)
  const about = [
    style === 'flow' && `${flows} Flow ${flows === 1 ? 'skill' : 'skills'}.`,
    style !== 'most-damage' && gives > 0 && `Gives up about ${gives}% of the DPS of Most damage.`,
    `${steps.length} ${steps.length === 1 ? 'skill' : 'skills'}.`,
    loop && waitsLine(waited, restart),
    learn.length > 0 && `Learn ${learn.map(({ name }) => name).join(', ')}.`,
  ]
  const rate = {
    label: 'Skills a second',
    value: (duration > 0 ? result.counted / duration : 0).toFixed(1),
  }
  const pass =
    scored.damage && result.passDamage !== undefined
      ? [{ label: 'Damage of one pass', value: wholeNumber(result.passDamage) }]
      : []
  const firstDps = loop ? result.firstPass?.dps : undefined
  return {
    loop,
    figures: [
      { label: loop ? 'DPS (%/s), repeating' : 'DPS (%/s)', value: wholeNumber(dps) },
      ...(firstDps !== undefined
        ? [{ label: 'DPS (%/s), first pass', value: wholeNumber(firstDps) }]
        : []),
      { label: loop ? 'Duration, repeating' : 'Duration', value: seconds(duration) },
      ...(loop ? [...pass, rate] : [rate, ...pass]),
      ...(speed ? [{ label: 'Attack speed needed', value: speed }] : []),
    ],
    skills: steps.map(({ skill, hits }, i) => {
      const one = named(skill)
      return {
        ...one,
        name: `${one.name}${hitsText(hits)}`,
        seconds: result.steps[i]?.seconds,
        wait: i === restartAt ? undefined : shownWait(result.steps[i]?.wait),
      }
    }),
    restart,
    learn,
    about: about.filter(Boolean).join(' '),
    summary: [
      `${wholeNumber(dps)} %/s${loop ? ' repeating' : ''}`,
      firstDps !== undefined && `${wholeNumber(firstDps)} %/s first pass`,
      seconds(duration),
      speed && `attack speed ${speed.charAt(0).toLowerCase()}${speed.slice(1)}`,
    ]
      .filter(Boolean)
      .join(', '),
    used,
  }
}

/** The choices the user picks a skill of: not the cores (decision 0066, point 5). */
export const pickable = (choices: readonly GameChoice[]) =>
  choices.filter(({ kind }) => kind !== 'core')

const cooldownLine = (cooldown: number | undefined) =>
  cooldown ? `${Number(cooldown.toFixed(1))} s cooldown` : 'No cooldown'

/** A skill of a choice, in the window of skills. */
export type ChoiceSkill = Icon & { name: string; line: string; state: 'open' | 'picked' | 'not learned' }
export type ChoiceGroup = { title: string; note: string; choices: readonly (readonly ChoiceSkill[])[] }
/** A skill of the class, in the list of excluded ones. */
export type ExcludableSkill = Icon & {
  name: string
  line: string
  /** `locked`: a pick leaves it out. */
  state: 'used' | 'excluded' | 'locked'
}

const GROUPS: readonly [GameChoice['kind'], string][] = [
  ['rabam', 'Rabam skills'],
  ['prime', 'Prime skills'],
  ['other', 'Other skills'],
]

type Lookup = {
  nameOf: (code: string) => string
  iconOf: (code: string) => string | undefined
  cooldown: (code: string) => number | undefined
  hasTime: (code: string) => boolean
  /** What a skill changes once it is learned. */
  learned: (code: string) => Learned | undefined
}

/** "Learn one of each". `excluded`: without what the picks leave out. */
export function choiceGroups(
  choices: readonly GameChoice[],
  picks: readonly string[],
  excluded: ReadonlySet<string>,
  { iconOf, cooldown, hasTime, learned }: Lookup,
): ChoiceGroup[] {
  const isForm = ({ skills }: GameChoice) => skills.some(({ no }) => learned(String(no))?.form !== undefined)
  const groups = [
    // The form decides which of the other skills there are: it is first.
    { title: 'Form', note: 'The combo starts in it', here: choices.filter(isForm) },
    ...GROUPS.map(([kind, title]) => {
      const here = choices.filter((choice) => choice.kind === kind && !isForm(choice))
      return { title, note: `${here.length} ${here.length === 1 ? 'pair' : 'pairs'}`, here }
    }),
  ]
  return groups.flatMap(({ title, note, here }) => {
    if (here.length === 0) return []
    return [
      {
        title,
        note,
        choices: here.map(({ skills }) => {
          const picked = skills.some(({ no }) => picks.includes(String(no)))
          return skills.map(({ no, name }): ChoiceSkill => {
            const code = String(no)
            const own = picks.includes(code)
            // A passive has neither, and no combo has it: it says what it changes.
            const fact =
              learned(code)?.line ??
              (hasTime(code) || cooldown(code) ? cooldownLine(cooldown(code)) : 'Not in combos')
            const line = excluded.has(code) ? `${fact}, excluded` : fact
            return {
              code,
              src: iconOf(code),
              name: shortName(name),
              line: picked && !own ? 'Not learned' : line,
              state: own ? 'picked' : picked ? 'not learned' : 'open',
            }
          })
        }),
      },
    ]
  })
}

/** Every skill a combo can use, by name. */
export function excludableSkills(
  skills: readonly string[],
  excluded: ReadonlySet<string>,
  locked: ReadonlyMap<string, string>,
  { nameOf, iconOf, cooldown }: Lookup,
): ExcludableSkill[] {
  return skills
    .map((code): ExcludableSkill => {
      const by = locked.get(code)
      return {
        code,
        src: iconOf(code),
        name: shortName(nameOf(code)),
        line: by ? `You learn ${shortName(nameOf(by))}` : cooldownLine(cooldown(code)),
        state: by ? 'locked' : excluded.has(code) ? 'excluded' : 'used',
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** "2 excluded, 1 of 3 picked", "None excluded, none of 3 picked". */
export function skillsLine(excluded: number, picked: number, choices: number): string {
  const out = `${excluded === 0 ? 'None' : excluded} excluded`
  return choices === 0 ? out : `${out}, ${picked === 0 ? 'none' : picked} of ${choices} picked`
}

/** What is said when the combo given to the search has skills that cannot be learned together. */
export const togetherSaid = (names: readonly string[]): Said => ({
  kind: 'info',
  what: `Your combo uses ${listed(names.map(shortName))}.`,
  text: 'They cannot be learned together, so the combos made from it have the problem too.',
})
